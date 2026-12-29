import * as T from 'three';
import{avatar,pfpUrl}from'./pfp.js';import{coinLogo,metalOf}from'./coin.js';
const CONFIG={ticker:'XBACK',ca:'',x:'Usexback'}; // fill in ca and x at launch
const $=i=>document.getElementById(i),short=a=>a.slice(0,4)+'…'+a.slice(-4),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const M='9yLrHRJj3UTztorG2FEPHsTQWH75erXkPAJZrrWLpump',Y='3VoWcdBsK8iymPXQ8W9ooTVaPbdKUBqcvtbtYMnapump';
// swarm coins #108 to #62, as listed on swarming.fun on 28 Dec 2026
const kids='398RcgMaJHqVogtTMqAUsanhXpVJjkXjPkS3ueHeqLY2 7SH9p6A4ivSybAD3kEE986s3KiUD2H9uuE8ZgUQnCYU4 rD4rokxA9RS7sm3u47SxvyNqiaV5Fmjhq1u4haqn295 DxHkKqn6u81JQJZZDVgP3Z3Tz7cPsav5MuwCTZDYZaJ5 2iu3iMWiszyFbZ1puCmqrn7RpnHfRG2ReJbi6Nr7JgXN CJZJcAXyms9jYdwd8LtymAjwyebYdsDoc35tv7xz1Rfi BwdTMpdi65z5sim6oSFuDpdiBuTgRBwGgPAXGDXm1cKv 69JfhmR5mPDXKQt9SMxNnSi4DbpjP88fa4twk3TC9HHf GfkZnosm34xrdsqNiWnnKGfozTfApNhVjdQyU4H3wR7D N3hjqjghHjsCPPuH4k81B8n5tcX5Nf1twdbqieKrenn ENAV9dbZgcxXvtKHKzu7qR4STCBJryPMziwz34D6DfhP H8gacoVzQmdpGtW7teKPZ3iTC9D5UAeViMmZj3Y2Xh4n 8ajMgMkrQqG5UyKbUEsa4fJU6AH1NiAYNq9Ygcc1bzop FyhK1F8o3cohfJq1aZkQm7r9JKcPKBrP56q2grympXow 67KeBmgiGSQnV6PjKffAqSo3FNZMf2dyems6r9ZZSfk HaX89UYkLWUgAyEpRyKnVoayLPHKppq1AxGNkwBZPtew GDUmDa1p6p1zu2aN4h3GBimEtXia7oMHXhdoYTpi3Y4y J6W9LjVPx8KYs4q8N3NMSftmLnCfGMNeTeMAJkX1MEPc 57yKFbCdwsLRrw6spqTJ41LdmDdwmrfo2Gt7kCz1uu4v BvDnZoRiitLh1bTwJcCsREyMt8Wg1b8yXpYi3dBBAwiK AA2HG8pK2UXwHputHSxgFbkdq3oc2FfMiTtsbk7Qseu C7WjyAavn3qLbPwbSehvHjgtrmoMKVqTW4emDd5LV7Y8 EWQ8NWXak8V98wvRHr4SWjQutD6nHQkYKCkU9jFqihr2 BUmwqwJ8emaQaNLdYqEGXMBqr46JXFfZnSPWpRQAMYyd Gp1ya7J7sWHANsF5pX3iVMLfxgrQGFX2MJq5YBms1RKu AoX2ZELzvxYB4NSdBnJq4TYmvsZEqpyKhZkZu2TerU1b DUaEqeVSKJYpryJEv6adob2yuiPTCyuoxi9Jj1EdFYYS Ek3VVQY4ynSoJkdJZvDD8Qf7iy8YGbhDjWHswBxsxjw6 9MTrsm6w6qx8Gtm1nim4rkmuUwwWbtzfusdvBFtE7yTP 6GELY3cMzhUpHiewS4jAJVJ5bL4iwbuDus71njUomW5s 4DaWBYtfQqNg51Agrfi5fRuEgsSJcgCj6dhaUt2wuepk CJiJWR5WEU7YYhKfhsPnXVDsu84oCEZksG8WMdY9fku3 4CLQVqJS4mBN6wrA5qLqK2VnM2agTprm75LJPRd5fmh7 FQ1tPuFPGZq8XHy6Z2ZuGJcRYHZ5F4UMqqDeqRTbHfjc 5B3uVQ25bwn2KsieP2AAVETLxZaFVmJLmocLVdF7ytN6 G2bUwKFiiCzX4d8BqHqwsaVC7AaWyZBxWHj1J7XW9ne1 jeA4cHRGX8iUctcubRxUJ2s3EUxcp9PvMZdbCE8p2hK 4ivudiAp8mz3G9EVzugD4hjALPeEMpYFtehS5CzKFWww EMFxx9RWtaqQcYmesiDE47jXdq3ca4ZFd5Bg3aJUebtr Hp7rzJ1c6RfhfpFzqMZEyYz3mWuSyAYQvXJjVcRCUUo9 8UzyPRLBfkBwvaQxtJQxYPdS3W287AZK54xY4zn8cifv B9LymBcgfb9QMAhXTBKGejTkw8pfnWnb1axBvy5woNF9 86pzNFjgeNjuq9HLyKHXoGMboNZzg2CDB1CLdESE4WcF 3abJJxX9aA8y3jRZAavx14ELvbsNwddfa84yZbTyFqN9 Hec6a3XKG3gSDkSt5tc1oEAcmjYAJBwSXw1k9ZWmgSB6 875oxmaBtaEMh5XW3Rap3JgxTubnwwKXPPcEiGd4L8X5 5hQGdG35GwJcmKoBZTLoVGRhPFBrBUjBAYaqkuBPx8Tr'.split(' ');
const examples=[
 {tab:'@UseSwarming',ex:1,count:'SWARM coins, newest first',ids:[{t:'@UseSwarming',u:'swarming.fun',p:[0,0],r:1.25}],coins:[{a:M,main:1,id:0,pic:M,p:[2.95,2.95],r:.86,tag:'Main'},...kids.map((a,i)=>({a,id:0,n:108-i,pic:a,tag:'#'+(108-i),r:.37}))]},
 {tab:'@YouCanSwarm',ex:2,count:'3 coins, one picture',same:[[0,1],[0,2]],ids:[{t:'@YouCanSwarm',u:'youcanswarm.xyz',p:[1.7,1.7],r:1.3},{t:'@YouCanSwarmSol',u:'no website',p:[.1,-2.35],r:1.15,ghost:1}],coins:[{a:Y,main:1,id:0,p:[-2.3,2.35],r:.95,pic:Y,tag:'1st'},{a:'H8dP1wbk1zKeDdAfuT3DBucEaWvNGbyAKf2MpRFpump',id:1,late:75,at:'15:31',p:[-3,-1.25],r:.68,pic:Y,tag:'2nd'},{a:'FrSdz6bg5fNZkXzeZ3HkSMZxW6iFmRpV1Bx3FWgVpump',id:1,late:80,at:'15:36',p:[3.05,-1.55],r:.68,pic:Y,tag:'3rd'}]}];
