const C=CONFIG,S=C.surat,T=C.teks,F=C.foto,$=s=>document.querySelector(s);
const col=['#ce98f7','#be75f5','#dbb4f9','#d860f8','#ce59f4','#b36ceb'];
const PH=i=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${(i*37+255)%360} 75% 85%)"/><stop offset="1" stop-color="hsl(${(i*37+290)%360} 70% 72%)"/></linearGradient></defs><rect width="100" height="125" fill="url(#g)"/><text x="50" y="74" font-size="40" text-anchor="middle" fill="#fff" fill-opacity=".8">♥</text></svg>`);
const im=(u,i)=>`<img alt="foto ${i+1}" src="${u||PH(i)}" onerror="this.onerror=null;this.src=PH(${i})">`;
const st=(e,x,y,s,r=0,c='')=>`<img class="st ${c}" alt="" data-a="${e}" style="left:${x}%;top:${y}%;width:${s*1.25}em;--r:${r}deg">`;

/* ===== GAMBAR: bunga & serangga digambar sebagai gambar bitmap berlapis ===== */
const TAU=Math.PI*2,mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const PAL=[['#3a1280','#7d46d6','#d9c0ff'],['#5a1f94','#b068e6','#f3d6ff'],['#2e1a7a','#6f63e0','#d2d3ff'],['#7a2090','#d068c8','#ffd9f4'],['#4a2c8a','#9a84e0','#f3ebff'],['#5b14a0','#a43fe0','#ecc2ff']];
const KIND=[[[8,.48,.21],[8,.38,.18],[10,.27,.11],[8,.17,.08]],[[9,.5,.25],[9,.43,.23],[8,.35,.21],[7,.27,.17],[6,.19,.13]],[[18,.49,.075],[16,.42,.07],[14,.33,.065],[12,.24,.06]]];
const pp=(g,L,W)=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-W,-L*.2,-W*1.05,-L*.82,0,-L);g.bezierCurveTo(W*1.05,-L*.82,W,-L*.2,0,0)};
function petal(g,L,W,p){
 pp(g,L,W);const f=g.createLinearGradient(0,0,0,-L);f.addColorStop(0,p[0]);f.addColorStop(.5,p[1]);f.addColorStop(1,p[2]);g.fillStyle=f;
 g.shadowColor='rgba(25,0,55,.5)';g.shadowBlur=L*.12;g.shadowOffsetY=L*.025;g.fill();g.shadowColor='transparent';
 g.save();g.clip();
 const s=g.createLinearGradient(-W,0,W,0);s.addColorStop(0,'rgba(30,0,70,.32)');s.addColorStop(.45,'rgba(255,255,255,.16)');s.addColorStop(1,'rgba(30,0,70,.26)');g.fillStyle=s;g.fillRect(-W*1.1,-L,W*2.2,L);
 g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=L*.008;
 for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(0,-L*.04);g.quadraticCurveTo(i*W*.3,-L*.5,i*W*.15,-L*.93);g.stroke()}
 g.restore();pp(g,L,W);g.strokeStyle='rgba(50,10,100,.3)';g.lineWidth=L*.01;g.stroke()}
function layers(k,p,S){const o=[mk(S),mk(S),mk(S)];
 KIND[k].forEach(([c,L,W],i)=>{const g=o[i<2?0:1].getContext('2d');g.save();g.translate(S/2,S/2);
  for(let j=0;j<c;j++){g.save();g.rotate(j*TAU/c+i*.4);petal(g,L*S,W*S,p);g.restore()}g.restore()});
 const g=o[2].getContext('2d'),r=S*.075;g.translate(S/2,S/2);
 const d=g.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r*1.3);d.addColorStop(0,'#fff3b0');d.addColorStop(.6,'#f1b43c');d.addColorStop(1,'#8a4a10');
 g.shadowColor='rgba(25,0,55,.5)';g.shadowBlur=r*.8;g.fillStyle=d;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.shadowColor='transparent';
 for(let i=0;i<46;i++){const a=rnd(0,TAU),q=Math.sqrt(Math.random())*r*.95;g.fillStyle=i%3?'rgba(110,50,0,.55)':'rgba(255,240,170,.85)';g.beginPath();g.arc(Math.cos(a)*q,Math.sin(a)*q,r*.07,0,TAU);g.fill()}
 return o}
