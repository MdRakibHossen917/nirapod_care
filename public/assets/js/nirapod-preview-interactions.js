// nirapod-hero-mesh-continuity

(function(){function init(){const h=document.querySelector('.main-header-1'),s=document.querySelector('.hero');if(!h||!s)return;function sync(){const a=h.getBoundingClientRect(),b=s.getBoundingClientRect(),offset=b.top-a.top,height=Math.max(a.height,offset+b.height),width=Math.max(a.width,b.width);for(const n of [h,s]){n.style.setProperty('--np-mesh-width',width+'px');n.style.setProperty('--np-mesh-height',height+'px');n.style.setProperty('--np-mesh-offset',n===h?'0px':(-offset)+'px')}}sync();if('ResizeObserver'in window){const ro=new ResizeObserver(sync);ro.observe(h);ro.observe(s)}window.addEventListener('resize',sync,{passive:true});window.addEventListener('load',sync,{once:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();


// np-care-wheel-v1-js

(function(){
function init(){
const root=document.getElementById('care-process');if(!root||root.classList.contains('np-wheel-ready'))return;
root.classList.add('np-wheel-ready');
const run=root.querySelector('.np-wheel-runway'),stage=run.querySelector('.np-wheel-stage'),svg=run.querySelector('.np-wheel-arc'),details=Array.from(run.querySelectorAll('.np-wheel-detail')),buttons=run.querySelectorAll('button'),label=run.querySelector('.np-wheel-progress span'),fill=run.querySelector('.np-wheel-track i'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const phoneGroup=root.querySelector('[data-np-care-phones]'),phones=phoneGroup?Array.from(phoneGroup.querySelectorAll('img[data-np-care-screen]')).sort((a,b)=>Number(a.dataset.npCareScreen)-Number(b.dataset.npCareScreen)):[];const hasPhones=phones.length===4;if(hasPhones){stage.querySelector('.np-wheel-inner').appendChild(phoneGroup);phones.forEach(im=>{im.loading='eager';im.decoding='async'})}
const dots=phoneGroup?.querySelectorAll('.np-wheel-dot');
const stackedPhones=details.map(detail=>detail.querySelector('.np-wheel-stacked-phone'));
const storyDots = Array.from(phoneGroup?.querySelectorAll('.np-story-dot') ?? []);
const mobile = matchMedia('(width < 768px)');
function phoneLayout(motion){if(!hasPhones)return;phoneGroup.classList.toggle('np-wheel-phone-area',motion);phones.forEach((im,j)=>{if(motion){phoneGroup.appendChild(im)}else{stackedPhones[j].prepend(im);im.classList.remove('is-active');im.removeAttribute('aria-hidden')}})}
let travel=0,pinTop=0,active=-1,pending=false,w=0,h=0;
let wheelProgress=null,wheelTarget=0,wheelFrame=0;
function draw(progress){
if(!w||!h)return;
const r=Math.min(w*.30,h*.43),cx=w*.33-r,cy=h/2;
let out='<path d="M '+cx+' '+(cy-r)+' A '+r+' '+r+' 0 0 1 '+cx+' '+(cy+r)+'" fill="none" stroke="#198b82" stroke-width="1.8" stroke-dasharray="9 9" stroke-linecap="round" opacity=".92"/>';
const selected=Math.round(progress);
for(let i=0;i<4;i++){const delta=i-progress,angle=delta*22*Math.PI/180,on=i===selected,weight=Math.max(0,1-Math.abs(delta)),em=weight*weight*(3-2*weight),nr=r+Math.min(34,w*.033),x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle),nx=cx+nr*Math.cos(angle),ny=cy+nr*Math.sin(angle),fs=20+em*(Math.min(58,w*.065)-20);out+='<circle cx="'+x+'" cy="'+y+'" r="'+(4+em)+'" fill="#087f75" opacity="'+(.75+.25*em)+'"/><text x="'+nx+'" y="'+ny+'" dominant-baseline="middle" fill="#087f75" font-family="inherit" font-weight="700" font-size="'+fs+'" opacity="'+(.48+.52*em)+'" transform="rotate('+(delta*22*(1-em))+' '+nx+' '+ny+')">0'+(i+1)+'</text>'}
svg.innerHTML=out;
}
function show(i){if(i===active)return;active=i;dots?.forEach((dot,j)=>{if(j===i)dot.setAttribute('aria-current','step');else dot.removeAttribute('aria-current')});if(hasPhones)phones.forEach((im,j)=>{im.classList.toggle('is-active',j===i);im.setAttribute('aria-hidden',String(j!==i))});details.forEach((el,j)=>{el.classList.toggle('is-active',i===j);el.classList.toggle('is-past',j<i);el.setAttribute('aria-hidden',String(j!==i))});label.textContent='0'+(i+1)+' / 04';fill.style.width=(i+1)*25+'%';buttons[0].disabled=i===0;buttons[1].disabled=i===3}
function showStory(i) {
  show(Math.max(0, Math.min(phones.length - 1, i)));
  storyDots.forEach((dot, j) => {
    if (j === active) dot.setAttribute('aria-current', 'step');
    else dot.removeAttribute('aria-current');
  });
}
let storyDrag;
function resetStoryDrag() {
  storyDrag = undefined;
  stage.classList.remove('is-story-dragging');
  stage.style.removeProperty('--np-story-drag-x');
}
function storyLayout() {
  const wasStory = run.classList.contains('is-swipe-story');
  const isStory = mobile.matches && hasPhones && storyDots.length === phones.length;
  if (wasStory === isStory) return isStory;

  run.classList.toggle('is-swipe-story', isStory);
  resetStoryDrag();
  if (isStory) {
    run.classList.remove('is-wheel-motion');
    run.style.height = '';
    stage.classList.remove('is-pinned');
    phoneLayout(true);
    details[0].parentElement.before(phoneGroup);
    active = -1;
    showStory(0);
  } else {
    stage.querySelector('.np-wheel-inner').appendChild(phoneGroup);
  }
  return isStory;
}
storyDots.forEach((dot, i) => dot.addEventListener('click', () => showStory(i)));
stage.addEventListener('pointerdown', (event) => {
  if (!run.classList.contains('is-swipe-story') || event.pointerType !== 'touch' ||
      !event.isPrimary || event.target.closest('button') ||
      !event.target.closest('.np-wheel-phone-area, .np-wheel-details')) return;
  storyDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false };
});
stage.addEventListener('pointermove', (event) => {
  if (storyDrag?.id !== event.pointerId) return;
  const dx = event.clientX - storyDrag.x;
  const dy = event.clientY - storyDrag.y;
  if (!storyDrag.horizontal) {
    if (Math.abs(dy) >= 8 && Math.abs(dy) > Math.abs(dx)) {
      resetStoryDrag();
      return;
    }
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    storyDrag.horizontal = true;
    stage.classList.add('is-story-dragging');
  }
  const atEdge = (active === 0 && dx > 0) || (active === phones.length - 1 && dx < 0);
  const distance = Math.min(Math.abs(dx) * (atEdge ? 0.2 : 0.6), atEdge ? 10 : 32);
  stage.style.setProperty('--np-story-drag-x', Math.sign(dx) * distance + 'px');
});
function cancelStoryDrag(event) {
  if (storyDrag?.id === event.pointerId) resetStoryDrag();
}
stage.addEventListener('pointercancel', cancelStoryDrag);
stage.addEventListener('lostpointercapture', cancelStoryDrag);
stage.addEventListener('pointerup', (event) => {
  if (storyDrag?.id !== event.pointerId) return;
  const dx = event.clientX - storyDrag.x;
  const shouldAdvance = storyDrag.horizontal && Math.abs(dx) >= 36;
  resetStoryDrag();
  if (shouldAdvance) showStory(active + (dx < 0 ? 1 : -1));
});
function progressAt(f){f=Math.max(0,Math.min(1,f));const x=Math.max(0,Math.min(3,(f-.10)/.80*3));const base=Math.floor(x),frac=x-base;const t=Math.max(0,Math.min(1,(frac-.12)/.76));return Math.min(3,base+t*t*(3-2*t))}
/* np-wheel-screenshot-pin-v4 */
let downPin=0,upPin=0,lastTop=null;
function selectPin(top){if(top>=downPin)pinTop=downPin;else if(top+travel<=upPin)pinTop=upPin;else if(lastTop===null)pinTop=top>-travel/2?downPin:upPin;lastTop=top}
function update(){pending=false;if(!run.classList.contains('is-wheel-motion'))return;const top=run.getBoundingClientRect().top;selectPin(top);const offset=Math.max(0,Math.min(travel,pinTop-top)),visualTop=top+offset;run.style.setProperty('--np-offset',offset+'px');run.style.setProperty('--np-upper-edge',Math.max(0,Math.min(offset,visualTop))+'px');run.style.setProperty('--np-lower-edge',Math.max(0,Math.min(travel-offset,-visualTop))+'px');stage.classList.toggle('is-pinned',offset>0&&offset<travel);const progress=progressAt(offset/Math.max(travel,1));draw(progress);show(Math.round(progress))}
function request(){if(!pending){pending=true;requestAnimationFrame(update)}}
function layout(){if(storyLayout())return;lastTop=null;run.style.setProperty('--np-offset','0px');stage.classList.remove('is-pinned');const vh=document.documentElement.clientHeight||window.innerHeight;const can=window.innerWidth>=(hasPhones?992:768)&&vh>=510&&!reduce.matches;if(!can){phoneLayout(false);run.classList.remove('is-wheel-motion');run.style.height='';details.forEach(el=>{el.classList.remove('is-active','is-past');el.removeAttribute('aria-hidden')});active=-1;return}
travel=Math.round(Math.max(660,Math.min(900,vh)));downPin=Math.round(Math.min(64,vh*50/812));upPin=-Math.round(Math.min(56,vh*43/812));run.style.setProperty('--np-before-bg',getComputedStyle(root.previousElementSibling||root).backgroundImage);run.style.setProperty('--np-after-bg',getComputedStyle(root.nextElementSibling||root).backgroundImage);run.classList.add('is-wheel-motion');phoneLayout(true);run.style.setProperty('--np-wheel-h',vh+'px');run.style.height=(vh+travel)+'px';w=svg.clientWidth;h=svg.clientHeight;svg.setAttribute('viewBox','0 0 '+w+' '+h);active=-1;update()}
function go(i){i=Math.max(0,Math.min(3,i));const y=window.scrollY+run.getBoundingClientRect().top-pinTop+travel*(.10+.80*i/3);window.scrollTo({top:y,behavior:'smooth'})}
buttons[0].addEventListener('click',()=>go(active-1));buttons[1].addEventListener('click',()=>go(active+1));window.addEventListener('scroll',request,{passive:true});document.addEventListener('scroll',request,{passive:true,capture:true});window.addEventListener('resize',layout,{passive:true});if(reduce.addEventListener)reduce.addEventListener('change',layout);layout();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


// np-original-service-cards-v1-js
// The local artwork retains the card rows in their original 576 ? 1280 source coordinates.

(function(){
function observeServiceArtwork(arts, grid) {
  const mobile = matchMedia('(width < 768px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  let pressedCard;
  function releaseCard() {
    pressedCard?.classList.remove('is-service-pressed');
    pressedCard = undefined;
  }
  grid.addEventListener('pointerdown', (event) => {
    if (!mobile.matches || reducedMotion.matches || event.pointerType !== 'touch' || !event.isPrimary) return;
    pressedCard = event.target.closest('.feature-card');
    pressedCard?.classList.add('is-service-pressed');
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    grid.addEventListener(type, (event) => {
      if (event.pointerType === 'touch' && event.isPrimary) releaseCard();
    });
  }

  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const pending = new Set(arts);
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (mobile.matches) {
        if (entry.target !== grid) continue;
        arts.forEach((art, i) => reveal(art, i * 90));
      } else if (pending.has(entry.target)) {
        reveal(entry.target, arts.indexOf(entry.target) * 55);
      }
    }
    if (!pending.size) {
      observer.disconnect();
      mobile.removeEventListener('change', observe);
    }
  }, { threshold: .08, rootMargin: '0px 0px 45px 0px' });

  function reveal(art, delay) {
    if (!pending.delete(art)) return;
    art.style.setProperty('--np-service-delay', delay + 'ms');
    art.classList.add('np-service-enter');
    observer.unobserve(art);
  }

  function observe() {
    observer.disconnect();
    grid.classList.toggle('np-service-mobile-grid', mobile.matches);
    if (mobile.matches) observer.observe(grid);
    else pending.forEach((art) => observer.observe(art));
  }

  mobile.addEventListener('change', observe);
  observe();
}
const root=document.getElementById('Feature');const background=root?.dataset.cardBackground;if(!background)return;const preload=new Image();preload.fetchPriority='high';preload.loading='eager';preload.src=background;function init(){if(root.dataset.npOriginalCards)return;const nodes=Array.from(root.querySelectorAll('.feature-card-wrap > .feature-card'));if(nodes.length!==4)return;root.dataset.npOriginalCards='loading';const src=background,data=[["Caregiver","Personal care, companionship and daily support.",22,264,40,466,105,490],["Nurse","Professional nursing care at home or hospital.",257,264,275,466,104,490],["Physiotherapy","Regain mobility and live better.",22,524,40,726,105,750],["Medicine","Get medicines delivered at your doorstep.",257,524,275,726,104,750]],im='<svg width="500" height="1111" viewBox="0 0 576 1280" preserveAspectRatio="none"><image href="'+src+'" y="300" width="576" height="594"/></svg>';const img=preload;function render(){data.forEach(([t,d,x,y,px,py,pw,sy],i)=>{nodes[i].insertAdjacentHTML('beforeend','<svg class="np-original-service-art" viewBox="'+x+' '+y+' 221 245" role="img" aria-label="'+t+': '+d+'">'+im+'<svg x="'+px+'" y="'+py+'" width="'+pw+'" height="23" viewBox="'+px+' '+sy+' '+pw+' 10" preserveAspectRatio="none" overflow="hidden" aria-hidden="true">'+im+'</svg></svg>');nodes[i].removeAttribute('tabindex')});root.classList.add('np-original-services-ready');root.dataset.npOriginalCards='ready';const arts=nodes.map(n=>n.querySelector('.np-original-service-art'));observeServiceArtwork(arts,nodes[0].parentElement)}function fail(){root.dataset.npOriginalCards='source-unavailable'}if(img.complete){if(img.naturalWidth)render();else fail()}else{img.addEventListener('load',render,{once:true});img.addEventListener('error',fail,{once:true})}}init();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true})})();


// np-hero-fullscreen-v1-js

(function(){function init(){const hero=document.querySelector('section.hero'),header=document.querySelector('.main-header-1');if(!hero||!header)return;function sync(){const h=header.getBoundingClientRect().height;hero.style.setProperty('--np-hero-header-height',Math.max(0,h)+'px')}sync();if('ResizeObserver' in window){const ro=new ResizeObserver(sync);ro.observe(header)}window.addEventListener('resize',sync,{passive:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();


// np-early-gallery-boot
(function(){document.documentElement.classList.add('np-early-gallery');function fallback(){setTimeout(function(){document.documentElement.classList.remove('np-early-gallery')},3500)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fallback,{once:true});else fallback()})();

// np-marquee-v3-js

(function(){
 const motion=matchMedia('(min-width:768px) and (prefers-reduced-motion:no-preference)');
 function init(){
 if(!motion.matches)return;
 document.querySelectorAll('.why-us .why-us-content-left').forEach(async function(root){
 if(root.dataset.npLoop==='3')return;
 const cols=Array.from(root.children).filter(c=>c.classList.contains('why-us-image-wrap'));
 if(cols.length!==2)return;
 root.dataset.npLoop='3';
 const sources=await Promise.all(cols.map(async function(col){
 const list=Array.from(col.querySelectorAll('img'));
 const items=await Promise.all(list.map(async function(src){
 const img=new Image();img.src=src.currentSrc||src.getAttribute('src');try{await img.decode()}catch(e){}
 if(!img.naturalWidth||!img.naturalHeight)return null;
 return {src:img.src,ratio:img.naturalHeight/img.naturalWidth,alt:src.alt||''};
 }));return items.filter(Boolean);
 }));
 if(sources.some(a=>!a.length)){delete root.dataset.npLoop;return;}
 const states=cols.map((col,i)=>{const track=document.createElement('div');track.className='np-v3-track';track.setAttribute('aria-hidden','true');col.append(track);return {col,track,items:sources[i],period:0,phase:0,dir:i===0?1:-1};});
 function render(s){if(!s.period)return;const offset=s.dir===1?s.phase:s.period-s.phase;s.track.style.transform='translate3d(0,'+(-offset)+'px,0)';}
 function build(s){
 const w=s.col.clientWidth,h=s.col.clientHeight;if(!w||!h)return;
 const sizes=s.items.map(a=>Math.max(100,Math.round(w*a.ratio)));
 const period=sizes.reduce((sum,v)=>sum+v+16,0);
 const phase=s.period?s.phase/s.period:0;s.period=period;s.phase=phase*period;
 const count=Math.max(3,Math.ceil(h/period)+2),frag=document.createDocumentFragment();
 for(let k=0;k<count;k++){let y=k*period;s.items.forEach((a,j)=>{const img=new Image();img.src=a.src;img.alt='';img.className='np-v3-photo';img.style.top=y+'px';img.style.height=sizes[j]+'px';img.loading='eager';frag.append(img);y+=sizes[j]+16;});}
 s.track.replaceChildren(frag);s.track.style.height=count*period+'px';render(s);
 }
 root.classList.add('np-ready');states.forEach(build);
 let last=0,raf=0,visible=false;
 function tick(now){raf=0;if(!visible||document.hidden||!motion.matches){last=0;return;}const dt=last?Math.min((now-last)/1000,.05):0;last=now;states.forEach(s=>{if(s.period){s.phase=(s.phase+dt*24)%s.period;render(s)}});raf=requestAnimationFrame(tick);}
 function sync(){if(visible&&!document.hidden&&motion.matches&&!raf){last=0;raf=requestAnimationFrame(tick)}}
 if('ResizeObserver' in window){const ro=new ResizeObserver(()=>states.forEach(build));states.forEach(s=>ro.observe(s.col));}else window.addEventListener('resize',()=>states.forEach(build));
 if('IntersectionObserver' in window){new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()},{threshold:.05}).observe(root);}else{visible=true;sync();}
 document.addEventListener('visibilitychange',sync);
 if(motion.addEventListener)motion.addEventListener('change',()=>{if(motion.matches){root.classList.add('np-ready');states.forEach(build);sync()}else{root.classList.remove('np-ready')}});
 });
 }
 if(motion.addEventListener)motion.addEventListener('change',()=>{if(motion.matches)init()});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


// np-mobile-marquee-js

(function(){
function init(){
document.querySelectorAll('.why-us .why-us-content-left').forEach(function(root){
if(root.querySelector(':scope > .np-mobile-track'))return;
const cols=Array.from(root.children).filter(x=>x.classList.contains('why-us-image-wrap'));
const lists=cols.map(col=>Array.from(col.querySelectorAll('img')).filter(img=>!img.closest('.np-v3-track')));
const items=[];for(let i=0;i<Math.max(0,...lists.map(a=>a.length));i++)for(const list of lists)if(list[i])items.push(list[i]);
const sources=items.map(img=>({url:img.currentSrc||img.getAttribute('src'),alt:img.alt||''})).filter(x=>x.url);
if(!sources.length)return;
const track=document.createElement('div');track.className='np-mobile-track';
const group=document.createElement('div');group.className='np-mobile-group';
const count=Math.max(sources.length,Math.ceil(8/sources.length)*sources.length);
for(let i=0;i<count;i++){const source=sources[i%sources.length],img=new Image();img.className='np-mobile-photo';img.src=source.url;img.alt=i<sources.length?source.alt:'';img.loading='eager';group.append(img)}
const copy=group.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.querySelectorAll('img').forEach(img=>img.alt='');track.append(group,copy);root.append(track);root.classList.add('np-mobile-ready');
function size(){const w=group.getBoundingClientRect().width;if(w>0)track.style.setProperty('--np-mobile-duration',Math.max(18,w/38)+'s')}
size();if('ResizeObserver'in window)new ResizeObserver(size).observe(group);window.addEventListener('resize',size,{passive:true});
});
}
const mobile=matchMedia('(max-width:767px)');function start(){if(mobile.matches)init()}if(mobile.addEventListener)mobile.addEventListener('change',start);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


// np-faq-clean-v2-js

(function(){
const root=document.querySelector('#FAQs .np-faq-shell');if(!root||root.dataset.ready)return;root.dataset.ready='1';
const rows=Array.from(root.querySelectorAll('.np-faq-item'));
function set(row,open){row.classList.toggle('is-open',open);row.classList.toggle('is-closed',!open);row.querySelector('button').setAttribute('aria-expanded',String(open));const panel=row.querySelector('.np-faq-panel');panel.setAttribute('aria-hidden',String(!open));if('inert' in panel)panel.inert=!open;}
rows.forEach((row,i)=>{row.style.setProperty('--np-faq-index',i);set(row,i===0);row.querySelector('button').addEventListener('click',()=>{const open=!row.classList.contains('is-open');rows.forEach(other=>set(other,other===row&&open));});});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){root.classList.add('np-faq-reveal');io.disconnect()}},{threshold:.12});io.observe(root.querySelector('.np-faq-list'))}
})();


(() => {
  const toggle = document.querySelector('.hamburger-menu-mobile');
  const panel = document.querySelector('#preview-mobile-menu');
  if (!toggle || !panel) return;

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
  }

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.inert) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 992px)').addEventListener('change', event => {
    if (event.matches) setMenu(false);
  });
})();

(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Delays come from the published homepage's IX2 slideInBottom and growIn events.
  const targets = document.querySelectorAll('[data-np-source-delay]:not([data-np-source-reveal])');
  if (!('IntersectionObserver' in window) || reducedMotion.matches) {
    targets.forEach(target => { target.dataset.npSourceReveal = 'skipped'; });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.dataset.npSourceReveal = 'shown';
      observer.unobserve(target);
    }
  });
  for (const target of targets) {
    const fallbackFinished = target.getAnimations().some(animation =>
      animation.animationName === 'npSourceRevealFallback' && animation.playState === 'finished'
    );
    if (fallbackFinished || target.contains(document.activeElement)) {
      target.dataset.npSourceReveal = 'skipped';
      continue;
    }
    target.dataset.npSourceReveal = 'pending';
    target.style.setProperty('--np-source-delay', target.dataset.npSourceDelay + 'ms');
    observer.observe(target);
  }
  function clearReveal(target) {
    target.dataset.npSourceReveal = 'skipped';
    target.style.removeProperty('--np-source-delay');
    observer.unobserve(target);
  }
  document.addEventListener('focusin', event => {
    const target = event.target.closest('[data-np-source-reveal]');
    if (target) clearReveal(target);
  });
  reducedMotion.addEventListener('change', () => {
    observer.disconnect();
    targets.forEach(clearReveal);
  }, { once: true });
})();