let S=examples[0],sel=M,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cell=(k,v)=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`,nth=n=>n+(['th','st','nd','rd'][(n%100-n%10)/10===1?0:n%10]||'th');
const when=s=>s?new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' UTC':'Unknown';

function exampleText(c){const I=S.ids[c.id],two=S.ex===2;
 if(c.main)return['yes','This coin gets a link back',two?`${I.u} publishes this exact address.`:`${I.u} publishes this exact address as its one main coin.`,'Same address',two?'28 Dec, 14:15 UTC':'28 Dec, 20:19 UTC'];
 if(c.n)return['','Not the main coin',`swarming.fun lists it as swarm coin #${c.n}, launched by the project’s own wallet.`,`Listed as #${c.n}`,'28 Dec 2026'];
 return['','No link back found',`Same name and picture as ${short(Y)}, launched ${c.late} minutes later with a different X account.`,'None given',`28 Dec, ${c.at} UTC`]}
function liveText(c){const r=S.res,me=c.a===r.ca,h=c.c.host,X=c.c.x,W=r.site&&r.site.host;let k='',t,p,w;
 if(me)switch(r.verdict){
  case'linked':k='yes';t='This coin gets a link back';p=r.xChecked?`${W} or ${X} names this exact address.`:`${W} publishes this exact address${r.site&&r.site.linksX?` and links to ${X}`:''}.`;w='Same address';break;
  case'siteonly':t='The website names it, but not the X';p=`${W} publishes this address, but does not link to ${X}. Anyone can build a site that names its own coin.`;w='Same address';break;
  case'disputed':t='More than one site claims this X';p=`${W} names this address, but an older coin from ${r.rivals[0]} links to ${X} too.`;w='Same address';break;
  case'other':t='The website names another coin';p=`${W} publishes ${r.others.map(short).join(' and ')}, not this address.`;w=short(r.others[0]);break;
  case'notyet':t='The project says it has no coin yet';p=`${W} says “No coin yet”, so going by its own website this coin is not theirs.`;w='No coin yet';break;
  case'nosite':t='No link back found';p=X?`It links to ${X}, but gives no project website that could confirm it. Vamps often look like this.`:'It gives no X account or project website, so there is nothing to confirm it.';w='None given';break;
  case'down':t='The website did not answer';p=`${W} could not be read, so this coin is unconfirmed for now.`;w='Could not be read';break;
  default:t='No link back found';p=`${W} was read, but this address is not on it. It may be a vamp, or the project has not added its CA.`;w='Address not found'}
 else if(c.c.back){k='yes';t='This coin gets a link back';p=`${h||'The project'} publishes this exact address.`;w='Same address'}
 else{const why=c.c.why.map(w=>({x:'X account',site:'website',picture:'picture'})[w]);t='Unconfirmed';p=`Shares the same ${why.join(' and ')||'name'} as ${short(r.ca)}. Check it to read its own links.`;w=h||'None given'}
 return[k,t,p,w,(c.c.approx?'Pool opened ':'')+when(c.c.at)]}