const SP=[[0,0],[1,1],[2,2],[1,3],[0,4],[2,5]].map(([k,p])=>layers(k,PAL[p],256));
const full=(sp,S=256)=>{const c=mk(S),g=c.getContext('2d');sp.forEach(l=>g.drawImage(l,0,0,S,S));return c};
const dark=(sp,a)=>sp.map(l=>{const c=mk(l.width),g=c.getContext('2d');g.drawImage(l,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(20,6,46,${a})`;g.fillRect(0,0,c.width,c.width);return c});
const DEP=[SP.map(s=>dark(s,.5)),SP.map(s=>dark(s,.25)),SP];
const SH=mk(128);{const g=SH.getContext('2d'),r=g.createRadialGradient(64,64,8,64,64,64);r.addColorStop(0,'rgba(15,0,35,.55)');r.addColorStop(1,'rgba(15,0,35,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}
const ART={},mkimg=(n,w,h,fn)=>{const c=mk(w,h);fn(c.getContext('2d'),w,h);ART[n]=c.toDataURL()},ink='#2a0e4a';
SP.forEach((s,i)=>mkimg('f'+i,256,256,g=>g.drawImage(full(s),0,0)));
function wing(g,c1,c2){g.beginPath();g.moveTo(2,-2);g.bezierCurveTo(10,-46,52,-52,48,-14);g.bezierCurveTo(46,0,20,6,2,0);g.moveTo(2,2);g.bezierCurveTo(26,6,44,16,36,34);g.bezierCurveTo(28,48,8,30,2,6);
 const f=g.createLinearGradient(0,-40,40,30);f.addColorStop(0,c1);f.addColorStop(1,c2);g.fillStyle=f;g.fill();g.lineWidth=2.2;g.strokeStyle=ink;g.stroke();
 g.fillStyle='rgba(255,255,255,.75)';[[34,-26,4],[24,-36,3],[26,20,3.4],[18,34,2.4]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()})}
mkimg('bf',200,200,(g,w)=>{g.translate(w/2,w/2);g.scale(w/112,w/112);[1,-1].forEach(m=>{g.save();g.scale(m,1);wing(g,PAL[0][1],PAL[3][1]);g.restore()});
 g.fillStyle=ink;g.beginPath();g.ellipse(0,0,3,16,0,0,TAU);g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.beginPath();g.moveTo(-1,-15);g.quadraticCurveTo(-10,-30,-15,-28);g.moveTo(1,-15);g.quadraticCurveTo(10,-30,15,-28);g.stroke()});
mkimg('ld',120,120,(g,w)=>{g.translate(w/2,w/2);g.fillStyle='#1d1030';g.beginPath();g.arc(0,-38,15,0,TAU);g.fill();
 const r=g.createRadialGradient(-12,-14,4,0,6,50);r.addColorStop(0,'#ff6b7a');r.addColorStop(1,'#a8102e');g.fillStyle=r;g.beginPath();g.ellipse(0,8,38,44,0,0,TAU);g.fill();
 g.strokeStyle='#1d1030';g.lineWidth=3;g.beginPath();g.moveTo(0,-34);g.lineTo(0,52);g.stroke();g.fillStyle='#1d1030';
 [[-18,-4],[18,-4],[-21,22],[21,22],[-9,38],[9,38]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,6,0,TAU);g.fill()})});
mkimg('sr',120,120,(g,w)=>{g.translate(w/2,w/2+4);g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?22:52;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();
 const f=g.createRadialGradient(0,0,4,0,0,54);f.addColorStop(0,'#fff6c9');f.addColorStop(1,'#b78cf5');g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#e9dcff';g.stroke();g.fillStyle=f;g.fill()});
mkimg('nt',120,120,g=>{g.fillStyle=g.strokeStyle='#6a30c0';g.lineWidth=7;g.lineCap='round';
 g.beginPath();g.ellipse(36,86,16,12,-.4,0,TAU);g.fill();g.beginPath();g.ellipse(88,76,16,12,-.4,0,TAU);g.fill();g.beginPath();g.moveTo(50,82);g.lineTo(50,24);g.lineTo(102,12);g.lineTo(102,72);g.stroke()});
mkimg('bq',300,380,g=>{const tips=[[150,70,1],[80,115,4],[220,115,0],[118,185,2],[184,188,3]];
 g.strokeStyle='#5f8a52';g.lineWidth=8;g.lineCap='round';
 tips.forEach(([x,y])=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+150)/2,(y+300)/2+10,150,310);g.stroke()});
 g.fillStyle='#7fae74';[-1,1].forEach(s=>{g.save();g.translate(150,225);g.rotate(s*.8);g.beginPath();g.ellipse(s*34,0,40,11,0,0,TAU);g.fill();g.restore()});
 const f=g.createLinearGradient(40,0,260,0);f.addColorStop(0,'#eadcff');f.addColorStop(.5,'#fff');f.addColorStop(1,'#cdb4f2');
 g.fillStyle=f;g.shadowColor='rgba(25,0,55,.4)';g.shadowBlur=12;g.beginPath();g.moveTo(36,222);g.quadraticCurveTo(150,262,264,222);g.lineTo(166,376);g.lineTo(134,376);g.closePath();g.fill();g.shadowColor='transparent';g.strokeStyle='#b69be2';g.lineWidth=2;g.stroke();
 tips.slice().sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{const d=i===2?125:i===3?110:140;g.drawImage(full(SP[i]),x-d/2,y-d/2,d,d)});
 g.fillStyle='#7b3fc4';[-1,1].forEach(s=>{g.beginPath();g.ellipse(150+s*24,292,24,13,s*.5,0,TAU);g.fill()});g.fillStyle='#5a2aa8';g.beginPath();g.arc(150,292,10,0,TAU);g.fill()});

/* halaman */
const K=F.kamera.slice(0,3),N=K.length;
const pages=[
['cover',`<div class="label tape"><small>${C.judul}</small><h1>${C.untuk}</h1><em>dari ${C.dari}</em></div>${st('bq',24,40,8)}${st('f4',5,40,3.2,-8)}${st('f1',78,44,2.8,10)}${st('bf',72,29,2.6,12,'bf')}${st('ld',70,66,1.5,20)}${st('bf',9,64,1.9,-15,'bf')}<b class="puz">YOU</b><small class="hint">geser atau ketuk pinggir halaman</small>`],
['paper',`<div class="env"><small>untuk ${C.untuk}</small><button class="seal" aria-label="Buka surat">♥</button></div><small class="tip" style="top:58%">ketuk segelnya ♡</small>${st('bf',72,10,2.4,10,'bf')}${st('f0',80,70,2.4,-10)}${st('ld',8,82,1.4)}${st('f3',68,84,1.8)}<article class="letter"><time>${C.tanggal}</time><h2>${S.judul}</h2><p>${S.isi}</p><b>${S.penutup}</b><span class="sig">${C.dari}</span></article><i class="gm"></i>`],
['paper',`<div class="scrap">${T.koleksi}</div><span class="arr">↷</span>`+F.koleksi.slice(0,6).map((u,i)=>{const L=i<3;return `<div class="ph ${L?'strip':''}" style="left:${L?10:54}%;top:${L?[16,41,66][i]:[22,46,68][i-3]}%;--r:${[-3,2,-2,3,-4,2][i]}deg;--d:${i*.12}s">${im(u,i)}</div>`}).join('')+`${st('f0',1,50,2.4,-10)}${st('bf',80,8,2.4,10,'bf')}${st('f3',44,88,1.8)}<small class="tip" style="bottom:2%">ketuk fotonya ♡</small><i class="gm bl"></i>`],
['paper',`<h2 class="ttl">${T.kamera}</h2><p class="subt">${T.sub}</p><svg class="rope" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 4Q50 16 100 4" fill="none" stroke="#9b58aa" stroke-width=".7"/></svg><div class="cam" role="button" aria-label="Ambil foto"><i class="lens"></i></div><b class="flash"></b><p class="left">ketuk kameranya</p>${st('f4',84,3,2.4,8)}${st('sr',6,76,2,-8)}${st('ld',82,78,1.5,15)}`],
['kraft',`<h2 class="ttl">${C.lagu.judul}</h2><div class="vinyl"><b></b></div><div class="sleeve"><button class="play" aria-label="Putar lagu"></button><span class="lt">♪ ${C.lagu.judul}</span></div><p class="mus">${C.lagu.teks}</p><small class="tip" style="top:88%">♪ ketuk piringnya</small>${st('nt',76,16,2.6,8)}${st('f5',6,68,2.4)}${st('ld',4,84,1.4)}${st('bf',6,10,2.6,-10,'bf')}<i class="gm bl"></i>`],
['crumple',`<h2 class="ttl">${T.mabar}</h2><div class="big-pol tape">${im(F.mabar,9)}<span>${T.sub}</span></div><small class="tip" style="bottom:2%;color:#472b5c">ketuk fotonya ♡</small>${st('bf',5,7,2.6,-8,'bf')}${st('f4',84,4,2.6,6)}${st('f2',80,86,2.2)}<i class="gm bl"></i>`],
['grey',`<h2 class="ttl" style="top:9%">${T.daftarJudul}</h2><div class="notes">${C.daftar.map((t,i)=>`<p class="note" style="--r:${[-2,1.5,-1,2][i%4]}deg;--d:${.15+i*.15}s">${t}</p>`).join('')}</div>${st('bf',74,6,2.4,10,'bf')}${st('f4',4,84,2.6)}${st('f3',80,80,2.2)}${st('ld',7,5,1.4)}`],
['linen',`<small class="top">${T.penutupKecil}</small><div class="label2 tape">${T.terimaKasih}</div><div class="hrt"><svg viewBox="0 0 100 92"><path d="M50 88C20 64 4 47 4 29 4 15 15 5 28 5c9 0 17 5 22 12C55 10 63 5 72 5c13 0 24 10 24 24 0 18-16 35-46 59z" fill="#f3e5f7" stroke="#fff" stroke-width="3.2" stroke-dasharray=".1 5.4" stroke-linecap="round"/></svg><span>${C.untuk} &amp; ${C.dari}</span></div><div class="love tape">${T.cinta}</div><p class="sg">— ${C.dari}</p><b class="puz me">ME</b>${st('bf',6,32,2.2,-12,'bf')}${st('f4',82,6,2.6,8)}${st('bf',80,62,2,10,'bf')}`]
];
const book=$('#book');
pages.forEach(([c,h])=>{const d=document.createElement('section');d.className='pg '+c;d.innerHTML=h;book.append(d)});
book.insertAdjacentHTML('beforeend','<i class="rib"></i><b class="edge l"></b><b class="edge r"></b>');
book.querySelectorAll('img[data-a]').forEach(i=>i.src=ART[i.dataset.a]);
const pg=[...book.querySelectorAll('.pg')];
$('#dots').innerHTML='<b class="blob"></b>'+pg.map(()=>'<i></i>').join('');
$('#who').textContent=C.untuk;

/* navigasi */
let cur=0,pos=0,tgt=0,vel=0,drag=false,lean=0;
function go(n){n=Math.max(0,Math.min(pg.length-1,Math.round(n)));tgt=cur=n;
 pg.forEach((p,i)=>{p.classList.toggle('cur',i===n);p.querySelectorAll('.big').forEach(b=>b.classList.remove('big'))});
 $('#prev').disabled=!n;$('#next').disabled=n===pg.length-1;
 if(n!==4&&fav&&!fav.paused){fav.pause();playBg()}}
$('#next').onclick=()=>go(cur+1);$('#prev').onclick=()=>go(cur-1);
book.querySelector('.edge.l').onclick=()=>go(cur-1);book.querySelector('.edge.r').onclick=()=>go(cur+1);
pg[0].onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});

