// Menu burger, en-tête plein au défilement, pré-sélection du circuit, apparition des blocs
const header=document.querySelector('.top'),burger=document.querySelector('.top__burger'),nav=document.getElementById('menu');
const setMenu=open=>{burger.setAttribute('aria-expanded',open);nav.classList.toggle('is-open',open);document.body.style.overflow=open?'hidden':''};
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const onScroll=()=>header.classList.toggle('is-solid',scrollY>60);onScroll();addEventListener('scroll',onScroll,{passive:true});
document.querySelectorAll('[data-circuit]').forEach(b=>b.addEventListener('click',()=>{const r=document.querySelector(`input[value="${b.dataset.circuit}"]`);if(r)r.checked=true}));
document.querySelector('.form').addEventListener('submit',e=>{e.preventDefault();e.target.querySelector('.form__ok').hidden=false;e.target.querySelector('button').disabled=true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.poster,.voyage li,.trio li,.garanties li,.avis blockquote,.form').forEach(el=>{el.classList.add('reveal');io.observe(el)});
