(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SITE=$('#site'),HERO=$('#hero');
const reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const reflow=e=>void e.offsetWidth;
if(!SITE||!HERO)return;
/* intervals stop when the page is left and resume if it comes back from the back/forward cache */
const timers=[];
function every(fn,ms){const t={start(){t.id=setInterval(fn,ms);},stop(){clearInterval(t.id);}};t.start();timers.push(t);}
addEventListener('pagehide',()=>timers.forEach(t=>t.stop()));
addEventListener('pageshow',e=>{if(e.persisted)timers.forEach(t=>t.start());});

/* ---- design-width scaling: the layout is drawn at 1440px and scaled to the window ---- */
/* --dy: how much taller (+) or shorter (-) the window is than the 900px design, so fixed items keep their distance from the bottom edge
   --hk: shrinks the hero text (99px to 708px) and logo in short windows so they end 32px above the buttons; 1 from 860px up */
function fit(){const w=document.documentElement.clientWidth||innerWidth,z=Math.max(.5,w/1440).toFixed(4);SITE.style.setProperty('--z',z);const vh=innerHeight/z;SITE.style.setProperty('--dy',(vh-900).toFixed(2)+'px');SITE.style.setProperty('--hk',Math.min(1,Math.max(.6,(vh-251)/609)).toFixed(4));setTlx();}
function setTlx(){const tl=$('.tl');if(tl)SITE.style.setProperty('--tlx',(1352-tl.offsetWidth)+'px');}
addEventListener('resize',fit);

/* ---- split text into characters ---- */
function splitEl(el){
  const label=el.textContent;
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;f.appendChild(s);});c.replaceWith(f);}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};
  walk(el);
  // screen readers get the whole sentence; the single characters are for show only
  if(el.closest('[aria-hidden="true"]'))return;
  const show=document.createElement('span'),read=document.createElement('span');
  show.setAttribute('aria-hidden','true');show.append(...el.childNodes);
  read.className='vh';read.textContent=label;el.append(read,show);
}
$$('[data-split]').forEach(e=>splitEl(e));
$$('[data-split-c]').forEach(e=>splitEl(e));
$$('.mask').forEach((m,li)=>$$('.ch',m).forEach((c,i)=>c.style.transitionDelay=(li*4+i)*70+'ms'));
$$('#hero .fade').forEach((f,i)=>f.style.transitionDelay=(i===0?0:1100+i*120)+'ms');
$$('.ttl .t').forEach(t=>$$('.ch',t).forEach((c,i)=>c.style.transitionDelay=(.2+i*.05)+'s'));
$$('.stm .ch').forEach((c,i)=>c.style.transitionDelay=(700+i*22)+'ms');

/* ---- back-to-top ring text ---- */
$$('.btt .rg').forEach(rg=>{const T='LEXTIM · FROM LIFE & TIME IS MONEY · ';[...T].forEach((c,i)=>{const e=document.createElement('span');e.textContent=c===' '?' ':c;e.style.cssText='left:50%;top:50%;transform:translate(-50%,-50%) rotate('+(i*360/T.length)+'deg) translateY(-70px)';rg.appendChild(e);});});

/* ---- rotating word ---- */
let ri=0;const lst=$('.lst');
if(lst&&!reduceM)every(()=>{if(!SITE.classList.contains('s5'))return;ri++;lst.style.transition='transform .7s cubic-bezier(.65,0,.35,1)';lst.style.transform='translateY(-'+ri*96+'px)';if(ri===3){setTimeout(()=>{lst.style.transition='none';lst.style.transform='none';ri=0;},720);}},2200);