/* interaksi */
function hearts(x,y){for(let i=0;i<6;i++){const h=document.createElement('i');h.className='hb';h.textContent=['♥\uFE0E','♡','✿'][i%3];h.style.cssText=`left:${x}px;top:${y}px;--x:${(Math.random()-.5)*120}px`;document.body.append(h);setTimeout(()=>h.remove(),1300)}}
book.addEventListener('click',e=>{
 const p=e.target.closest('.ph'),m=e.target.closest('.big-pol');
 if(p){const on=!p.classList.contains('big');pg[cur].querySelectorAll('.big').forEach(b=>b.classList.remove('big'));
  if(on){const a=pg[cur].getBoundingClientRect(),r=p.getBoundingClientRect();p.style.setProperty('--tx',(a.left+a.width/2-r.left-r.width/2)+'px');p.style.setProperty('--ty',(a.top+a.height/2-r.top-r.height/2)+'px');p.classList.add('big');hearts(e.clientX,e.clientY)}}
 if(m){m.classList.remove('wig');void m.offsetWidth;m.classList.add('wig');hearts(e.clientX,e.clientY)}
});
pg[1].querySelector('.seal').onclick=()=>pg[1].classList.add('open');

pg[3].querySelector('.cam').onclick=function(){
 const g=pg[3],n=g._n||0;if(n>=N)return;g._n=n+1;
 const f=g.querySelector('.flash'),c=g.querySelector('.cam');
 f.classList.remove('on');void f.offsetWidth;f.classList.add('on');c.classList.remove('shot');void c.offsetWidth;c.classList.add('shot');
 const x=100*(n+1)/(N+1),t=x/100,y=19+(((1-t)**2)*4+2*(1-t)*t*16+t*t*4)/20*6-.6;
 const p=document.createElement('div');p.className='pol';p.style.cssText='left:50%;top:60%;transform:translate(-50%,0)';p.innerHTML=im(K[n],6+n);g.append(p);
 setTimeout(()=>{p.style.top='38%'},350);
 setTimeout(()=>{p.style.left=x+'%';p.style.top=y+'%';p.style.transform=`translate(-50%,0) rotate(${[-4,3,-2][n]}deg)`;p.classList.add('hung')},1700);
 g.querySelector('.left').textContent=n+1<N?`masih ada ${N-n-1} foto lagi`:'semua fotonya sudah tergantung ♡'};

