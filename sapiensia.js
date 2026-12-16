{
const r=document.documentElement;
r.classList.remove('no-js');
let t=null;try{t=localStorage.getItem('tema')}catch(e){}
if(t==='dark'||t==='light')r.dataset.theme=t;
const tg=document.getElementById('tema');
if(tg)tg.addEventListener('click',()=>{
  const osc=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=osc?'light':'dark';
  try{localStorage.setItem('tema',r.dataset.theme)}catch(e){}
  vids();
});
function vids(){const dk=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
document.querySelectorAll('video[data-dark]').forEach(v=>{const s=dk?v.dataset.dark:v.dataset.light;if(v.dataset.cur===s)return;const t=v.currentTime,on=!v.paused;v.dataset.cur=s;v.poster=dk?v.dataset.posterDark:v.dataset.posterLight;v.src=s;if(t)v.addEventListener('loadedmetadata',()=>{v.currentTime=t;if(on)v.play().catch(()=>{})},{once:true})})}
vids();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',vids)}catch(e){}
const mb=document.getElementById('menu'),nav=document.getElementById('nav');
if(mb)mb.addEventListener('click',()=>{const a=nav.classList.toggle('abierto');mb.setAttribute('aria-expanded',a)});
const hero=document.querySelector('[data-hero]'),fija=document.getElementById('fija');
if(hero&&fija){document.body.classList.add('con-fija');const io=new IntersectionObserver(([e])=>fija.classList.toggle('ver',!e.isIntersecting));io.observe(hero)}
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ro.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rev').forEach(el=>ro.observe(el));
document.querySelectorAll('[data-periodo]').forEach(b=>b.addEventListener('click',()=>{
  const p=b.dataset.periodo;
  document.querySelectorAll('[data-periodo]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('[data-mes],[data-ano]').forEach(x=>x.hidden=(p==='mes')!==x.hasAttribute('data-mes'));
}));
const f=document.getElementById('form-llamada');
if(f)f.addEventListener('submit',ev=>{
  const err=f.querySelector('.err');err.textContent='';
  const inv=[...f.querySelectorAll('[required]')].filter(i=>i.type==='checkbox'?!i.checked:!i.value.trim()||!i.checkValidity());
  if(inv.length){ev.preventDefault();err.textContent=(r.lang==='en'?'Please check these fields: ':'Revisa los campos marcados: ')+inv.map(i=>i.dataset.nombre).join(', ')+'.';inv[0].focus();inv.forEach(i=>i.setAttribute('aria-invalid','true'))}
});
}
