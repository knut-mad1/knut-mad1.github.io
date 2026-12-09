/**
 * M.A.D 홈페이지 — 갤러리 화살표, 스크롤 효과, 한국어/영어 전환
 * 화면의 기본 글은 index.html의 한국어이고, 영어 문장은 data/i18n-en.js에 있다.
 */
{
  const g=document.getElementById('gal');
  const step=dir=>{const w=g.querySelector('img').getBoundingClientRect().width+12;g.scrollBy({left:dir*w,behavior:'smooth'});};
  document.getElementById('prev').addEventListener('click',()=>step(-1));
  document.getElementById('next').addEventListener('click',()=>step(1));
  g.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
}

{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prog=document.getElementById('prog');
  const heroImg=document.querySelector('.hero img.bg');
  const hero=document.querySelector('.hero');
  let ticking=false;
  const onScroll=()=>{
    if(ticking)return;ticking=true;
    requestAnimationFrame(()=>{
      const h=document.documentElement.scrollHeight-innerHeight;
      prog.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
      if(!reduce&&heroImg){const y=Math.min(scrollY,hero.offsetHeight);heroImg.style.transform='translateY('+(y*0.35)+'px) scale('+(1.08-0.08*Math.min(1,y/hero.offsetHeight))+')';}
      ticking=false;
    });
  };
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // 지금 보고 있는 섹션의 메뉴에 밑줄
  const links=[...document.querySelectorAll('.nav nav a')];
  const navIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}});},{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('section[id],footer[id]').forEach(el=>navIO.observe(el));

  if(!reduce&&'IntersectionObserver' in window){
    const sel='.teamshot,.band h2,.band .lead,.facts li,.pair img,.track,.road li,.tbl,.card,.div-box,.logo,.offer li,.recruit dl>div,.gal,.foot dl,.specs .wrap>div';
    const items=[...document.querySelectorAll(sel)].filter(el=>el.getBoundingClientRect().top>innerHeight*0.9);
    items.forEach(el=>{const sib=[...el.parentElement.children].indexOf(el);el.style.transitionDelay=(Math.min(sib,5)*80)+'ms';el.classList.add('rv');});
    const rvIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    items.forEach(el=>rvIO.observe(el));

    // 숫자 올라가는 효과 (class="static"인 숫자는 제외)
    const nums=[...document.querySelectorAll('.num:not(.static)')];
    const countIO=new IntersectionObserver(es=>{es.forEach(e=>{
      if(!e.isIntersecting)return;countIO.unobserve(e.target);
      const t=e.target.firstChild;if(!t||t.nodeType!==3)return;
      const end=parseFloat(t.textContent);const dec=(t.textContent.split('.')[1]||'').trim().length;
      const t0=performance.now(),dur=1300;
      const tick=now=>{const k=Math.min(1,(now-t0)/dur);const v=end*(1-Math.pow(1-k,3));t.textContent=v.toFixed(dec);if(k<1)requestAnimationFrame(tick);else t.textContent=end.toFixed(dec);};
      requestAnimationFrame(tick);
    });},{threshold:.6});
    nums.forEach(n=>countIO.observe(n));
  }
}

{
  // 한국어/영어 전환: 요소의 한국어 HTML이 번역표의 키와 같으면 영어로 바꾼다
  const EN=window.MAD_I18N_EN||{};
  const els=[...document.querySelectorAll('body *:not(script):not(style)')].filter(el=>EN[el.innerHTML.trim()]!==undefined||(el.dataset.l&&EN[el.dataset.l]!==undefined));
  els.forEach(el=>{el._ko=el.innerHTML.trim();if(el.dataset.l)el._kol=el.dataset.l;});
  const titleKo=document.title;
  const btns=[...document.querySelectorAll('.lang button')];
  const apply=l=>{
    els.forEach(el=>{
      if(EN[el._ko]!==undefined)el.innerHTML=l==='en'?EN[el._ko]:el._ko;
      if(el._kol&&EN[el._kol]!==undefined)el.dataset.l=l==='en'?EN[el._kol]:el._kol;
    });
    document.title=l==='en'&&EN[titleKo]?EN[titleKo]:titleKo;
    document.documentElement.lang=l;
    btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
    try{localStorage.setItem('mad-lang',l)}catch(e){}
  };
  // 처음 언어: 주소의 ?lang= → 마지막으로 고른 언어 → 브라우저 언어
  let l=null;
  try{l=new URLSearchParams(location.search).get('lang')}catch(e){}
  if(l!=='ko'&&l!=='en'){try{l=localStorage.getItem('mad-lang')}catch(e){}}
  if(l!=='ko'&&l!=='en')l=(navigator.language||'ko').toLowerCase().startsWith('ko')?'ko':'en';
  apply(l);
  btns.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.lang)));
}