/* lagu dari link: LATAR (musik belakang) + FAVORIT (piringan hitam) */
const mkAu=(u,loop)=>u?Object.assign(new Audio(u),{loop,preload:'auto'}):null;
const bg=mkAu(C.lagu.latar,true),fav=mkAu(C.lagu.favorit,false);
let bgOn=true;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600)};
const favPlay=()=>!!(fav&&!fav.paused);
function sync(){document.body.classList.toggle('playing',favPlay());$('#snd').classList.toggle('on',!!(bg&&bgOn))}
function playBg(){if(bg&&bgOn&&!favPlay())bg.play().catch(()=>{})}
function tBg(){if(!bg)return toast('Isi link lagu latar di config.js dulu ya ♡');bgOn=!bgOn;bgOn?playBg():bg.pause();sync()}
function tFav(){if(!fav)return toast('Isi link lagu favorit di config.js dulu ya ♡');
 if(favPlay()){fav.pause();playBg()}else{if(bg)bg.pause();fav.play().catch(()=>{fav.pause();toast('Lagu belum bisa diputar. Cek link-nya ya.');playBg()})}}
[[bg,'latar'],[fav,'favorit']].forEach(([a,n])=>{if(a){a.onplay=a.onpause=sync;a.onerror=()=>toast('Link lagu '+n+' tidak bisa dimuat.')}});
if(fav)fav.onended=()=>{playBg();sync()};
$('#snd').onclick=tBg;
book.querySelectorAll('.sleeve,.vinyl').forEach(el=>el.onclick=tFav);
sync();

