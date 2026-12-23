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

// filmy grają tylko wtedy, gdy są na ekranie; przycisk zatrzymuje je na stałe
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.film').forEach(f => {
  const v = f.querySelector('video'), p = f.querySelector('.pauza');
  let stop = spokojnie;
  const opis = () => p.textContent = stop ? 'Odtwórz' : 'Zatrzymaj';
  const graj = () => v.play().catch(() => {});
  let widac = false;
  new IntersectionObserver(([e]) => { widac = e.isIntersecting; widac && !stop ? graj() : v.pause(); }, { threshold: .15 }).observe(f);
  p.onclick = () => { stop = !stop; opis(); stop ? v.pause() : graj(); };
  opis();
});