(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const artwork = document.querySelectorAll('#download-app .apps-absolute-image-block, #download-app .apss-bg-shape-image');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.dataset.downloadReveal = 'shown';
      observer.unobserve(target);
    }
  });

  for (const image of artwork) {
    image.dataset.downloadReveal = 'pending';
    observer.observe(image);
  }
})();

(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const headerLinks = document.querySelectorAll('.main-header-1 :is(.menu-item-link, .menu-mobile-item-link)');
  let listeners;
  let lenis;

  function syncSelection() {
    const hash = location.hash || '#home';
    headerLinks.forEach(link => {
      link.classList.toggle('np-menu-selected', link.hash === hash);
    });
  }

  function syncMotion() {
    if (reducedMotion.matches) {
      lenis?.destroy();
      lenis = undefined;
    } else if (!lenis && typeof window.Lenis === 'function') {
      lenis = new window.Lenis({ autoRaf: true, duration: 1.5, easing: t => 1 - Math.pow(1 - t, 3), syncTouch: false });
    }
  }

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const scrollTopBtn = event.target.closest('[data-np-scroll-top]');
    if (scrollTopBtn) {
      event.preventDefault();
      if (location.hash && location.hash !== '#home') history.pushState(null, '', '#home');
      syncSelection();
      if (lenis) {
        lenis.scrollTo(0, { duration: .65 });
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      }
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    syncSelection();

    // Keep anchor navigation in the same scroll stream as the pinned care journey.
    if (lenis) {
      lenis.scrollTo(target, { duration: .65 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  }

  function start() {
    if (listeners) return;
    listeners = new AbortController();
    const options = { signal: listeners.signal };
    document.addEventListener('click', navigate, options);
    window.addEventListener('hashchange', syncSelection, options);
    window.addEventListener('popstate', () => {
      lenis?.reset();
      syncSelection();
    }, options);
    reducedMotion.addEventListener('change', syncMotion, options);
    syncMotion();
    syncSelection();
  }

  start();
  window.addEventListener('pageshow', start);
  window.addEventListener('pagehide', () => {
    listeners?.abort();
    listeners = undefined;
    lenis?.destroy();
    lenis = undefined;
  });
})();