/* kelopak jatuh */
for(let i=0;i<16;i++){const p=document.createElement('i'),c=PAL[i%6];p.className='pt';p.style.cssText=`left:${rnd(0,100)}%;--x:${rnd(-20,20)}vw;--s:${rnd(.8,1.5)};animation-duration:${rnd(9,18)}s;animation-delay:-${rnd(0,14)}s;background:linear-gradient(135deg,${c[2]},${c[1]})`;$('#app').prepend(p)}
go(0);

/* ===== cahaya: kilau bintang, bola cahaya, debu bercahaya ===== */
const GLOW=mk(128),STAR=mk(96);
{const g=GLOW.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,245,255,.95)');r.addColorStop(.25,'rgba(215,170,255,.55)');r.addColorStop(1,'rgba(160,90,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}
{const g=STAR.getContext('2d');g.translate(48,48);const r=g.createRadialGradient(0,0,0,0,0,48);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.2,'rgba(230,200,255,.55)');r.addColorStop(1,'rgba(180,120,255,0)');g.fillStyle=r;g.fillRect(-48,-48,96,96);
 g.fillStyle='rgba(255,255,255,.9)';[0,Math.PI/2].forEach(a=>{g.save();g.rotate(a);g.beginPath();g.moveTo(-46,0);g.quadraticCurveTo(0,-3,46,0);g.quadraticCurveTo(0,3,-46,0);g.fill();g.restore()})}
