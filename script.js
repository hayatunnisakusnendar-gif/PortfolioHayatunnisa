// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Typing effect (edit the words here)
const words = ['Event Crew', 'MC & Registration Staff', 'Liaison Officer', 'Graphic Designer'];
const t = document.getElementById('typed'); let w = 0, c = 0, del = false;
(function type() {
  const s = words[w]; t.textContent = s.slice(0, c);
  if (!del && c === s.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1; setTimeout(type, del ? 45 : 90);
})();

// Scroll progress + active nav link
const links = [...document.querySelectorAll('#menu a')];
addEventListener('scroll', () => {
  const h = document.documentElement;
  document.getElementById('progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
  links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
});

// Mobile menu + theme toggle
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
links.forEach(a => a.onclick = () => menu.classList.remove('open'));
const tb = document.getElementById('theme');
tb.onclick = () => {
  const d = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = d ? '' : 'dark'; tb.textContent = d ? '🌙' : '☀️';
};

// Event filter
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  document.querySelectorAll('.ecard').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.role !== b.dataset.f));
});

// 3D coverflow carousels
document.querySelectorAll('.cf').forEach(cf => {
  const items = [...cf.querySelectorAll('.cf-item')]; let cur = Math.floor(items.length / 2);
  const gap = innerWidth < 700 ? 120 : 230;
  const render = () => items.forEach((it, i) => {
    const o = i - cur, a = Math.abs(o);
    it.style.transform = `translateX(${o * gap}px) translateZ(${-a * 140}px) rotateY(${o * -38}deg) scale(${1 - a * .06})`;
    it.style.zIndex = 10 - a; it.style.opacity = a > 2 ? 0 : 1 - a * .22; it.style.filter = a ? 'brightness(.85)' : 'none';
  });
  const go = n => { cur = (n + items.length) % items.length; render(); };
  cf.querySelector('.prev').onclick = () => go(cur - 1); cf.querySelector('.next').onclick = () => go(cur + 1);
  items.forEach((it, i) => it.onclick = () => go(i));
  let x0 = null; cf.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  cf.addEventListener('touchend', e => { if (x0 !== null) { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); x0 = null; } });
  render();
});

// ===== Video di carousel: aktifkan hanya yang di tengah, pause yang lain =====
document.querySelectorAll('.cf').forEach(cf => {
  const items = [...cf.querySelectorAll('.cf-item')];
  const sync = () => items.forEach(it => {
    const on = it.style.zIndex === '10';
    it.classList.toggle('active', on);
    const v = it.querySelector('video');
    if (v && !on) v.pause();
  });
  ['click', 'touchend'].forEach(ev => cf.addEventListener(ev, () => setTimeout(sync, 80)));
  setTimeout(sync, 100);
});