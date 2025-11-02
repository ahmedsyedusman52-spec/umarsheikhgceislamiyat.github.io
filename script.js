// mobile nav
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('mobileMenu');
btn.addEventListener('click', ()=> menu.classList.toggle('hidden'));

// current year
document.getElementById('year').textContent = new Date().getFullYear();

// optional: smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      if(!menu.classList.contains('hidden')) menu.classList.add('hidden'); // close mobile
    }
  });
});