for(let i=0;i<7;i++){const o=document.createElement('i'),z=rnd(120,260);o.className='orb';o.style.cssText=`left:${rnd(-5,90)}%;top:${rnd(-5,90)}%;width:${z}px;height:${z}px;--d:${rnd(10,18)}s;--dx:${rnd(-60,60)}px;--dy:${rnd(-70,40)}px;animation-delay:-${rnd(0,10)}s`;$('#app').prepend(o)}
const FX=$('#fx'),fg=FX.getContext('2d'),MO=[...Array(42)].map(()=>({x:Math.random(),y:Math.random(),v:rnd(.01,.035),s:rnd(10,28),p:rnd(0,TAU),w:rnd(.6,2)}));
let FW=0,FH=0;
function fxResize(){const d=Math.min(devicePixelRatio||1,2);FW=innerWidth;FH=innerHeight;FX.width=FW*d;FX.height=FH*d;fg.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fxResize);fxResize();
function fxDraw(t,dt){fg.clearRect(0,0,FW,FH);fg.globalCompositeOperation='lighter';
 for(const m of MO){m.y-=m.v*dt;if(m.y<-.05){m.y=1.05;m.x=Math.random()}
  const z=m.s*(.7+.3*Math.sin(t*m.w*1.7+m.p));fg.globalAlpha=(.25+.75*Math.abs(Math.sin(t*m.w+m.p)))*.8;
  fg.drawImage(STAR,m.x*FW+Math.sin(t*.5+m.p)*14-z/2,m.y*FH-z/2,z,z)}
 fg.globalAlpha=1;fg.globalCompositeOperation='source-over'}
const SK=[...Array(46)].map(()=>({x:Math.random(),v:rnd(.07,.18),o:Math.random(),w:rnd(1,3),s:rnd(.03,.08)}));
function glowFx(t){const M=Math.min(GW,GH),a=clamp((t-3.2)/1.2),k=clamp((t-4.6)/.8),hy=GH-GH*.6*E.out(clamp((t-3)/2.4));
 gx.save();gx.globalCompositeOperation='lighter';
 gx.globalAlpha=.55*k;gx.drawImage(GLOW,GW/2-M*.7,hy-M*.7,M*1.4,M*1.4);
 for(const q of SK){const u=(t*q.v+q.o)%1,z=q.s*M;gx.globalAlpha=a*Math.sin(u*Math.PI)*(.35+.65*Math.abs(Math.sin(t*q.w*2+q.o*20)));
  gx.drawImage(STAR,q.x*GW+Math.sin(t*q.w+q.o*9)*22-z/2,GH*(1.05-u*1.1)-z/2,z,z)}
 gx.restore()}

/* ===== buku interaktif: seret / tahan halaman seperti buku asli (fisika pegas) ===== */
const APP=$('#app'),blob=$('#dots .blob'),Q={x:0,y:0,rx:0,ry:0},sm=t=>{t=clamp(t);return t*t*(3-2*t)};
let lt=0,rk='';
function render(){const k=pos.toFixed(4)+'|'+lean.toFixed(3)+'|'+vel.toFixed(2);if(k===rk)return;rk=k;
 pg.forEach((p,i)=>{const d=i-pos;let v=1,tr='none',o=1,sh=0,hl=0;
  if(d>1)v=0;
  else if(d>0){const r=1-d;tr=`translate3d(${(1-r)*3.2}%,0,0) scale(${.985+.015*r})`;sh=(1-r)*.6}
  else if(d>-1){const f=-d,u=Math.sin(f*Math.PI);
   tr=`translate3d(${-f*3}%,0,${u*80}px) rotateY(${-f*104}deg) rotateZ(${-u*lean*3}deg) skewY(${u*lean*5}deg)`;
   o=1-sm((f-.55)/.45);sh=f*.9;hl=u}
  else v=0;
  p.style.visibility=v?'visible':'hidden';
  if(v){p.style.transform=tr;p.style.opacity=o;p.style.zIndex=50-i;p.style.setProperty('--sh',sh.toFixed(3));p.style.setProperty('--hl',hl.toFixed(3))}});
 const sq=Math.min(18,Math.abs(vel)*8),bw=18+sq;blob.style.width=bw+'px';blob.style.transform=`translateX(${6+clamp(pos,0,pg.length-1)*18-bw/2}px)`}
