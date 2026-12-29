// GET /api/check?ca=<mint>  Finds coins that share an X account, website or picture,
// and checks whether the project's own website (and X bio, if X_BEARER is set) names the address back.
const http = require('http'), https = require('https'), dns = require('dns'), net = require('net'), zlib = require('zlib');
const KEY = process.env.JUP_KEY; // a free key from portal.jup.ag raises the limit
const JUP = `https://${KEY ? 'api' : 'lite-api'}.jup.ag/tokens/v2/search?query=`, DEX = 'https://api.dexscreener.com/';
const wait = ms => new Promise(r => setTimeout(r, ms));
const CA = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
// links that are never a project's own site
const SHARED = /(^|\.)(x\.com|twitter\.com|t\.co|t\.me|telegram\.(me|org)|pump\.fun|discord\.(gg|com)|youtube\.com|youtu\.be|tiktok\.com|instagram\.com|facebook\.com|reddit\.com|github\.com|gist\.github\.com|medium\.com|wikipedia\.org|google\.com|linktr\.ee|truthsocial\.com|twitch\.tv|kick\.com|dexscreener\.com|solscan\.io|axiom\.trade|jup\.ag|raydium\.io|coingecko\.com|coinmarketcap\.com|bit\.ly|tinyurl\.com|ipfs\.io|imgur\.com|threads\.(net|com))$/i;
const SKIP = new Set(['So11111111111111111111111111111111111111112', 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB']);

async function json(url, headers) {
  const r = await fetch(url, { headers: { accept: 'application/json', ...headers }, signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw Object.assign(new Error('upstream ' + r.status), { status: r.status });
  return r.json();
}
// answers are kept for a few minutes, and a busy source gets two more tries
const memo = new Map();
function cached(key, ttl, fn) {
  const m = memo.get(key); if (m && m.t > Date.now()) return m.p;
  const p = fn(); if (memo.size > 800) memo.clear(); memo.set(key, { t: Date.now() + ttl, p });
  p.catch(() => memo.delete(key)); return p;
}
async function again(fn, tries) { for (let i = 0; ; i++) try { return await fn(); } catch (e) { if (e.status !== 429 || i >= tries) throw e; await wait(900 + i * 900 + Math.random() * 400); } }
const jup = (q, tries = 2) => cached('j' + q, 3e5, () => again(() => json(JUP + encodeURIComponent(q), KEY ? { 'x-api-key': KEY } : {}), tries).then(a => Array.isArray(a) ? a : []));
// second source: DEX Screener pairs folded into one entry per coin
function fold(pairs) {
  const out = new Map();
  for (const p of pairs || []) {
    if (p.chainId !== 'solana' || !p.baseToken) continue; const i = p.info || {}, id = p.baseToken.address, was = out.get(id);
    const t = was || { id, name: p.baseToken.name, symbol: p.baseToken.symbol, icon: '', approx: true, ms: Infinity };
    t.icon = t.icon || (i.imageUrl || '').split('?')[0]; t.twitter = t.twitter || (i.socials || []).find(s => s.type === 'twitter')?.url; t.website = t.website || (i.websites || [])[0]?.url;
    t.ms = Math.min(t.ms, p.pairCreatedAt || Infinity); t.createdAt = isFinite(t.ms) ? new Date(t.ms).toISOString() : null; out.set(id, t);
  }
  return [...out.values()];
}
const dexTokens = list => cached('t' + list, 12e4, () => again(() => json(DEX + 'tokens/v1/solana/' + list), 1).then(fold));
const dexSearch = q => cached('s' + q, 3e5, () => again(() => json(DEX + 'latest/dex/search?q=' + encodeURIComponent(q)), 1).then(d => fold(d.pairs)));

/* ---- fetching a stranger's website: public addresses only, small and slow-proof ---- */
const blocked = new net.BlockList();
for (const [a, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3]]) blocked.addSubnet(a, n, 'ipv4');
const isPublic = ip => net.isIPv4(ip) && !blocked.check(ip, 'ipv4');
// only IPv4 is used; the address that was checked is the address that is dialled
const lookup = (host, opts, cb) => dns.lookup(host, { all: true, family: 4 }, (e, list) => {
  if (e) return cb(e);
  if (!list.length || !list.every(a => isPublic(a.address))) return cb(new Error('blocked address'));
  return opts && opts.all ? cb(null, list) : cb(null, list[0].address, 4);
});
function safeUrl(s) {
  let u; try { u = new URL(s); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.port || u.username || u.password || net.isIP(u.hostname.replace(/[[\]]/g, '')) || !u.hostname.includes('.')) return null;
  return u;
}
function get(u, max, until) {
  return new Promise((ok, bad) => {
    const left = Math.min(6000, until - Date.now()); if (left < 200) return bad(new Error('timeout'));
    const req = (u.protocol === 'https:' ? https : http).get(u, { lookup, headers: { 'user-agent': 'Mozilla/5.0 (compatible; BACKLINK/1.0)', accept: 'text/html,*/*', 'accept-encoding': 'gzip, br, deflate' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) { res.destroy(); return ok({ to: res.headers.location }); }
      if (res.statusCode !== 200) { res.destroy(); return bad(new Error('status ' + res.statusCode)); }
      const enc = res.headers['content-encoding'];
      const s = enc === 'gzip' ? res.pipe(zlib.createGunzip()) : enc === 'br' ? res.pipe(zlib.createBrotliDecompress()) : enc === 'deflate' ? res.pipe(zlib.createInflate()) : res;
      const buf = []; let n = 0, cut = false;
      const end = () => { clearTimeout(t); ok({ body: Buffer.concat(buf).toString('utf8'), cut }); };
      s.on('data', d => { if (cut) return; n += d.length; buf.push(d); if (n > max) { cut = true; end(); req.destroy(); } });
      s.on('end', () => cut || end()); s.on('error', e => cut || bad(e)); res.on('error', e => cut || bad(e));
    });
    const t = setTimeout(() => req.destroy(new Error('timeout')), left);
    req.on('error', e => { clearTimeout(t); bad(e); });
  });
}
async function page(u, max, until) {
  for (let i = 0; i < 5; i++) {
    const r = await get(u, max, until);
    if (r.to === undefined) return { ...r, url: u };
    u = safeUrl(new URL(r.to, u).href); if (!u) throw new Error('blocked redirect');
  }
  throw new Error('too many redirects');
}
async function readSite(link) {
  const until = Date.now() + 11000, u = safeUrl(link), host = hostOf(link);
  // never request a path or query that could simply echo an address back at us
  u.search = ''; u.hash = ''; if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(decodeURI(u.pathname))) u.pathname = '/';
  try {
    const p = await page(u, 2e6, until); let text = p.body;
    const src = [...text.matchAll(/<script[^>]+src=["']?([^"'\s>]+)/gi), ...text.matchAll(/<link[^>]+rel=["']modulepreload["'][^>]*href=["']([^"']+)/gi)]
      .map(m => { try { return safeUrl(new URL(m[1].replace(/&amp;/g, '&'), p.url).href); } catch { return null; } })
      .filter(s => s && s.hostname === p.url.hostname);
    const js = await Promise.allSettled([...new Map(src.map(s => [s.href, s])).values()].slice(0, 12).map(s => page(s, 3e6, until)));
    for (const j of js) if (j.status === 'fulfilled') text += '\n' + j.value.body;
    return { host, ok: true, text };
  } catch (e) { return { host, ok: false, text: '' }; }
}
// a project that has not launched can say so on its website
const NOCOIN = /\bno (?:coin|CA) yet\b/i;
const has = (text, a) => new RegExp('(?<![1-9A-HJ-NP-Za-km-z])' + a + '(?![1-9A-HJ-NP-Za-km-z])').test(text);
function named(text) { // addresses the site presents as coins
  const out = new Set();
  for (const m of text.matchAll(/(?<![1-9A-HJ-NP-Za-km-z])[1-9A-HJ-NP-Za-km-z]{39,40}(?:pump|bonk)(?![1-9A-HJ-NP-Za-km-z])/g)) out.add(m[0]);
  for (const m of text.matchAll(/(?:pump\.fun\/(?:coin\/)?|solscan\.io\/token\/|birdeye\.so\/token\/|jup\.ag\/tokens\/)([1-9A-HJ-NP-Za-km-z]{32,44})(?![1-9A-HJ-NP-Za-km-z])/g)) out.add(m[1]);
  return [...out].filter(a => !SKIP.has(a));
}

/* ---- identities ---- */
function handleOf(s) {
  if (!s) return null; let u; try { u = new URL(/^https?:/i.test(s) ? s : 'https://' + s); } catch { return null; }
  if (!/^(www\.|mobile\.)?(x|twitter)\.com$/i.test(u.hostname)) return null;
  const p = u.pathname.split('/').filter(Boolean);
  if (p[0] === 'i' && p[1] === 'communities' && /^\d+$/.test(p[2] || '')) return { key: 'c' + p[2], t: 'X community', community: true };
  if (!p[0] || !/^\w{1,15}$/.test(p[0]) || /^(i|home|search|explore|intent|share|hashtag|settings)$/i.test(p[0])) return null;
  return { key: '@' + p[0].toLowerCase(), t: '@' + p[0], h: p[0], post: p[1] === 'status' };
}
function hostOf(s) { const u = s && safeUrl(/^https?:/i.test(s) ? s : 'https://' + s); return u && !SHARED.test(u.hostname) ? u.hostname.toLowerCase().replace(/^www\./, '') : null; }
const full = s => /^https?:/i.test(s) ? s : 'https://' + s;
const tidy = t => { const x = handleOf(t.twitter) || handleOf(t.website), h = hostOf(t.website); return { a: t.id, name: String(t.name || '').slice(0, 60), symbol: String(t.symbol || '').slice(0, 20), icon: t.icon || '', x, host: h, link: h ? full(t.website) : null, approx: !!t.approx, at: t.createdAt || (t.firstPool && t.firstPool.createdAt) || null, mcap: t.mcap || null, holders: t.holderCount || null }; };

async function bio(h) {
  if (!process.env.X_BEARER || !h) return null;
  try { const r = await json(`https://api.x.com/2/users/by/username/${h}?user.fields=description,url,entities`, { authorization: 'Bearer ' + process.env.X_BEARER }); return r.data ? JSON.stringify(r.data) : null; } catch { return null; }
}

async function check(ca) {
  const [a, b] = await Promise.allSettled([jup(ca), dexTokens(ca)]);
  const one = a.status === 'fulfilled' && a.value.find(t => t.id === ca), two = b.status === 'fulfilled' && b.value.find(t => t.id === ca);
  let t = one || two; if (!t) { if (a.status === 'rejected') throw a.reason; return null; }
  if (one && two) t = { ...one, twitter: one.twitter || two.twitter, website: one.website || two.website };
  const me = tidy(t);
  const qs = [...new Set([me.symbol, me.name, me.x && me.x.h, me.host && me.host.split('.')[0]].filter(q => q && q.length > 1).map(q => q.toLowerCase()))].slice(0, 4);
  const pool = new Map([[ca, me]]);
  const [main, extra] = await Promise.all([Promise.allSettled(qs.map((q, i) => wait(i * 250).then(() => jup(q)))), Promise.allSettled(qs.slice(0, 3).map(dexSearch))]);
  for (const f of [...main, ...extra]) if (f.status === 'fulfilled') for (const x of f.value) if (!pool.has(x.id)) pool.set(x.id, tidy(x));
  const partial = main.some(f => f.status === 'rejected') || !one;
  const fam = [...pool.values()].filter(c => c.a === ca || (c.x && me.x && c.x.key === me.x.key) || (c.host && c.host === me.host) || (c.icon && c.icon === me.icon));
  fam.forEach(c => { c.why = [c.x && me.x && c.x.key === me.x.key && 'x', c.host && c.host === me.host && 'site', c.icon && c.icon === me.icon && 'picture'].filter(Boolean); });

  const hosts = [...new Map([me, ...fam].filter(c => c.host).map(c => [c.host, c.link])).entries()].slice(0, 3);
  const [bioText, ...sites] = await Promise.all([bio(me.x && me.x.h), ...hosts.map(([, l]) => readSite(l))]);
  const site = sites.find(s => s.host === me.host);
  for (const c of fam) { const s = sites.find(s => s.host === c.host); c.back = !!(s && has(s.text, c.a)) || !!(bioText && c.x && me.x && c.x.key === me.x.key && has(bioText, c.a)); }

  // does the site name a different coin instead?
  let others = [];
  if (site && site.ok && !me.back) {
    const list = named(site.text).filter(a => a !== ca);
    if (list.length && list.length <= 3) {
      let seen = await dexTokens(list.join(',')).catch(() => []); if (!seen.length) seen = await jup(list.join(',')).catch(() => []);
      for (const a of list) { const k = seen.find(s => s.id === a); if (!k) continue; let c = fam.find(c => c.a === a); if (!c) { c = { ...tidy(k), why: [] }; c.x = me.x; c.host = me.host; fam.push(c); } c.back = true; others.push(a); }
    }
  }
  const linksX = site && site.ok && me.x && me.x.h ? new RegExp('(?:x|twitter)\\.com/(?:#!/)?@?' + me.x.h + '(?!\\w)', 'i').test(site.text) : null;
  // only an older coin, confirmed by its own site and linking the profile itself, can dispute this one: a later copy can't
  const rivals = me.x ? [...new Set(fam.filter(c => c.x && c.x.key === me.x.key && c.host && c.host !== me.host && c.back && !c.x.post && (Date.parse(c.at) || 9e15) <= (Date.parse(me.at) || 9e15)).map(c => c.host))] : [];
  const verdict = me.back ? (rivals.length ? 'disputed' : linksX === false ? 'siteonly' : 'linked') : others.length ? 'other' : site && site.ok && NOCOIN.test(site.text) ? 'notyet' : !me.host ? 'nosite' : !site.ok ? 'down' : 'none';

  fam.sort((a, b) => (Date.parse(a.at) || 9e15) - (Date.parse(b.at) || 9e15));
  const total = fam.length, keep = fam.filter(c => c.a === ca || c.back), rest = fam.filter(c => !keep.includes(c)).slice(0, Math.max(0, 47 - keep.length));
  const coins = fam.filter(c => keep.includes(c) || rest.includes(c)).map(c => ({ a: c.a, pic: c.icon ? fam.find(o => o.icon === c.icon).a : c.a, name: c.name, symbol: c.symbol, at: c.at, approx: c.approx, n: fam.indexOf(c) + 1, x: c.x && c.x.t, key: c.x ? c.x.key : c.host || '', host: c.host, back: c.back, why: c.why, post: !!(c.x && c.x.post) }));
  return { ca, verdict, partial, total, coins, others, rivals, site: me.host ? { host: me.host, ok: site.ok, linksX } : null, xChecked: !!bioText, checkedAt: new Date().toISOString() };
}

const hits = new Map();
module.exports = async (req, res) => {
  const ca = String((req.query && req.query.ca) || '').trim();
  res.setHeader('x-content-type-options', 'nosniff');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET.' });
  if (!CA.test(ca)) return res.status(400).json({ error: 'That is not a Solana address.' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (h.length >= 20) return res.status(429).json({ error: 'Too many checks. Wait a minute and try again.' });
  h.push(now); hits.set(ip, h); if (hits.size > 5000) hits.clear();
  try {
    const r = await check(ca);
    if (!r) return res.status(404).json({ error: 'No Solana coin found at that address. Brand new coins can take a minute to show up.' });
    res.setHeader('cache-control', r.partial ? 'no-store' : 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).json(r);
  } catch (e) {
    console.error('check failed', ca, e.message);
    res.status(502).json({ error: (e.status || 0) === 429 ? 'The coin data source is busy. Try again in a minute.' : 'The coin data source did not answer. Try again.' });
  }
};
module.exports._t = { handleOf, hostOf, named, has, safeUrl, isPublic, check };