function dock(){const c=S.coins.find(c=>c.a===sel),[k,t,p,w,l]=S.res?liveText(c):exampleText(c),X=S.res?(c.c.x||'None given'):S.ids[c.id].t;
 $('dock').innerHTML=`<div class="swap who"><img src="${pfpUrl(c.pic,192)}" alt="" class="${c.main?'on':''}"><div><h2 class="${k}">${t}</h2><p>${esc(p)}</p>${S.res&&sel!==S.res.ca?`<button type="button" class="lnk" data-check="${c.a}">Check this coin</button>`:''}</div></div><dl class="swap">${cell('Address',(c.c?c.c.symbol+' ':'')+short(c.a))+cell('Project website',w)+cell('Launched',l)+cell('X account',X[0]==='@'&&!(S.res&&S.res.xChecked)?X+', bio not checked':X)}</dl>`;
 for(const b of $('list').children)b.setAttribute('aria-pressed',b.dataset.a===sel)}
function lists(){$('tabs').innerHTML=examples.map((s,j)=>`<button type="button" data-i="${j}" aria-pressed="${S===s}">${s.tab}</button>`).join('');
 $('cnt').textContent=S.count;$('list').innerHTML=S.coins.map(c=>`<button type="button" data-a="${c.a}"><img src="${pfpUrl(c.pic,64)}" alt=""><span>${esc(c.tag)}</span>${short(c.a)}</button>`).join('');$('list').scrollLeft=0}

/* API answer to a map */
function toSet(r){const groups=[],keyOf=c=>c.key||'none';const me=r.coins.find(c=>c.a===r.ca);
 for(const c of[me,...r.coins]){const k=keyOf(c);if(!groups.some(g=>g.k===k)&&groups.length<4)groups.push({k,t:c.x||c.host||'No links given',u:c.x?c.host||'no website':c.host?'website':''})}
 for(const g of groups){const h=r.coins.find(c=>keyOf(c)===g.k&&c.host&&(c.back||c===me));if(h&&h.x)g.u=h.host;g.ghost=!r.coins.some(c=>keyOf(c)===g.k&&c.back)}
 const list=r.coins.filter(c=>groups.some(g=>g.k===keyOf(c))),main=me.back?me:list.find(c=>c.back);
 list.sort((a,b)=>(b===main)-(a===main)||(b===me)-(a===me)||a.n-b.n);
 const n=list.length,coins=list.map(c=>({a:c.a,c,id:groups.findIndex(g=>g.k===keyOf(c)),main:c===main?1:0,tag:nth(c.n),pic:c.pic||c.a}));
 if(groups.length===1){groups[0].p=[0,0];groups[0].r=1.25;const hero=coins[0],rest=coins.slice(1);hero.p=[2.95,2.95];hero.r=.8;
  const caps=rest.length<=9?[[3,9,.5]]:rest.length<=22?[[2.5,9,.42],[3.8,13,.42]]:[[2.15,12,.37],[3.1,16,.37],[4.05,19,.37]];let k=0,left=rest.length;
  for(const[R,cap,z]of caps){const m=Math.min(cap,left);for(let i=0;i<m;i++){const c=rest[k++];c.rad=R;c.r=z;c.ang=Math.PI/4+.44+(i+.5)/m*(Math.PI*2-.88)}left-=m}}
 else{ // several accounts: settle them with a small spring layout
  const G=groups.length;groups.forEach((g,i)=>{const a=.75-i/G*Math.PI*2;g.p=[Math.cos(a)*2.2,Math.sin(a)*2.2];g.r=G>2?.98:1.2});
  const z=n>24?.29:n>10?.38:.58;coins.forEach((c,i)=>{c.r=c.main||c.a===r.ca?Math.max(z,.68):z;const g=groups[c.id].p,a=i*2.4;c.p=[g[0]*1.35+Math.cos(a)*1.3,g[1]*1.35+Math.sin(a)*1.3]});
  const N=[...groups,...coins];for(let s=0;s<420;s++){for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j];let x=b.p[0]-a.p[0],y=b.p[1]-a.p[1],d=Math.hypot(x,y)||.01;const w=a.r+b.r+(a.t&&b.t?1.1:a.t||b.t?.55:.16);if(d<w){const q=(w-d)/d*.5;a.p[0]-=x*q;a.p[1]-=y*q;b.p[0]+=x*q;b.p[1]+=y*q}}
   for(const c of coins){const g=groups[c.id],x=g.p[0]-c.p[0],y=g.p[1]-c.p[1],d=Math.hypot(x,y)||.01,q=(d-(g.r+c.r+.7))/d*.06;c.p[0]+=x*q;c.p[1]+=y*q}
   for(const m of N){const l=4.35-m.r,d=Math.hypot(...m.p);if(d>l){m.p[0]*=l/d;m.p[1]*=l/d}}}}
 const pic=coins.filter(c=>c.c.why.includes('picture')&&c.id!==coins.find(q=>q.a===r.ca).id).slice(0,4).map(c=>[coins.findIndex(q=>q.a===r.ca),coins.indexOf(c)]);
 return{res:r,ids:groups,coins,same:pic,count:r.total===1?'1 coin found':`${r.total} coins found${r.total>n?`, ${n} shown`:''}, oldest is 1st`}}

