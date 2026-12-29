// Made-up coin logos: a struck metal rim, a coloured field and one symbol. The same seed always gives the same coin.
const FIELD=[['#ffd84a','#f79a1e'],['#58b7ff','#1d5cf0'],['#ff86b8','#e62f74'],['#5fe3a5','#0d9d66'],['#b99cff','#6737ee'],['#ff9a72','#ee4a26'],['#c9f04f','#6cb512'],['#46536f','#161c2e'],['#5fe5df','#0a8ea6'],['#fff3da','#f5cf8c'],['#ff7070','#b9132f'],['#f4f6fb','#c9d2e6']];
export const METAL={gold:['#ffe9a3','#e9a91f','#a96a08'],silver:['#ffffff','#bcc6da','#75819c'],copper:['#ffd3b0','#d9814a','#8f4519'],dark:['#66708c','#2b3247','#0f1320']};
function rng(seed){let h=2166136261;for(const c of 'c'+seed)h=Math.imul(h^c.charCodeAt(0),16777619);const f=()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296};f();return f}
export const metalOf=seed=>['gold','gold','silver','copper','dark'][Math.floor(rng(seed)()*5)];
export function coinLogo(size,seed){
 const el=document.createElement('canvas');el.width=el.height=size;const g=el.getContext('2d');g.scale(size/200,size/200);g.lineJoin=g.lineCap='round';
 const r=rng(seed),m=METAL[['gold','gold','silver','copper','dark'][Math.floor(r()*5)]],fi=Math.floor(r()*FIELD.length),b=FIELD[fi],light=fi===0||fi===9||fi===11||fi===6;
 const grad=(a,z,y0=0,y1=200)=>{const q=g.createLinearGradient(40,y0,150,y1);q.addColorStop(0,a);q.addColorStop(1,z);return q},disc=(x,y,q,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,q,0,7);g.fill()};
 g.beginPath();g.arc(100,100,100,0,7);g.clip();
 const ring=g.createLinearGradient(20,10,180,190);ring.addColorStop(0,m[0]);ring.addColorStop(.45,m[1]);ring.addColorStop(.62,m[0]);ring.addColorStop(1,m[2]);disc(100,100,100,ring);
 g.strokeStyle=m[2];g.lineWidth=2.6;g.globalAlpha=.55;for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.beginPath();g.moveTo(100+Math.cos(a)*91,100+Math.sin(a)*91);g.lineTo(100+Math.cos(a)*98,100+Math.sin(a)*98);g.stroke()}g.globalAlpha=1;
 disc(100,100,84,m[2]);disc(100,101.5,81,grad(...b,20,185));
 const pt=Math.floor(r()*3);g.save();g.beginPath();g.arc(100,101.5,81,0,7);g.clip();if(pt===0)for(let i=0;i<14;i++){g.save();g.translate(100,100);g.rotate(i*Math.PI/7);g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.moveTo(0,0);g.lineTo(-10,-120);g.lineTo(10,-120);g.fill();g.restore()}if(pt===1)disc(100,100,60,'rgba(255,255,255,.17)');g.restore();
 const ink=light?'#1a1d2b':'#fff',two=light?b[1]:b[0];
 const P=(d,f=ink)=>{g.fillStyle=f;g.fill(new Path2D(d))},S=(d,w,c=ink)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))};
 const D=[
  ()=>P('M112 42L62 108H94L84 160L140 88H106L118 42z'),
  ()=>{P('M100 38C124 56 130 86 124 116H76C70 86 76 56 100 38z');P('M74 92L54 118V134L76 122zM126 92L146 118V134L124 122z');disc(100,82,11,two);P('M88 122H112L100 160z','#ffb02e')},
  ()=>P('M118 44A58 58 0 1 0 156 122A48 48 0 0 1 118 44z'),
  ()=>{P('M102 38C108 64 146 80 142 118A42 42 0 0 1 58 118C58 98 70 90 76 72C84 80 88 84 90 92C100 78 104 58 102 38z');P('M101 98C106 112 120 116 118 132A18 18 0 0 1 82 132C82 118 96 114 101 98z',two)},
  ()=>{P('M70 58H130L156 90L100 156L44 90z');S('M46 90H154M84 90L100 152L116 90L100 60z',5,two)},
  ()=>P('M100 40L118 80L161 84L128 112L138 155L100 132L62 155L72 112L39 84L82 80z'),
  ()=>{P('M50 112H70V150H50zM78 88H98V150H78zM106 100H126V150H106zM134 58H154V150H134z');S('M50 84L84 58L112 74L148 38',7,ink)},
  ()=>{P('M44 100C44 66 70 46 100 46S156 66 156 100z');P('M80 100H120V138A20 20 0 0 1 80 138z',light?'#6b5a48':'#ffe9cf');disc(76,78,10,two);disc(108,68,12,two);disc(134,86,8,two)},
  ()=>{disc(100,100,40,ink);disc(88,90,9,two);disc(114,112,12,two);S('M48 120C30 144 78 138 118 116S170 62 150 72',9)},
  ()=>{P('M100 48L156 150H44z');P('M100 48L156 150H100z','rgba(10,12,30,.28)')},
  ()=>{P('M40 100C62 64 138 64 160 100C138 136 62 136 40 100z');disc(100,100,23,two);disc(100,100,11,light?'#1a1d2b':'#12162a')},
  ()=>{P('M58 60C54 112 92 156 150 138C116 132 92 108 90 58C82 50 66 50 58 60z');P('M62 52L70 40L82 44L86 56z','#6b4a1e')},
  ()=>{disc(100,100,54,ink);disc(100,100,19,two);for(const[x,y,a]of[[70,82,.5],[88,62,2],[122,66,.9],[140,96,1.8],[128,128,.4],[92,140,1.5],[64,116,2.4]])S(`M${x-6*Math.cos(a)} ${y-6*Math.sin(a)}L${x+6*Math.cos(a)} ${y+6*Math.sin(a)}`,6,two)},
  ()=>{P('M88 46H112V156H88z');S('M88 112H66V84M112 98H134V68',17)},
  ()=>{g.save();g.translate(100,100);g.rotate(-.2);g.fillStyle=ink;g.beginPath();g.roundRect(-44,-44,88,88,18);g.fill();for(const[x,y]of[[-22,-22],[22,-22],[0,0],[-22,22],[22,22]])disc(x,y,9,two);g.restore()},
  ()=>S('M40 88C56 70 72 70 88 88S120 106 136 88S156 76 162 82M40 120C56 102 72 102 88 120S120 138 136 120S156 108 162 114',13),
  ()=>{S('M100 150C100 116 100 100 100 66',9);P('M98 104C66 108 50 88 50 62C80 60 98 76 98 104zM102 92C104 62 124 48 150 50C152 78 134 94 102 92z')},
  ()=>{P('M100 40L148 58V100C148 130 126 150 100 162C74 150 52 130 52 100V58z');S('M78 100L95 117L124 82',11,two)}
 ];
 g.save();g.shadowColor='rgba(12,16,50,.32)';g.shadowOffsetY=size/50;g.shadowBlur=size/45;g.translate(100,100);g.scale(.92,.92);g.translate(-100,-100);D[Math.floor(r()*D.length)]();g.restore();
 const gl=g.createLinearGradient(30,0,140,200);gl.addColorStop(0,'rgba(255,255,255,.42)');gl.addColorStop(.36,'rgba(255,255,255,.04)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(10,14,50,.16)');g.fillStyle=gl;g.fillRect(0,0,200,200);
 return el}