let dr=null,jd=false;
APP.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button>0||e.target.closest('.bar'))return;dr={x:e.clientX,y:e.clientY,b:pos,r:Math.round(pos),g:0,s:[[e.timeStamp,pos]]}});
addEventListener('pointermove',e=>{if(!dr||!e.isPrimary)return;
 const dx=e.clientX-dr.x,dy=e.clientY-dr.y;
 if(!dr.g){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;dr.g=1;drag=true;book.style.cursor='grabbing'}
 const R=book.getBoundingClientRect(),np=clamp(dr.b-dx/(R.width*.85),-.12,pg.length-1+.12);
 dr.s.push([e.timeStamp,np]);while(dr.s.length>2&&e.timeStamp-dr.s[0][0]>90)dr.s.shift();
 const a=dr.s[0],dtm=(e.timeStamp-a[0])/1000;if(dtm>.005)vel=(np-a[1])/dtm;
 pos=np;lean=clamp((e.clientY-R.top)/R.height-.5,-.5,.5)});
function rel(){if(!dr)return;const d=dr;dr=null;book.style.cursor='';
 if(!d.g)return;drag=false;jd=true;setTimeout(()=>jd=false,80);
 const pr=pos-d.r;let n=d.r;
 if(pr>.28||(pr>.04&&vel>1.1))n=d.r+1;else if(pr<-.28||(pr<-.04&&vel<-1.1))n=d.r-1;
 go(n)}
addEventListener('pointerup',rel);addEventListener('pointercancel',rel);addEventListener('blur',rel);
book.addEventListener('click',e=>{if(jd){e.stopPropagation();e.preventDefault()}},true);
addEventListener('pointermove',e=>{Q.x=(e.clientX/innerWidth-.5)*2;Q.y=(e.clientY/innerHeight-.5)*2});
(function tick(now){const dt=Math.min(.033,(now-lt)/1000||.016);lt=now;
 if(!drag){for(let i=0;i<2;i++){vel+=((tgt-pos)*120-vel*19)*dt/2;pos+=vel*dt/2}
  if(Math.abs(tgt-pos)<4e-4&&Math.abs(vel)<.01){pos=tgt;vel=0}lean*=.93}
 render();
 const w=book.offsetWidth;Q.rx+=(Q.x-Q.rx)*.06;Q.ry+=(Q.y-Q.ry)*.06;
 book.style.transform=`translate3d(${-.03*w*clamp(pos,0,1)}px,${Math.sin(now/900)*4}px,0) rotateX(${-Q.ry*7}deg) rotateY(${Q.rx*10}deg)`;
 if(APP.classList.contains('show'))fxDraw(now/1000,dt);
 requestAnimationFrame(tick)})(0);

/* karangan bunga di halaman pembuka */
(function(){const g=$('#wreath').getContext('2d'),S=640,R=S*.36;
 for(let i=0;i<14;i++){const a=(i+.5)/14*TAU;g.save();g.translate(S/2+Math.sin(a)*R,S/2-Math.cos(a)*R);g.rotate(a);g.fillStyle='#8fb59a';g.beginPath();g.ellipse(0,0,S*.02,S*.07,0,0,TAU);g.fill();g.restore()}
 for(let i=0;i<14;i++){const a=i/14*TAU,d=S*(i%2?.2:.28);g.drawImage(full(SP[i%6]),S/2+Math.sin(a)*R-d/2,S/2-Math.cos(a)*R-d/2,d,d)}})();

/* ===== transisi: bunga mekar 3D memenuhi layar (canvas, 60fps) ===== */
const G=$('#garden'),gx=G.getContext('2d'),E={out:t=>1-(1-t)**3,back:t=>1+2.9*(t-1)**3+1.9*(t-1)**2,io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2};
let GW,GH,FL=[];
function plant(){const dpr=Math.min(devicePixelRatio||1,2);GW=innerWidth;GH=innerHeight;G.width=GW*dpr;G.height=GH*dpr;gx.setTransform(dpr,0,0,dpr,0,0);
 const M=Math.min(GW,GH);FL=[];
 [[0,.34,.46,0],[1,.5,.66,.35],[2,.78,1.05,.75]].forEach(([z,a,b,dl])=>{const sp=M*(a+b)/2*.75,cols=Math.ceil(GW/sp)+1,rows=Math.ceil(GH/(sp*.85))+1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=((c+(r&1?.5:0)+rnd(-.25,.25)-.25)*sp)/GW,y=((r+rnd(-.2,.2)-.25)*sp*.85)/GH;
   FL.push({x,y,z,s:rnd(a,b)*M,sp:Math.random()*6|0,rot:rnd(0,TAU),spin:rnd(-.25,.25),d:dl+rnd(0,.55)+y*.3,keep:Math.abs(x-.5)*2>.8&&z<2})}})}