/* ---- opening: logo forms from shards, then settles at the hero ---- */
const OM=$('.mark'),GEOM={left:[0,0,38,275],bottom:[0,237,201,38],right:[237,0,38,275],top:[74,0,201,38],dot:[154,153,41,41]},BARS=['left','top','right','bottom'],T_DOT=2.7,T_END=4.1;
let oRip,oBars=[],oShards=[],oDot,oDrops=[],oGoo,oGoo2,oOv;const oBlur=$('#gooBlur');
const cl=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},eo4=p=>1-Math.pow(1-p,4);
function oBuild(){OM.replaceChildren(...$$('.still',OM));oBars=[];oShards=[];oDrops=[];const S=275;
 oGoo=document.createElement('div');oGoo.className='goo';OM.appendChild(oGoo);
 BARS.forEach(n=>{const g=GEOM[n],el=document.createElement('div');el.className='bar';el.style.cssText='left:'+g[0]+'px;top:'+g[1]+'px;width:'+g[2]+'px;height:'+g[3]+'px';const mc=document.createElement('div');mc.className='mc';mc.style.backgroundSize='550px 275px';el.appendChild(mc);oGoo.appendChild(el);oBars.push({el,m:mc,w:g[2],h:g[3],gx:g[0],gy:g[1]});});
 const ar=BARS.map(n=>GEOM[n][2]*GEOM[n][3]),tot=ar.reduce((a,b)=>a+b,0);
 for(let i=0;i<110;i++){let r=Math.random()*tot,bi=0;while(r>ar[bi]){r-=ar[bi];bi++;}const g=GEOM[BARS[bi]];
  const tx=g[0]+g[2]*(.15+.7*Math.random()),ty=g[1]+g[3]*(.15+.7*Math.random()),an=Math.random()*Math.PI*2,di=S*(1.3+Math.random()*1.5);
  const el=document.createElement('div');el.className='shard';const w0=S*(.03+Math.random()*.05);el.style.cssText='width:'+w0+'px;height:'+w0+'px;margin-left:'+(-w0/2)+'px;margin-top:'+(-w0/2)+'px;background:'+['#FF5A3C','#FFD60A','#1FA67A','#2B4BFF','#7B5CFF'][Math.floor(Math.random()*5)];oGoo.appendChild(el);
  oShards.push({el,tx,ty,sx:tx+Math.cos(an)*di,sy:ty+Math.sin(an)*di,d:Math.random()*.7,dur:.42+Math.random()*.3});}
 const gd=GEOM.dot,ds=gd[2];oGoo2=document.createElement('div');oGoo2.className='goo2';OM.appendChild(oGoo2);
 oDot=document.createElement('div');oDot.className='dot';oDot.style.cssText='left:'+gd[0]+'px;top:'+gd[1]+'px;width:'+ds+'px;height:'+ds+'px';oGoo2.appendChild(oDot);
 oRip=document.createElement('div');oRip.className='rip';oRip.style.cssText='left:'+(gd[0]+ds/2-20)+'px;top:'+(gd[1]+ds/2-20)+'px';OM.appendChild(oRip);oOv=document.createElement('div');oOv.className='lxov';OM.appendChild(oOv);
 for(let j=0;j<9;j++){const d=document.createElement('div');d.className='drop';const z=ds*(.14+Math.random()*.2);d.style.cssText='width:'+z+'px;height:'+z+'px;left:'+(gd[0]+ds/2-z/2)+'px;top:'+(gd[1]+ds/2-z/2)+'px';oGoo2.appendChild(d);oDrops.push({el:d,a:j/9*Math.PI*2+Math.random()*.6,r:ds*(.85+Math.random()*.9)});}}
function oApply(t){oRipple(t);
 oShards.forEach(s=>{const p=cl((t-s.d)/s.dur),e=eo4(p),x=s.sx+(s.tx-s.sx)*e,y=s.sy+(s.ty-s.sy)*e,a=Math.atan2(s.ty-s.sy,s.tx-s.sx),v=Math.pow(1-p,3),sx=1+9*v,sy=.55+.45/Math.sqrt(sx);
  s.el.style.transform='translate('+x+'px,'+y+'px) rotate('+a+'rad) scale('+sx+','+sy+')';s.el.style.opacity=(t<s.d?0:1)*(1-sm(1.5,1.95,t));});
 const form=sm(.55,1.3,t);
 oBars.forEach(b=>{b.el.style.opacity=form;b.el.style.transform='scale('+(.8+.2*form)+')';b.el.style.borderRadius=((1-sm(1.85,2.65,t))*Math.min(b.w,b.h)/2)+'px';b.m.style.opacity=1-sm(1.95,2.6,t);b.m.style.backgroundPosition=(-t*260-b.gx)+'px '+(-b.gy)+'px';});
 oBlur.setAttribute('stdDeviation',Math.max(.01,275*.024*(1-sm(1.95,2.65,t))).toFixed(2));
 oGoo.style.filter=t>2.75?'none':'url(#goo)';
 const u=t-T_DOT;
 if(u<0){oGoo2.style.filter='url(#goo2)';oDot.style.opacity=0;oDrops.forEach(d=>d.el.style.opacity=0);}
 else{const spl=eo4(cl(u/.14)),settle=sm(.14,.5,u),base=.12+1.28*spl,sx=base*(1+.38*(1-settle)),sy=base*(1-.28*(1-settle)),X=sx*(1-settle)+settle,Y=sy*(1-settle)+settle;
  oDot.style.opacity=1;oGoo2.style.filter=u>.62?'none':'url(#goo2)';oDot.style.transform='scale('+X+','+Y+')';oDot.style.borderRadius=((1-sm(.3,.62,u))*50)+'%';
  oDrops.forEach(d=>{const out=eo4(cl(u/.16)),back=sm(.18,.55,u),r=d.r*out*(1-back),z=1-.7*back;d.el.style.opacity=u<.58?1:0;d.el.style.transform='translate('+Math.cos(d.a)*r+'px,'+Math.sin(d.a)*r+'px) scale('+z+')';});}}