/* scene */
let api={load(){},pick(){},busy(){}};
function scene(){
 const el=$('stage'),R=new T.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;el.prepend(R.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,100),root=new T.Group();sc.add(root);
 // softbox studio for the reflections
 const st=new T.Scene();st.background=new T.Color('#d9e0f1');const box=(x,y,z,w,h,i,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);st.add(m)};
 box(0,9,5,12,4,5);box(-9,3,5,3,9,3.4);box(9,-1,6,2,8,2.2);box(0,-9,3,14,5,.5,'#3a4cff');box(0,0,-9,20,20,.8,'#dfe6ff');
 const pm=new T.PMREMGenerator(R);const env=pm.fromScene(st,.02).texture;
 const sun=new T.DirectionalLight('#fff',1.5);sun.position.set(-4,7,10);sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<900?1024:2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:26});sun.shadow.radius=11;sun.shadow.blurSamples=18;sun.shadow.bias=-.0006;sc.add(sun);
 const wall=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({color:'#2436a0',opacity:.21}));wall.position.z=-.75;wall.receiveShadow=true;sc.add(wall);
 // coin: bevelled rim, recessed face, radius 1
 const prof=[[1.045,-.1],[1.03,-.02],[1,.06],[.988,.11],[.96,.135],[.93,.135],[.91,.12],[.9,.085],[0,.085]].map(p=>new T.Vector2(...p));
 const cg=new T.LatheGeometry(prof,72).rotateX(Math.PI/2);cg.computeVertexNormals();{const n=cg.attributes.normal,p=new T.Vector3();for(let i=0;i<n.count;i++){p.fromBufferAttribute(n,i);p.z=Math.max(p.z,.3);p.normalize();n.setXYZ(i,p.x,p.y,p.z)}}const fg=new T.CircleGeometry(.895,56).translate(0,0,.0875);
 const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.28,clearcoat:1,clearcoatRoughness:.07,envMap:env,envMapIntensity:.95,...o});
 const rims={gold:mat('#f0a818',{metalness:.45}),silver:mat('#cdd6e8',{metalness:.45}),copper:mat('#d2743a',{metalness:.45}),dark:mat('#2b3247')},white=mat('#ffffff'),blue=mat('#0a00f0',{roughness:.22,envMapIntensity:.42}),ink=mat('#0b0d14',{roughness:.3,envMapIntensity:.5}),thread=new T.MeshStandardMaterial({color:'#8d9abc',roughness:.6,envMap:env}),dark=new T.MeshStandardMaterial({color:'#0b0d14',roughness:.5,envMap:env,envMapIntensity:.4});
 const texs=[];function face(draw,size=192){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';draw(g,size);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;texs.push(t);return new T.Mesh(fg,new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}))}
 const txt=(g,s,x,y,px,w=600,max=1e4)=>{do{g.font=`${w} ${px}px Host,sans-serif`;px-=2}while(g.measureText(s).width>max);g.fillText(s,x,y)};
 const cyl=new T.CylinderGeometry(1,1,1,8).translate(0,.5,0),UP=new T.Vector3(0,1,0),v=new T.Vector3(),q=new T.Vector3();
 const span=(m,a,b,r)=>{v.copy(b).sub(a);const l=v.length();m.position.copy(a);m.quaternion.setFromUnitVectors(UP,v.divideScalar(l||1));m.scale.set(r,Math.max(l,.001),r)};
 let w={coins:[],ids:[],beads:[]},t0=0,hover=null,px=0,py=0,mx=0,my=0;
 const spring=t=>t<=0?0:t>=1?1:1-Math.exp(-6*t)*Math.cos(9*t),ease=t=>{t=Math.min(1,Math.max(0,t));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
 let busy=0;function load(){root.traverse(o=>{if(o.isMesh&&o.geometry!==cg&&o.geometry!==fg&&o.geometry!==cyl)o.geometry.dispose()});root.clear();texs.splice(0).forEach(t=>t.dispose());
  w={coins:[],ids:[],beads:[],S};
  const add=(g,m,p=root)=>{const o=new T.Mesh(g,m);o.castShadow=true;p.add(o);return o};
  S.ids.forEach(d=>{const g=new T.Group();g.position.set(...d.p,.35);const b=add(cg,d.ghost?white:ink,g);const f=face((c,s)=>{c.beginPath();c.arc(s/2,s/2,s/2,0,7);c.clip();c.drawImage(avatar(s,'id:'+(d.pic||d.t)),0,-s*.13);c.fillStyle=d.ghost?'#fff':'#0b0d14';c.fillRect(0,s*.61,s,s*.4);c.fillStyle=d.ghost?'#0b0d14':'#fff';txt(c,d.t,s/2,s*.71,s*.135,600,s*.8);c.fillStyle=d.ghost?'#565c6b':'#aeb8d4';txt(c,d.u,s/2,s*.83,s*.085,400,s*.56)},768);g.add(f);root.add(g);w.ids.push({d,g})});
  const rings=[[2.15,12],[3.1,16],[4.05,19]];let k=0;
  S.coins.forEach((c,j)=>{const rim=rims[metalOf(c.pic)],g=new T.Group(),b=add(cg,rim,g);
   const f=face((x,s)=>x.drawImage(coinLogo(s,c.pic),0,0),c.r>.5?512:256);g.add(f);root.add(g);
   let bd=null;if(c.main){bd=new T.Group();bd.position.set(.72,-.7,.2);bd.scale.setScalar(.36);add(cg,blue,bd);bd.add(face((x,s)=>{x.fillStyle='#0a00f0';x.fillRect(0,0,s,s);x.strokeStyle=x.fillStyle='#fff';x.lineWidth=s*.13;x.beginPath();x.moveTo(s*.8,s*.5);x.lineTo(s*.42,s*.5);x.stroke();x.beginPath();x.moveTo(s*.5,s*.24);x.lineTo(s*.17,s*.5);x.lineTo(s*.5,s*.76);x.fill()},256));g.add(bd)}
   const o={c,g,b,f,bd,rim,lift:0,ph:j*2.4,th:add(cyl,thread),lead:add(cyl,dark)};o.lead.visible=false;g.userData.a=c.a;
   if(c.rad&&!S.ex){o.rad=c.rad;o.ang=c.ang;o.t=.25+j*.05}else if(!c.p){let m=k++,r=0;while(m>=rings[r][1])m-=rings[r++][1];o.rad=rings[r][0]+Math.sin(j*7.3)*.13;o.ang=Math.PI/4+.44+(m+.5)/rings[r][1]*(Math.PI*2-.88)+Math.sin(j*3.1)*.03;o.dir=.017/(r*.5+1);o.t=.25+(47-j)*.042}else o.t=c.main?.1:.3+Math.min(j*.3,1.6);
   w.coins.push(o)});
  // signals running from the coins to the profile
  w.beads=w.coins.map((o,j)=>{const m=add(new T.SphereGeometry(.05,12,10),dark);m.castShadow=false;return{m,o,s:.16+(j*37%11)/90,p:(j*.618)%1}});
  w.linkAt=S.ex===1?2.5:2;const main=w.coins.find(o=>o.c.main);w.main=main;if(main){const i=S.ids.length>1,I=S.ids[main.c.id];
  const A=new T.Vector3(...I.p,.55),B=new T.Vector3(...main.c.p,.7),d=B.clone().sub(A).normalize(),n=new T.Vector3(-d.y,d.x,0).multiplyScalar(i?1:-1.05),s=A.clone().addScaledVector(d,I.r*.8),e=B.clone().addScaledVector(d,-main.c.r-.36).addScaledVector(n,0);
  const cv=new T.CubicBezierCurve3(s,s.clone().lerp(e,.42).add(n).setZ(1.05),e.clone().addScaledVector(d,-.95).setZ(.95),e);
  w.cv=cv;w.tube=add(new T.TubeGeometry(cv,90,.135,20),blue);w.max=w.tube.geometry.index.count;w.tip=add(new T.ConeGeometry(.34,.5,40),blue);w.cap=add(new T.SphereGeometry(.135,20,14),blue);
  w.glow=[0,1,2].map(()=>{const m=add(new T.TorusGeometry(.142,.03,12,32),white);m.castShadow=false;return m})}
  if(S.same)w.same=S.same.map(([i,j])=>{const a=w.coins[i],b=w.coins[j];return[...Array(17)].map((_,q)=>({m:add(new T.SphereGeometry(.035,10,8),dark),a,b,q:(q+1)/18}))}).flat();
  t0=performance.now()/1e3;if(still)t0-=20;w.shot=null;size()}
 const P=(o,t)=>{const x=(t-o.t)/.95,s=still?1:spring(x),c=o.c;let X,Y0;if(c.p)[X,Y0]=c.p;else{const a=o.ang+(still?0:Math.sin(t*.22+o.rad)*.07),r=o.rad+(1-Math.min(1,s))*2.4;X=Math.cos(a)*r;Y0=Math.sin(a)*r}
  const z=(c.main?.5:.12)+(still?0:Math.sin(t*.9+o.ph)*.07)+o.lift*.75+(1-s)*3;return[X,Y0,z,s]};
 let W=0,H=0,vis=true,cap=2,last=0,slow=0;
 function size(){const m=innerWidth<=900,dk=0;el.style.bottom=m?'':$('dock').offsetHeight+52+'px';W=el.clientWidth;H=el.clientHeight;if(!W||!H)return;R.setPixelRatio(Math.min(devicePixelRatio,cap));R.setSize(W,H,false);
  const top=m?46:78,h=H-dk-top-(m?6:14),left=m?0:$('copy').getBoundingClientRect().right+6,ww=W-left-(m?0:16),ppu=Math.min(ww/(m?9.7:9.3),h/9.0);
  cam.aspect=W/H;cam.userData.d=H/ppu/2/Math.tan(cam.fov*Math.PI/360);const cx=left+ww/2,cy=top+h/2;cam.setViewOffset(W,H,W/2-cx,H/2-cy,W,H);cam.userData.c=[cx,cy];if(still)frame()}
 let lt=0;function frame(){const now=performance.now()/1e3,dt=Math.min(.1,now-lt),t=now-t0;lt=now;const g=!w.main?0:still?1:ease((t-w.linkAt)/.95);px+=(mx-px)*.05;py+=(my-py)*.05;
  const D=cam.userData.d||20;cam.position.set(px*1.9,-py*1.5,D);cam.lookAt(0,0,0);
  for(const o of w.coins){const on=o.c.a===sel,want=hover===o?1:on&&!o.c.main?(o.c.r>.5?.3:.8):0;o.lift+=(want-o.lift)*(still?1:.13);const[x,y,z,s]=P(o,t);o.g.position.set(x,y,z);const r=o.c.r*(1+o.lift*.34)*Math.max(.001,s);
   const pop=o.c.main&&!still?Math.sin(Math.min(1,Math.max(0,(t-w.linkAt-.8)/.5))*Math.PI)*.13:0;o.g.scale.setScalar(r*(1+pop));
   const sp=o.c.main&&!still?ease((t-w.linkAt-.7)/.8)*Math.PI*2:0;o.g.rotation.set(-y*.045+(still?0:Math.sin(t*.7+o.ph)*.1),x*.05+(still?0:Math.cos(t*.6+o.ph)*.12)+(1-s)*3+sp,0);
   if(o.c.main){const lit=g>.86;o.b.material=lit?blue:o.rim;o.bd.visible=lit}
   const I=w.ids[o.c.id].g.position;v.set(x-I.x,y-I.y,0).normalize();const ir=w.S.ids[o.c.id].r*.96;const a=new T.Vector3(I.x+v.x*ir,I.y+v.y*ir,-.1),b=new T.Vector3(x,y,Math.min(z-.05,o.lift>.05?9:-.12));o.A=a;o.B=b;const hot=(on||hover===o)&&!o.c.main;
   o.th.visible=s>.2;o.th.material=hot?dark:thread;span(o.th,b,a,hot?.026:.011)}
  for(const b of w.beads){const p=still?.55:(b.p=(b.p+dt*b.s*(busy?5:b.o.c.a===sel?1.8:1))%1);b.m.visible=t>b.o.t+1;b.m.position.lerpVectors(b.o.B,b.o.A,ease(p)*.98);b.m.scale.setScalar((b.o.c.a===sel&&!b.o.c.main?1.7:1)*Math.min(1,(1-p)*7,p*7))}
  if(w.same)for(const s of w.same){s.m.visible=t>1.9;s.m.position.lerpVectors(s.a.g.position,s.b.g.position,s.q).setZ(-.15)}
  w.ids.forEach((d,i)=>{const s=still?1:spring((t+.15-i*.4)/.9);const hit=still?0:Math.sin(t*(busy?9:2.1)+i)*(busy?.03:.006);d.g.scale.setScalar(d.d.r*Math.max(.001,s)*(1+hit));d.g.rotation.set(py*.12,px*.18+(1-s)*2,0)});
  if(w.main){const show=g>.01;w.tube.visible=w.tip.visible=w.cap.visible=show;if(show){w.tube.geometry.setDrawRange(0,Math.floor(w.max*g/120)*120);w.cv.getPointAt(Math.min(1,g),q);w.cv.getTangentAt(Math.min(1,g),v);w.cap.position.copy(w.cv.getPointAt(0));w.tip.position.copy(q).addScaledVector(v,.2);w.tip.quaternion.setFromUnitVectors(UP,v)}
  w.glow.forEach((m,i)=>{const p=still?(i+1)/4:(t*.42+i/3)%1;m.visible=g>=1&&p>.24;w.cv.getPointAt(p,m.position);w.cv.getTangentAt(p,v);m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),v);m.scale.setScalar(1)})}
  R.render(sc,cam);const tip=$('tip');if(hover){q.copy(hover.g.position);q.y+=hover.c.r*1.45;q.project(cam);tip.textContent=hover.c.tag+'  '+short(hover.c.a);tip.style.opacity=1;tip.style.transform=`translate(${(q.x+1)/2*W}px,${(1-q.y)/2*H}px) translate(-50%,-100%)`}else tip.style.opacity=0}
 const ray=new T.Raycaster(),pt=new T.Vector2();function at(e){const b=R.domElement.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,cam);
  const h=ray.intersectObjects(w.coins.map(o=>o.b))[0];if(h)return w.coins.find(o=>o.b===h.object);let best=null,bd=22;for(const o of w.coins){q.copy(o.g.position).project(cam);const d=Math.hypot((q.x-pt.x)*W/2,(q.y-pt.y)*H/2);if(d<bd)bd=d,best=o}return best}
 const hero=document.querySelector('.hero');hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;hover=e.target===R.domElement?at(e):null;R.domElement.style.cursor=hover?'pointer':'';if(still)frame()});hero.addEventListener('pointerleave',()=>{hover=null;mx=my=0});
 R.domElement.addEventListener('click',e=>{const o=at(e);if(o)pick(o.c.a)});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(el);new ResizeObserver(size).observe(el);
 if(!still)R.setAnimationLoop(n=>{if(!vis||!W)return;const d=n-last;last=n;if(d>26&&d<200)slow++;else if(slow)slow-=.5;if(slow>45&&cap>1){cap=cap>1.5?1.5:1;slow=0;size()}frame()});
 return{load,busy(b){busy=b},pick(){if(still)frame()}}}