function hero(t){const u=clamp((t-3)/2.4),M=Math.min(GW,GH),gr=E.out(u),pt=q=>[GW/2+Math.sin(q*2.6)*GW*.035,GH-q*GH*.6];
 gx.fillStyle='#2b1552';[[.1,-.9],[.9,.9],[.3,-.4],[.7,.4]].forEach(([x,a])=>{gx.save();gx.translate(x*GW,GH*1.02);gx.rotate(a);gx.beginPath();gx.ellipse(0,-M*.12,M*.07,M*.2*clamp(u*2),0,0,TAU);gx.fill();gx.restore()});
 gx.strokeStyle='#6d9b6a';gx.lineCap='round';gx.lineWidth=M*.014;gx.beginPath();
 for(let q=0;q<=gr;q+=.02){const[x,y]=pt(q);q?gx.lineTo(x,y):gx.moveTo(x,y)}gx.stroke();
 [[.3,-1],[.5,1]].forEach(([q,s])=>{const e=clamp((gr-q)/.25);if(e<=0)return;const[x,y]=pt(q);gx.save();gx.translate(x,y);gx.rotate(-s*.6);gx.scale(e,e);gx.fillStyle='#86b57f';gx.beginPath();gx.ellipse(s*M*.08,0,M*.09,M*.03,0,0,TAU);gx.fill();gx.restore()});
 const e=clamp((u-.62)/.38);
 if(e>0){const[x,y]=pt(gr),S=M*.62;gx.save();gx.translate(x,y);gx.rotate(t*.15);SP[1].forEach((l,i)=>{const q=i>1?E.out(clamp((e-.4)/.6)):E.back(clamp((e-i*.25)/(1-i*.25))),d=S*(i>1?q:.15+.85*q);if(d>2)gx.drawImage(l,-d/2,-d/2,d,d)});gx.restore()}}
function draw(t){gx.clearRect(0,0,GW,GH);
 const sB=E.io(clamp((t-3)/1.7)),sC=E.io(clamp((t-5.2)/1.5)),r=sB*(1-sC),push=E.out(clamp(t/7))*.45;
 if(t>2.8){hero(t);glowFx(t)}
 for(let z=0;z<3;z++)for(const f of FL){if(f.z!==z)continue;
  const p=clamp((t-f.d)/1.3),k=1-(f.keep?0:r);if(p<=0||k<.03)continue;
  const e=[E.back(p),E.back(clamp((p-.2)/.8)),E.out(clamp((p-.45)/.55))],m=1+push*(z+.4),
   ox=f.keep?0:(f.x-.5)*r*.5*GW,oy=f.keep?0:(f.y-.5)*r*.5*GH,S=f.s*k;
  gx.save();gx.globalAlpha=clamp(p*5);gx.translate((.5+(f.x-.5)*m)*GW+ox,(.5+(f.y-.5)*m)*GH+oy);
  gx.scale(1-.2*Math.abs(f.x-.5)*2,1-.12*Math.abs(f.y-.5)*2);
  if(z)gx.drawImage(SH,-S*.62,-S*.5,S*1.24,S*1.24);
  gx.rotate(f.rot+f.spin*t);
  DEP[z][f.sp].forEach((l,i)=>{const q=e[i>1?2:i],d=S*(i>1?q:.15+.85*q);if(d>2){gx.save();gx.rotate((1-clamp(q))*(i?-.7:.7));gx.drawImage(l,-d/2,-d/2,d,d);gx.restore()}});
  if(z){gx.globalCompositeOperation='lighter';gx.globalAlpha=.32*clamp(e[2]);gx.drawImage(GLOW,-S*.3,-S*.3,S*.6,S*.6)}
  gx.restore()}}
$('#go').onclick=()=>{$('#go').disabled=true;playBg();plant();G.style.display='block';const t0=performance.now();let ph=0;
 (function loop(now){const t=(now-t0)/1000;draw(t);G.style.opacity=clamp(1-(t-6.5)/1);
  if(t>2.85&&ph<1){ph=1;G.classList.add('dark');$('#intro').remove()}
  if(t>6.2&&ph<2){ph=2;$('#app').classList.add('show')}
  t<7.6?requestAnimationFrame(loop):G.remove()})(t0)};
