/* 下層ページ共通の処理。#site の直後で読み込む(中身が描画される前に倍率を決めるため)。
   HTMLは「表示済み」の状態で書いてあり、このファイルが動かないときはそのまま読める */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SITE=$('#site');
if(!SITE)return;

/* ---- design-width scaling(トップと同じ方式) ---- */
function scale(){
  const w=document.documentElement.clientWidth||innerWidth,z=Math.max(.5,w/1440).toFixed(4);
  SITE.style.setProperty('--z',z);SITE.style.setProperty('--dy',(innerHeight/z-900).toFixed(2)+'px');
}
/* ---- 見出しを1行に収める(data-fit): 幅1024に入る最大の大きさ。120pxまで、下限56px ---- */
function fit(){
  $$('[data-fit]').forEach(el=>{
    const z=+SITE.style.getPropertyValue('--z')||1,r=document.createRange(),st=el.style;
    st.whiteSpace='nowrap';st.fontSize='120px';r.selectNodeContents(el);
    const w=r.getBoundingClientRect().width/z,size=Math.max(56,Math.min(120,Math.floor(10240*120/w)/10));
    st.fontSize=size+'px';st.lineHeight=Math.round(size*1.05)+'px';
    if(w*size/120>1024)st.whiteSpace=''; // 下限でも入らないときは折り返す
  });
}
/* ---- スクロール0のナビ位置: 積み(高さ308)の下端をヒーローの下端に合わせる ---- */
function place(){
  fit(); // 見出しの大きさでヒーローの高さが変わるので、測る前に決める
  const hero=$('#hero'),tl=$('.tl');
  if(hero)SITE.style.setProperty('--nav0',(hero.offsetTop+hero.offsetHeight-308)+'px');
  if(tl)SITE.style.setProperty('--tlx',(1352-tl.offsetWidth)+'px');
}

/* ---- 見出しを1文字ずつに分ける(読み上げ用の文はそのまま残す) ---- */
function split(el){
  const label=el.textContent,read=document.createElement('span'),show=document.createElement('span');
  read.className='vh';read.textContent=label;show.setAttribute('aria-hidden','true');
  [...label].forEach((ch,i)=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;s.style.transitionDelay=(.2+i*.05)+'s';show.appendChild(s);});
  el.replaceChildren(read,show);
}

/* ---- トップへ戻るリングの文字 ---- */
function ring(rg){
  const T='LEXTIM · FROM LIFE & TIME IS MONEY · ';
  [...T].forEach((c,i)=>{const e=document.createElement('span');e.textContent=c===' '?' ':c;e.style.cssText='left:50%;top:50%;transform:translate(-50%,-50%) rotate('+(i*360/T.length)+'deg) translateY(-70px)';rg.appendChild(e);});
}

/* ---- スクロール60px超で、トップと同じ固定位置へ ---- */
function onScroll(){
  const on=scrollY>60,btt=$('.btt');
  SITE.classList.toggle('s6',on);
  if(btt)btt.inert=!on; // 見えていない間はフォーカスさせない
}

/* ---- お知らせ一覧: カテゴリが一致する行だけを表示する ---- */
function news(){
  const tabs=$$('[data-filter]'),rows=$$('#list .nrow');
  tabs.forEach(b=>b.addEventListener('click',()=>{
    tabs.forEach(t=>{const on=t===b;t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);});
    rows.forEach(a=>{a.hidden=!!b.dataset.filter&&a.dataset.cat!==b.dataset.filter;});
  }));
  // 詳細ページができるまで、行を押しても移動しない
  rows.forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('href')==='#')e.preventDefault();}));
}

function init(){
  const rv=$$('.rv');
  try{
    $$('[data-split]').forEach(split);
    $$('.btt .rg').forEach(ring);
    $$('#hero .fade').forEach((f,i)=>f.style.transitionDelay=i*120+'ms');
    news();
    place();onScroll();
    rv.forEach(s=>s.classList.remove('on'));
    const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('on');io.unobserve(en.target);}}),{threshold:.35});
    void SITE.offsetWidth;
    SITE.classList.remove('noanim');
    rv.forEach(s=>io.observe(s));
    addEventListener('scroll',onScroll,{passive:true});
    addEventListener('resize',()=>{scale();place();});
    const fonts=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
    // フォントが遅くても2.5秒で表示を始める(トップと同じ)
    Promise.race([fonts,new Promise(r=>setTimeout(r,2500))]).then(()=>SITE.classList.remove('pre'));
    fonts.then(place);
  }catch(e){
    SITE.classList.remove('pre','noanim');rv.forEach(s=>s.classList.add('on'));
    throw e;
  }
}

SITE.classList.add('pre','noanim');
scale();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
