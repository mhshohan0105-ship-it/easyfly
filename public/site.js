document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Sections and cards rise in once, when they come into view.
  const seen = new IntersectionObserver(es => { let n = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.animationDelay = n++ * 70 + 'ms'; e.target.classList.add('in'); seen.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  $('.rise,.grid li').forEach(e => seen.observe(e));

  // The hero photo drifts a little slower than the page.
  const drift = $('[data-drift]')[0];
  if (drift && !calm) { let busy; addEventListener('scroll', () => { if (!busy) busy = requestAnimationFrame(() => { busy = 0; if (scrollY < innerHeight * 1.3) drift.style.transform = `translateY(${scrollY * .22}px)`; }); }, { passive: true }); }

  // Arrows for the picture row.
  const row = $('.row')[0], go = $('[data-go]');
  if (row) {
    const sync = () => { const max = row.scrollWidth - row.clientWidth; go[0].disabled = row.scrollLeft < 8; go[1].disabled = row.scrollLeft > max - 8; go[0].parentNode.hidden = max < 8; };
    go.forEach(b => b.addEventListener('click', () => row.scrollBy({ left: b.dataset.go * row.clientWidth * .6, behavior: calm ? 'auto' : 'smooth' })));
    row.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  }

  // Feedback form: sent in the background, so the page stays where it is.
  const fb = $('[data-feedback]')[0];
  if (fb) fb.addEventListener('submit', async e => {
    e.preventDefault(); const b = fb.querySelector('button'), told = fb.querySelector('.told'); b.disabled = true; told.textContent = ''; told.className = 'told';
    let r; try { r = await fetch('/feedback', { method: 'POST', headers: { 'X-EasyFly': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(fb))) }); } catch {}
    b.disabled = false; const ok = r && r.ok; told.textContent = ok ? fb.dataset.ok : r && r.status === 429 ? fb.dataset.many : fb.dataset.err; told.classList.add(ok ? 'yes' : 'no'); if (ok) fb.reset();
  });

  const burger = $('.burger')[0], set = on => { root.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); }, close = () => set(false);
  burger.addEventListener('click', () => set(!root.classList.contains('open')));
  $('#menu a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});
