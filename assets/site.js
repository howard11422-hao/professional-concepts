{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 字重波浪：中文字全形等寬，粗細改變時不會跳行
const H=$('[data-wave]');let cs=[],pos=[],born=0,px=null,py=0,seen=0,fresh=()=>{};
const measure=()=>{pos=cs.map(c=>{const r=c.getBoundingClientRect();return[r.left+r.width/2+scrollX,r.top+r.height/2+scrollY]})};
const start=()=>{cs=[...H.querySelectorAll('.ch')];born=performance.now();measure()};
let playing=!still;
if(H){start();document.fonts.ready.then(()=>{fresh();measure()});addEventListener('resize',()=>{fresh();measure()});
 const zone=H.closest('.fit')||H;zone.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;px=e.pageX;py=e.pageY;seen=performance.now()});zone.addEventListener('pointerleave',()=>px=null);
 if(!still){new IntersectionObserver(([e])=>H._on=e.isIntersecting).observe(H);let held=0;
 let last=0;const tick=t=>{const dt=last?Math.min(100,t-last):16;last=t;if(H._on!==false){if(!playing&&px===null&&t-born>2500){}else{const S=Math.max(180,innerWidth*.3),k=1-Math.exp(-dt/(px!==null?200:350));cs.forEach((c,i)=>{const rise=Math.max(0,Math.min(1,(t-born-i*45)/700)),e=1-(1-rise)**3;
  const v=px!==null&&pos[i]?1-Math.max(0,1-Math.hypot(pos[i][0]-px,pos[i][1]-py)/S):.6+.4*Math.sin(t/1200-i*.5);
  const w=100+800*e*v;c._n=c._n===undefined?100:c._n+(w-c._n)*k;const n=Math.round(c._n);if(c._w!==n)c.style.fontWeight=c._w=n})}}requestAnimationFrame(tick)};requestAnimationFrame(tick)}}

// 首頁：一次一題，填滿畫面
if(window.TALKS===undefined&&typeof TALKS!=='undefined'){const N=TALKS.length,F=$('.fit');let cur=Math.floor(Math.random()*N); // 每次進首頁隨機一場開頭，之後依序輪播
 fresh=()=>{let lo=24,hi=340;while(hi-lo>1){const m=(lo+hi)/2;H.style.fontSize=m+'px';H.offsetHeight<=F.clientHeight&&H.scrollWidth<=F.clientWidth?lo=m:hi=m}H.style.fontSize=lo+'px'};
 const FADE=still?0:300,BP=$(".bar p"),BG=$(".hero .bg"),paint=(u,q)=>{if(!BG)return;const k=BG.dataset.u=u;if(!u){BG.style.backgroundImage="none";return}const im=new Image;im.onload=()=>{if(BG.dataset.u!==k)return;BG.classList.add("out");setTimeout(()=>{BG.style.backgroundImage=`url(${u})`;BG.style.backgroundPosition=q||"50% 50%";BG.classList.remove("out")},FADE)};im.src=u};
 let tm=0;const show=(i,now)=>{cur=(i+N)%N;const t=TALKS[cur];paint(t.p,t.q);clearTimeout(tm);
  const swap=()=>{H.innerHTML=t.t;$('.fit a').href=t.h;$('.bar b').textContent=t.w;$('.bar time').textContent=t.d;fresh();start();F.classList.remove('fade');BP.classList.remove('fade')};
  if(now||!FADE)swap();else{F.classList.add('fade');BP.classList.add('fade');tm=setTimeout(swap,FADE)}};
 const go=d=>{seen=performance.now();show(cur+d)};$('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);
 const P=$('#pause'),set=p=>{playing=p;P.classList.toggle('off',!p);P.setAttribute('aria-label',p?'暫停輪播':'播放輪播')};P.onclick=()=>{set(!playing);born=performance.now()-3000};set(playing);if(still)P.hidden=true;
 let sx=null;F.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});F.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(d<0?1:-1)});
 setInterval(()=>{const t=performance.now();if(playing&&!document.hidden&&H._on!==false&&!F.contains(document.activeElement)&&t-born>7000&&t-seen>6000)show(cur+1)},500);show(cur,1)}

// 講座頁：領域篩選，網址可分享
const bs=[...document.querySelectorAll('.filters button')];
if(bs.length){const pick=(f,push)=>{if(!bs.some(b=>b.dataset.f===f))f='';bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));document.querySelectorAll('.term').forEach(g=>{let n=0;g.querySelectorAll('a[data-f]').forEach(a=>{a.hidden=!!f&&a.dataset.f!==f;n+=!a.hidden});g.hidden=!n});if(push)try{history.replaceState(null,'',f?'?f='+encodeURIComponent(f):location.pathname)}catch{}};
 bs.forEach(b=>b.onclick=()=>pick(b.dataset.f,1));pick(new URLSearchParams(location.search).get('f')||'')}
// 照片放大：點圖看下一張，左右鍵切換，Esc 關閉
const A=[...document.querySelectorAll('[data-lb]')];
if(A.length){const d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','照片');d.innerHTML='<img alt=""><button class="p" aria-label="上一張">←</button><button class="n" aria-label="下一張">→</button><button class="x" aria-label="關閉">×</button><p></p>';document.body.append(d);
 const im=d.querySelector('img'),cap=d.querySelector('p');let k=0;const op=i=>{k=(i+A.length)%A.length;im.src=A[k].href;im.alt=A[k].querySelector('img').alt;cap.textContent=(k+1)+' / '+A.length;if(!d.open)d.showModal()};
 A.forEach((a,i)=>a.onclick=e=>{e.preventDefault();op(i)});im.onclick=()=>op(k+1);d.querySelector('.n').onclick=()=>op(k+1);d.querySelector('.p').onclick=()=>op(k-1);d.querySelector('.x').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')op(k+1);if(e.key==='ArrowLeft')op(k-1)})}
}
