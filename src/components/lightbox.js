const items = document.querySelectorAll('.portfolio-item');
const lightbox = document.getElementById('lightbox');
const lbImg = document.querySelector('.lightbox-img');
const lbClose = document.querySelector('.lightbox-close');

function open(src, alt){
  if(!lightbox) return;
  lbImg.src = src;
  lbImg.alt = alt || '';
  lightbox.setAttribute('aria-hidden','false');
}

function close(){
  if(!lightbox) return;
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src = '';
}

items.forEach(btn =>{
  btn.addEventListener('click', ()=>{
    const src = btn.getAttribute('data-src') || btn.querySelector('img')?.src;
    const alt = btn.querySelector('img')?.alt || '';
    open(src, alt);
  })
})

lbClose?.addEventListener('click', close);
lightbox?.addEventListener('click', (e)=>{ if(e.target === lightbox) close(); });

document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });

export {};
