const $ = s => document.querySelector(s);
const szuflada = $('.szuflada'), podglad = $('.podglad');
$('.menu').onclick = () => szuflada.showModal();
szuflada.onclick = e => { if (e.target.closest('a,button')) szuflada.close(); };

if (podglad) {
  document.querySelectorAll('.kafle button').forEach(b => b.onclick = () => {
    const z = b.firstElementChild, p = podglad.querySelector('img');
    p.src = z.src; p.alt = z.alt; podglad.showModal();
  });
  podglad.onclick = () => podglad.close();
}

// filmy grają tylko wtedy, gdy są na ekranie
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const oko = new IntersectionObserver(w => w.forEach(e => {
    e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause();
  }), { threshold: .15 });
  document.querySelectorAll('.film video').forEach(v => oko.observe(v));
}
