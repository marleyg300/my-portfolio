
// Main JS: smooth scroll, simple page transitions, scroll reveal
document.documentElement.style.scrollBehavior = 'smooth';

// Progress bar
(function(){
  const progress = document.querySelector('.progress');
  if(!progress) return;
  const update = ()=>{
    const h = document.documentElement;
    const percent = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100 || 0;
    progress.style.width = percent + '%';
  };
  document.addEventListener('scroll', update, {passive:true});
  update();
})();

// Simple link fade transition before navigation
(function(){
  const links = document.querySelectorAll('a[data-transition]');
  links.forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(!href || href.startsWith('#') || a.target === '_blank') return;
      e.preventDefault();
      document.body.classList.add('page-exit-active');
      setTimeout(()=> window.location = href, 380);
    });
  });
})();


// Scroll reveal using IntersectionObserver — only runs on home page (index.html or /)
(function(){
  const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '';
  if(!isHome) return;
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  items.forEach(i=> io.observe(i));
})();  
// Small hover tilt for images
(function(){
  const images = document.querySelectorAll('.tilt');
  imgs.forEach(img=>{
    img.addEventListener('mousemove', e=>{
      const r = img.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width - 0.5;
      const y = (e.clientY - r.top)/r.height - 0.5;
      img.style.transform = `perspective(900px) rotateX(${ -y * 6 }deg) rotateY(${ x * 8 }deg) scale(1.03)`;
    });
    img.addEventListener('mouseleave', ()=> img.style.transform = 'none');
  });
})();
