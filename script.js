const $=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
// fotos + skeleton
$('.foto').forEach(f=>{if(!f.dataset.img)return;const i=new Image;i.alt=f.dataset.alt;f.classList.add('load');
i.onload=()=>{f.classList.remove('load');f.classList.add('ok')};i.onerror=()=>{f.classList.remove('load');i.remove()};i.src=IMGS[f.dataset.img];f.append(i)});
// menu
const m=document.querySelector('#menu'),nav=document.querySelector('#nav'),menu=o=>{nav.classList.toggle('aberto',o);m.setAttribute('aria-expanded',o)};
m.onclick=()=>menu(!nav.classList.contains('aberto'));nav.onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
// entradas e contadores
function count(el){const n=+el.dataset.count,from=n>100?n-60:0,t0=performance.now();(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/1200));el.textContent=Math.round(from+(n-from)*p);if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.dataset.count?calm||count(t):t.classList.add('in')}),{threshold:.15});
$('.up,.fade,[data-count]').forEach(e=>io.observe(e));
// texto preenchido na rolagem
const p=document.querySelector('.fill');if(!calm){p.textContent='';}
if(!calm){const words="Um relógio não guarda as horas. Guarda o instante em que você decidiu, chegou, partiu ou recomeçou. Desde 1987, construímos cada peça para atravessar mais de uma vida.".split(' ').map(w=>{const s=document.createElement('span');s.textContent=w+' ';p.append(s);return s});
const fill=()=>{const r=p.getBoundingClientRect(),k=(innerHeight*.85-r.top)/(r.height+innerHeight*.3);words.forEach((s,i)=>s.style.opacity=i/words.length<k?1:.18)};addEventListener('scroll',fill,{passive:true});fill()}
// filtros com FLIP
const items=$('.grid li'),btns=$('[data-f]');
function filtrar(f){const a=new Map(items.map(li=>[li,li.hidden?null:li.getBoundingClientRect()]));
btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));items.forEach(li=>li.hidden=f!=='all'&&li.dataset.c!==f);
if(!calm)items.filter(li=>!li.hidden).forEach(li=>{const o=a.get(li),n=li.getBoundingClientRect();li.animate(o?[{transform:`translate(${o.left-n.left}px,${o.top-n.top}px)`},{transform:'none'}]:[{opacity:0},{opacity:1}],{duration:350,easing:'ease-out'})})}
btns.forEach(b=>b.onclick=()=>filtrar(b.dataset.f));$('[data-go]').forEach(a=>a.addEventListener('click',()=>filtrar(a.dataset.go)));
// sanfona
$('.faq button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.parentElement.nextElementSibling.classList.toggle('open',o)});
// arraste com inércia (mouse; no toque a rolagem nativa já desacelera)
const r=document.querySelector('.rail');let down=false,x=0,v=0,raf;
r.onpointerdown=e=>{if(e.pointerType!=='mouse')return;down=true;x=e.clientX;v=0;cancelAnimationFrame(raf);r.setPointerCapture(e.pointerId)};
r.onpointermove=e=>{if(!down)return;v=x-e.clientX;x=e.clientX;r.scrollLeft+=v};
r.onpointerup=r.onpointercancel=()=>{if(!down)return;down=false;if(!calm)(function g(){r.scrollLeft+=v;v*=.93;if(Math.abs(v)>.5)raf=requestAnimationFrame(g)})()};
// duplica a esteira para o laço
const q=document.querySelector('.marquee>div');q.append(...[...q.children].map(c=>c.cloneNode(true)));