function pick(a){sel=a;dock();api.pick();const b=[...$('list').children].find(b=>b.dataset.a===a),l=$('list');if(b)l.scrollTo({left:b.offsetLeft-l.offsetLeft-l.clientWidth/2+b.offsetWidth/2,behavior:still?'auto':'smooth'})}
function show(set,a){S=set;sel=a||set.coins[0].a;lists();dock();api.load()}
const url=ca=>{try{history.replaceState(null,'',ca?'?ca='+ca:location.pathname)}catch{}};
const msg=(t,b)=>{$('msg').textContent=t;if(b){const e=document.createElement('button');e.type='button';e.className='lnk';e.textContent=b[0];e.onclick=()=>b[1](e);$('msg').append(' ',e)}};
let run=0;
async function check(ca){ca=ca.trim();if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(ca)){msg(ca?'That is not a full Solana address.':'Paste a contract address first.');return}
 const id=++run,b=$('go');$('ca').value=ca;b.disabled=true;b.textContent='Checking';api.busy(1);msg(`Reading the links for ${short(ca)} and the project’s website.`);
 try{const q=await fetch('/api/check?ca='+ca),r=await q.json().catch(()=>({error:'The check did not answer. Try again.'}));if(id!==run)return;if(!q.ok)throw new Error(r.error||'The check failed. Try again.');
  url(ca);show(toSet(r),ca);msg(`${r.partial?'A data source was busy, so some coins may be missing. ':''}Pictures are made up. Checked ${new Date(r.checkedAt).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}.`,['Copy link to this result',async e=>{try{await navigator.clipboard.writeText(location.href);e.textContent='Link copied'}catch{e.textContent=location.href}}]);
  if(innerWidth<=900)$('dock').scrollIntoView({block:'end',behavior:still?'auto':'smooth'})}
 catch(e){if(id===run)msg(e instanceof TypeError?'No connection. Try again.':e.message)}
 finally{if(id===run){api.busy(0);b.disabled=false;b.textContent='Check'}}}
