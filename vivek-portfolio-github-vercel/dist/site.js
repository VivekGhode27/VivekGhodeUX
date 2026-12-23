/* Shared by every page: sticky bar, day/night switch, blur-in reveal. */
{
const root=document.documentElement,bar=document.getElementById('topbar'),btn=document.getElementById('theme');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Sticky bar: icons swap for Contact once you scroll */
const onScroll=()=>bar.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Day / night: light-bloom transition */
const PAL={light:{bg:'#fbfbfa',glow:'#ffffff',halo:'#bcd0ff'},dark:{bg:'#0e0f11',glow:'#2a4a9a',halo:'#1b2c5a'}};
const sysDark=matchMedia('(prefers-color-scheme: dark)');
const cur=()=>root.dataset.mode||root.dataset.theme||(sysDark.matches?'dark':'light');
const sync=()=>{const d=cur()==='dark';root.classList.toggle('is-dark',d);btn.setAttribute('aria-checked',d)};
const apply=t=>{root.dataset.mode=t;sync();try{localStorage.setItem('vigy-theme',t)}catch(e){}};
sync();
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme']});
sysDark.addEventListener('change',sync);
const ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
let busy=false;
btn.addEventListener('click',()=>{
  if(busy)return;
  const next=cur()==='dark'?'light':'dark';
  if(calm){apply(next);return}
  busy=true;
  const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  const far=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+260,{bg,glow,halo}=PAL[next];
  const ring=document.createElement('div');ring.className='pulse';ring.style.left=x+'px';ring.style.top=y+'px';document.body.append(ring);
  ring.animate([{transform:'scale(1)',opacity:.9},{transform:'scale(9)',opacity:0}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>ring.remove();
  const v=document.createElement('div');v.id='veil';
  v.style.background=`radial-gradient(circle at ${x}px ${y}px,${glow} 0,${halo} 22%,${bg} 55%)`;
  document.body.append(v);
  const t0=performance.now();
  const grow=now=>{
    const k=ease(Math.max(0,Math.min(1,(now-t0)/750))),R=k*far;
    v.style.webkitMaskImage=v.style.maskImage=k<1?`radial-gradient(circle at ${x}px ${y}px,#000 ${Math.max(0,R-220)}px,transparent ${R}px)`:'none';
    if(k<1)return requestAnimationFrame(grow);
    apply(next);root.classList.add('reveal');
    v.animate([{opacity:1},{opacity:0}],{duration:900,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=()=>{v.remove();root.classList.remove('reveal');busy=false};
  };
  requestAnimationFrame(grow);
});

/* Screen-by-screen gallery */
document.querySelectorAll('.reel').forEach(reel=>{
  const nav=reel.parentElement.querySelector('.reel-nav'),[prev,next]=nav.querySelectorAll('button'),count=nav.querySelector('span'),n=reel.children.length;
  const step=()=>reel.children[1].offsetLeft-reel.children[0].offsetLeft,at=()=>Math.round(reel.scrollLeft/step());
  const go=d=>reel.scrollTo({left:Math.max(0,Math.min(n-1,at()+d))*step(),behavior:calm?'auto':'smooth'});
  const show=()=>{const i=at();count.textContent=`${i+1} of ${n}`;prev.disabled=i<=0;next.disabled=i>=n-1};
  prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
  reel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});
  reel.addEventListener('scroll',show,{passive:true});show();
});

/* Live prototype: pick a starting point, or start again */
document.querySelectorAll('[data-proto]').forEach(box=>{
  const frame=box.querySelector('iframe'),holder=frame.parentElement,tabs=[...box.querySelectorAll('.starts button')],big=box.querySelector('[data-full]'),W=1240,H=900;
  let run=0,at=tabs[0].value,tall=640;
  /* the app runs at its real size and is scaled as one piece, so it always fits without scrolling */
  const fit=()=>{
    const full=box.classList.contains('full'),room=full?innerWidth-40:box.clientWidth;
    if(innerWidth<=700){holder.style.width='';holder.style.height=(full?innerHeight-190:tall)+'px';holder.style.overflow=full?'auto':'hidden';frame.style.cssText=full?`height:${tall}px`:'';return}
    const k=Math.min(1,room/W,(full?innerHeight-150:Math.max(520,innerHeight*.8))/H);
    holder.style.cssText=`width:${W*k}px;height:${H*k}px`;frame.style.transform=`scale(${k})`;
  };
  const open=v=>{at=v;tabs.forEach(b=>b.setAttribute('aria-pressed',b.value===v));frame.src='prototype/app.html#'+v+'.'+(++run)};
  const size=on=>{box.classList.toggle('full',on);document.body.style.overflow=on?'hidden':'';big.textContent=on?'Close full screen':'Open full screen';fit()};
  tabs.forEach(b=>b.addEventListener('click',()=>open(b.value)));
  box.querySelector('[data-again]').addEventListener('click',()=>open(at));
  big.addEventListener('click',()=>size(!box.classList.contains('full')));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('full'))size(false)});
  addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data&&e.data.protoHeight){tall=Math.min(1600,+e.data.protoHeight||640);fit()}});
  addEventListener('resize',fit);fit();
});

/* Reveal: everything blurs in softly, top to bottom */
const items=[...document.querySelectorAll('nav ul,.nav-r,.id,.bio p,.cta,.status,.sec>h2,.case,.row,footer>*,.back,.case-top h1,.lead,.facts,.stats,.prose>*:not(figure),figure,.next>*')].filter(e=>!e.parentElement.closest('.next')||e.parentElement.matches('.next'));
if(!calm&&'IntersectionObserver' in window){
  items.forEach(e=>e.classList.add('rv'));
  let seq=0,last=0;
  const io=new IntersectionObserver(es=>{
    const now=performance.now();if(now-last>250)seq=0;last=now;
    es.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(x=>{
      x.target.style.setProperty('--d',(seq++*90)+'ms');x.target.classList.add('rv-in');io.unobserve(x.target);
    });
  },{rootMargin:'0px 0px -5% 0px'});
  items.forEach(e=>io.observe(e));
}
}

/* Visitor counts (Vercel Web Analytics). Runs on the live site only. */
if(location.hostname==='vivekdesign.vercel.app'){
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
  const s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';document.head.append(s);
}