function oRipple(t){if(!oRip)return;const u=cl((t-T_DOT)/.9);oRip.style.opacity=u<=0||u>=1?0:.4*(1-u);oRip.style.transform='scale('+(.3+eo4(u)*5)+')';}
function oFinal(){oApply(T_END+1);oGoo.style.filter='none';oGoo2.style.filter='none';oDrops.forEach(d=>d.el.style.opacity=0);if(oRip)oRip.style.opacity=0;oShards.forEach(s=>s.el.remove());oShards=[];}

/* ---- the logo shivers now and then: a quick wobble with a rainbow wash ---- */
let lxBusy=0;
function lxPulse(){if(!SITE.classList.contains('s3')||lxBusy||!oOv||scrolled)return;lxBusy=1;const T_=$('#lxT'),D_=$('#lxD'),els=[oGoo,oGoo2,oOv,oRip],t0=performance.now(),DUR=1250;OM.style.filter='url(#lxW)';
 (function f(now){const p=Math.min(1,(now-t0)/DUR),env=Math.pow(1-p,1.4),w=Math.sin(2*Math.PI*6*p),w2=Math.sin(2*Math.PI*6*p+1.3),rise=Math.min(1,p/.05);
  const sx=1+.04*env*w*rise,sy=1-.04*env*w*rise,rot=.7*env*w2*rise;
  els.forEach(e=>{if(e)e.style.transform='scale('+sx+','+sy+') rotate('+rot+'deg)'});
  D_.setAttribute('scale',(12*env*rise*(.6+.4*Math.abs(w))).toFixed(2));T_.setAttribute('baseFrequency',(.011+.003*Math.sin(p*13))+' '+(.015+.003*Math.cos(p*11)));
  const q=Math.max(0,Math.min(1,(p-.02)/.8)),ov=.6*(.5-.5*Math.cos(2*Math.PI*q));oOv.style.opacity=ov;oGoo.style.opacity=oGoo2.style.opacity=1-ov;oOv.style.backgroundPosition=(-p*600)+'px 0';
  if(p<1)requestAnimationFrame(f);else{els.forEach(e=>{if(e)e.style.transform=''});OM.style.filter='';D_.setAttribute('scale','0');oOv.style.opacity=0;oGoo.style.opacity=oGoo2.style.opacity='';lxBusy=0;}})(t0);}

/* ---- scroll state: nav + buttons dock at the right once the page moves ---- */
let scrolled=false;
/* items that are still invisible must not take keyboard focus */
const NAV=[$('.tl'),$('.gn')],BTNS=[$('.hb')],BTT=[$('.btt')];
const lock=(els,on)=>els.forEach(e=>{if(e)e.inert=on;});
lock([...NAV,...BTNS,...BTT],true);
function onScroll(){
  const on=scrollY>60&&SITE.classList.contains('s5');
  if(on===scrolled)return;scrolled=on;SITE.classList.toggle('s6',on);setTlx();lock(BTT,!on);
}
addEventListener('scroll',onScroll,{passive:true});

function play(skip){
  const still=reduceM||skip;
  fit();SITE.className='noanim';oBuild();oApply(0);reflow(SITE);
  requestAnimationFrame(()=>{SITE.classList.remove('noanim');
    const after=()=>{if(!reduceM){setTimeout(lxPulse,3200);every(lxPulse,11000);}};
    const stages=()=>{setTimeout(()=>SITE.classList.add('s3'),still?0:500);setTimeout(()=>{SITE.classList.add('s4');lock(NAV,false);},still?0:1400);setTimeout(()=>{SITE.classList.add('s5');lock(BTNS,false);onScroll();},still?0:2000);};
    if(still){oFinal();stages();after();return;}
    const t0=performance.now();(function tick(now){const t=(now-t0)/1000*1.15;if(t>=T_END){oFinal();stages();after();return;}oApply(t);requestAnimationFrame(tick);})(t0);});
}

/* ---- reveal on scroll ---- */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('on');io.unobserve(en.target);}}),{threshold:.35});
$$('.rv').forEach(s=>io.observe(s));

/* ---- start ---- */
// a link such as /#contact opens at that section, without the opening (it would play off screen)
function hashTarget(){let id='';try{id=decodeURIComponent(location.hash.slice(1));}catch(e){}
  const el=id&&document.getElementById(id);return el&&el!==HERO&&el.id!=='main'&&SITE.contains(el)?el:null;}
const fontsReady=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
// do not let a slow font server hold back the opening
Promise.race([fontsReady,new Promise(r=>setTimeout(r,2500))]).then(()=>{
  // keep the browser from restoring a scrolled position before the opening plays
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  const target=hashTarget();
  if(target)target.scrollIntoView({behavior:'instant'});else scrollTo(0,0);
  play(!!target);
});
fontsReady.then(setTlx);
fit();
})();