const tabs=()=>{if(innerWidth<=900)$('tabs').style.setProperty('--tabs',$('stage').offsetTop-30+'px')};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){run++;api.busy(0);$('go').disabled=false;$('go').textContent='Check';const i=+b.dataset.i;url();msg('Example from 28 Dec 2026. Pictures are made up.');show(examples[i]);$('tabs').children[i].focus()}};
$('list').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.a)};
$('dock').onclick=e=>{const b=e.target.closest('[data-check]');if(b)check(b.dataset.check)};
$('replay').onclick=()=>api.load();
$('f').onsubmit=e=>{e.preventDefault();check($('ca').value)};
$('up').onclick=()=>{$('ca').focus({preventScroll:true});scrollTo({top:0,behavior:still?'auto':'smooth'})};
if(CONFIG.ca){$('own').hidden=false;$('ownca').textContent=CONFIG.ca;$('copyca').onclick=async()=>{try{await navigator.clipboard.writeText(CONFIG.ca);$('copyca').textContent='Copied'}catch{}}}
if(CONFIG.x){$('xl').hidden=false;$('xl').href='https://x.com/'+CONFIG.x}
for(const e of document.querySelectorAll('image[data-s]'))e.setAttribute('href',pfpUrl(e.dataset.s,256));
lists();dock();tabs();new ResizeObserver(tabs).observe($('copy'));msg('Example from 28 Dec 2026. Pictures are made up.');
const q0=new URLSearchParams(location.search).get('ca');
// flat map for browsers without WebGL
function flat(){
 const el=$('stage'),box=document.createElementNS('http://www.w3.org/2000/svg','svg');box.setAttribute('viewBox','-4.7 -4.6 9.4 9.2');box.setAttribute('class','flat');el.querySelector('canvas')?.remove();el.prepend(box);
 const lay=()=>{el.style.bottom=innerWidth<=900?'':$('dock').offsetHeight+52+'px'};new ResizeObserver(lay).observe($('dock'));
 const draw=()=>{let k=0;const at=S.coins.map(c=>{if(c.p)return c.p;let R=c.rad,a=c.ang;if(!R){let n=k++,r=0;const rings=[[2.15,12],[3.1,16],[4.05,19]];while(n>=rings[r][1])n-=rings[r++][1];R=rings[r][0];a=Math.PI/4+.44+(n+.5)/rings[r][1]*(Math.PI*2-.88)}return[Math.cos(a)*R,Math.sin(a)*R]});
  const disc=(x,y,r,s,f)=>`<circle cx="${x}" cy="${-y}" r="${r}" fill="${f}"/><image href="${pfpUrl(s,256)}" x="${x-r*.9}" y="${-y-r*.9}" width="${r*1.8}" height="${r*1.8}"/>`;let L='',C='',B='';
  S.coins.forEach((c,i)=>{const[x,y]=at[i],I=S.ids[c.id],[X,Y]=I.p,on=c.a===sel;L+=`<path d="M${x} ${-y}L${X} ${-Y}" stroke="${on?'#0b0d14':'#8d9abc'}" stroke-width="${on?.05:.02}"/>`;C+=`<g data-a="${c.a}" style="cursor:pointer">${disc(x,y,c.r,c.pic,c.main?'#0a00f0':on?'#0b0d14':'#fff')}</g>`;
   if(c.main){const d=Math.hypot(X-x,Y-y),u=(X-x)/d,v=(Y-y)/d,q=c.r+.12,ex=x+u*(q+.4),ey=y+v*(q+.4);B=`<path d="M${X-u*I.r*.9} ${-(Y-v*I.r*.9)}L${ex} ${-ey}" stroke="#0a00f0" stroke-width=".26" stroke-linecap="round"/><path d="M${x+u*q} ${-(y+v*q)}L${ex-v*.32} ${-(ey+u*.32)}L${ex+v*.32} ${-(ey-u*.32)}z" fill="#0a00f0"/>`}});
  box.innerHTML=L+S.ids.map(d=>disc(...d.p,d.r,'id:'+(d.pic||d.t),'#0b0d14')+`<rect x="${d.p[0]-1.15}" y="${-d.p[1]+d.r*.62}" width="2.3" height=".44" rx=".22" fill="#0b0d14"/><text x="${d.p[0]}" y="${-d.p[1]+d.r*.62+.3}" text-anchor="middle" font-size=".25" font-weight="600" fill="#fff">${esc(d.t)}</text>`).join('')+C+B};
 box.onclick=e=>{const g=e.target.closest('[data-a]');if(g)pick(g.dataset.a)};return{load:draw,pick:draw,busy(){}}}
document.fonts.load('600 40px Host').finally(()=>{try{api=scene()}catch(e){api=flat()}api.load();tabs();if(q0)check(q0)});
