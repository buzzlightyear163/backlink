import{coinLogo}from'./coin.js';
// Made-up profile pictures, drawn in code. The same seed always gives the same face.
const BG=[['#ffd34d','#ff9d2e'],['#8fd6ff','#3f8cff'],['#ff9ecb','#ff5a8a'],['#a5f0c5','#29c08a'],['#c9b6ff','#7d5cff'],['#ffb199','#ff6a4d'],['#d8f36a','#8fce1f'],['#aeb8cc','#5d6a86'],['#6fe6e0','#12a5b5'],['#ffe9c7','#f3b96b'],['#3b4468','#141a33'],['#ff7a7a','#c4213f']];
const SKIN=['#ffd9b8','#f0b78a','#c98555','#8f5a38','#5f3a26'],HAIR=['#1d1a22','#4a2c1a','#8a4b1f','#e8c25a','#e4e6ee','#ff5fa2','#4b7bff','#27b38a'],TOP=['#14161f','#f5f6fb','#e23d4e','#2d57ff','#ffb81f','#1f9d6b','#7a4bff','#ff7b3d'];
const KINDS=['human','human','human','human','cat','bear','robot','alien','skull','ghost','dog','rabbit','panda'];
export function avatar(size,seed){
 let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);
 const rnd=()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296},pick=a=>a[Math.floor(rnd()*a.length)];rnd();
 const el=document.createElement('canvas');el.width=el.height=size;const g=el.getContext('2d');g.scale(size/200,size/200);g.lineCap=g.lineJoin='round';
 const el2=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},box=(x,y,w,q,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,q,r);g.fill()},poly=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach((a,i)=>g[i?'lineTo':'moveTo'](...a));g.closePath();g.fill()},line=(p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);p.length===4?g.lineTo(p[2],p[3]):g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
 g.beginPath();g.arc(100,100,100,0,7);g.clip();
 const b=pick(BG),gr=g.createLinearGradient(0,0,60,200);gr.addColorStop(0,b[0]);gr.addColorStop(1,b[1]);g.fillStyle=gr;g.fillRect(0,0,200,200);
 const pat=Math.floor(rnd()*4);if(pat===0)for(let i=0;i<12;i++){g.save();g.translate(100,104);g.rotate(i*Math.PI/6);poly([[0,0],[-14,-170],[14,-170]],'rgba(255,255,255,.17)');g.restore()}
 if(pat===1)el2(100,96,80,80,'rgba(255,255,255,.22)');
 if(pat===2){let y=150;for(let x=14;x<200;x+=22){const n=y-14+rnd()*30-13;box(x,Math.min(y,n),11,Math.abs(y-n)+9,3,'rgba(255,255,255,.34)');y=n-4}}
 const kind=pick(KINDS),top=pick(TOP),dk='rgba(10,12,28,.16)',ink='#14151f';
 // shoulders
 const body=()=>{g.fillStyle=top;g.beginPath();g.moveTo(18,210);g.quadraticCurveTo(24,154,76,148);g.lineTo(124,148);g.quadraticCurveTo(176,154,182,210);g.fill();const z=rnd();if(z<.4){g.strokeStyle=dk;g.lineWidth=11;g.beginPath();g.arc(100,140,34,.35,2.8);g.stroke();line([88,172,87,194],4,top==='#f5f6fb'?'#c4c9d8':'#fff');line([112,172,113,194],4,top==='#f5f6fb'?'#c4c9d8':'#fff')}else if(z<.65){poly([[78,148],[100,186],[122,148]],'#fff');poly([[95,162],[105,162],[109,200],[100,210],[91,200]],pick(['#e23d4e','#2d57ff','#14161f']))}};
 let eyeY=96,eyeD=22,sk;
 const eyes=(c=ink,r=7)=>{for(const s of[-1,1]){el2(100+s*eyeD,eyeY,r,r*1.15,c);el2(100+s*eyeD+2.4,eyeY-3,r*.34,r*.34,c==='#fff'?ink:'#fff')}};
 const mouth=()=>{const m=rnd();if(m<.4)line([87,124,100,136,113,124],5,ink);else if(m<.65)line([90,127,111,125],5,ink);else if(m<.85){g.fillStyle=ink;g.beginPath();g.arc(100,122,14,0,Math.PI);g.fill();el2(100,132,7,4,'#ff6b7d')}else line([88,130,100,121,112,130],5,ink)};
 if(kind==='ghost'){const c=pick(['#fff','#e9e4ff','#dcfaff']);g.fillStyle=c;g.beginPath();g.moveTo(44,200);g.lineTo(44,100);g.arc(100,100,56,Math.PI,0);g.lineTo(156,200);g.fill();el2(142,150,14,50,'rgba(40,50,120,.08)');eyes(ink,9);el2(100,122,7,9,ink);el2(66,114,8,5,'rgba(255,90,130,.4)');el2(134,114,8,5,'rgba(255,90,130,.4)')}
 else{body();
 if(kind==='human'){sk=pick(SKIN);const hr=pick(HAIR),st=Math.floor(rnd()*5);if(st===1){g.fillStyle=hr;g.beginPath();g.roundRect(48,54,104,112,46);g.fill()}if(st===3)el2(100,72,66,58,hr);
  box(85,126,30,34,12,sk);el2(100,146,16,8,dk);el2(54,102,9,13,sk);el2(146,102,9,13,sk);g.fillStyle=sk;g.beginPath();g.roundRect(55,52,90,92,44);g.fill();
  if(st===0){g.fillStyle=hr;g.beginPath();g.moveTo(52,92);g.quadraticCurveTo(44,36,102,34);g.quadraticCurveTo(160,36,148,92);g.quadraticCurveTo(140,68,118,66);g.quadraticCurveTo(78,72,62,68);g.fill()}
  if(st===1){g.fillStyle=hr;g.beginPath();g.moveTo(50,96);g.quadraticCurveTo(44,38,100,38);g.quadraticCurveTo(156,38,150,96);g.quadraticCurveTo(138,62,100,60);g.quadraticCurveTo(66,64,50,96);g.fill()}
  if(st===2)poly([[52,82],[48,48],[66,56],[72,30],[90,48],[106,24],[118,47],[138,34],[137,56],[153,52],[148,84],[134,68],[66,68]],hr);
  if(st===3){g.fillStyle=hr;g.beginPath();g.arc(100,82,48,Math.PI*1.04,Math.PI*1.96);g.fill()}
  eyes();line([72,81,87,80],4.5,st===4?ink:hr);line([113,80,128,81],4.5,st===4?ink:hr);line([100,102,103,111],4,'rgba(60,20,10,.28)');if(rnd()<.24){g.fillStyle=st===4?'#4a2c1a':hr;g.beginPath();g.moveTo(56,108);g.quadraticCurveTo(100,122,144,108);g.quadraticCurveTo(144,150,100,152);g.quadraticCurveTo(56,150,56,108);g.fill();line([88,129,100,136,112,129],5,'#fff')}else mouth()}
 else if(kind==='cat'||kind==='dog'||kind==='bear'||kind==='panda'||kind==='rabbit'){const c=kind==='panda'?'#fff':pick(kind==='cat'?['#ff9f43','#3a3d4d','#f4f1ea','#9aa3b8']:kind==='rabbit'?['#fff','#ffd6e4','#cbb6a0']:['#a86b3c','#d9a066','#6e4a33','#f2dfc0']),in_='rgba(255,150,170,.75)';
  if(kind==='cat'){poly([[48,88],[48,30],[90,58]],c);poly([[152,88],[152,30],[110,58]],c);poly([[56,70],[56,45],[76,58]],in_);poly([[144,70],[144,45],[124,58]],in_)}
  if(kind==='bear'||kind==='panda')for(const s of[-1,1]){el2(100+s*42,56,20,20,kind==='panda'?ink:c);if(kind==='bear')el2(100+s*42,56,10,10,dk)}
  if(kind==='rabbit')for(const s of[-1,1]){el2(100+s*22,34,14,40,c,s*.14);el2(100+s*22,36,6,28,in_,s*.14)}
  el2(100,100,55,51,c);if(kind==='dog'){el2(48,96,15,36,'rgba(40,20,10,.55)',.2);el2(152,96,15,36,'rgba(40,20,10,.55)',-.2)}
  if(kind==='panda'){el2(77,96,15,18,ink,.35);el2(123,96,15,18,ink,-.35);eyes('#fff',6)}else eyes(c==='#3a3d4d'?'#ffd34d':ink,8);
  el2(100,122,24,18,c==='#fff'||c==='#f4f1ea'?'#eceaf2':'rgba(255,255,255,.6)');el2(100,114,8,5.5,kind==='cat'||kind==='rabbit'?'#ff7f9c':ink);line([100,119,95,129,87,126],3.5,ink);line([100,119,105,129,113,126],3.5,ink);if(kind==='cat')for(const s of[-1,1]){line([100+s*36,116,100+s*62,111],2.5,dk);line([100+s*36,123,100+s*62,126],2.5,dk)}}
 else if(kind==='robot'){const c=pick(['#dfe5f2','#8ea2ff','#ffcf4a','#6fd9c4']);line([100,52,100,30],6,'#5d6a86');el2(100,27,9,9,'#ff4d5e');box(38,84,18,34,7,'#5d6a86');box(144,84,18,34,7,'#5d6a86');box(48,50,104,96,24,c);box(48,122,104,24,20,dk);box(60,70,80,42,18,'#12162a');const z=pick(['#5dffc0','#59c8ff','#ff7bd0']);el2(82,91,9,10,z);el2(118,91,9,10,z);for(let i=0;i<4;i++)box(76+i*13,125,8,10,2,'#12162a')}
 else if(kind==='alien'){const c=pick(['#8be36b','#6fd0ff','#c59bff']);line([78,60,64,34],5,c);line([122,60,136,34],5,c);el2(64,32,8,8,c);el2(136,32,8,8,c);g.fillStyle=c;g.beginPath();g.moveTo(100,154);g.bezierCurveTo(60,146,34,96,52,66);g.bezierCurveTo(68,44,132,44,148,66);g.bezierCurveTo(166,96,140,146,100,154);g.fill();el2(76,98,16,23,ink,-.45);el2(124,98,16,23,ink,.45);el2(80,89,5,7,'#fff',-.4);el2(119,89,5,7,'#fff',-.4);line([91,134,100,139,109,134],4,ink)}
 else if(kind==='skull'){const c='#f4f1ea';el2(100,92,53,50,c);box(74,122,52,32,10,c);el2(78,98,16,17,ink);el2(122,98,16,17,ink);const z=pick(['#ff4d5e','#5dffc0','#ffd34d']);el2(78,98,5,5,z);el2(122,98,5,5,z);poly([[100,112],[93,125],[107,125]],ink);for(const x of[88,100,112])line([x,137,x,152],3.5,ink)}}
 // extras
 const e=rnd();if(e<.2&&kind!=='robot'){box(62,84,34,24,8,ink);box(104,84,34,24,8,ink);box(92,88,16,6,2,ink);line([50,90,64,90],5,ink);line([136,90,150,90],5,ink);line([69,90,77,90],4,'rgba(255,255,255,.75)');line([111,90,119,90],4,'rgba(255,255,255,.75)')}
 else if(e<.38&&kind!=='rabbit'&&kind!=='alien'){const c=pick(TOP);g.fillStyle=c;g.beginPath();g.moveTo(49,72);g.quadraticCurveTo(50,28,100,28);g.quadraticCurveTo(150,28,151,72);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(46,64,124,14,7);g.fill();g.fillStyle='rgba(10,12,28,.22)';g.beginPath();g.roundRect(46,71,124,8,4);g.fill();el2(100,49,9,9,c==='#f5f6fb'?'#2d57ff':'#fff')}
 else if(e<.5){g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.arc(100,92,58,Math.PI*1.02,Math.PI*1.98);g.stroke();const c=pick(['#ff4d5e','#2d57ff','#ffb81f']);box(32,82,20,38,9,c);box(148,82,20,38,9,c)}
 else if(e<.58&&kind!=='rabbit')poly([[62,56],[56,20],[80,38],[100,12],[120,38],[144,20],[138,56]],'#ffc62e');
 const gl=g.createLinearGradient(40,0,120,200);gl.addColorStop(0,'rgba(255,255,255,.3)');gl.addColorStop(.42,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(10,14,50,.14)');g.fillStyle=gl;g.fillRect(0,0,200,200);
 return el}
const memo=new Map();
export const pfpUrl=(seed,size=128)=>{const k=seed+size;if(!memo.has(k)){if(memo.size>300)memo.clear();memo.set(k,(/^(id:|project)/.test(seed)?avatar:coinLogo)(size,seed).toDataURL())}return memo.get(k)};
