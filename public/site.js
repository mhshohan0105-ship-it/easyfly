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

  // Package tabs. The menu links use the same filter.
  const tabs = $('[data-tab]');
  const show = type => { if (!tabs.some(b => b.dataset.tab === type)) type = 'all'; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === type)); $('.grid li').forEach(li => { li.hidden = type !== 'all' && li.dataset.type !== type; li.classList.remove('in'); if (!li.hidden) { seen.unobserve(li); seen.observe(li); } });
    history.replaceState(null, '', location.pathname + (type === 'all' ? '' : '?type=' + type)); };
  if (tabs.length) {
    tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
    const asked = new URLSearchParams(location.search).get('type'), hash = location.hash; if (asked) { show(asked); if (hash === '#packages') document.getElementById('packages').scrollIntoView(); }
    $('nav [data-type]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); close(); show(a.dataset.type); document.getElementById('packages').scrollIntoView(); }));
  }

  const burger = $('.burger')[0], set = on => { root.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); }, close = () => set(false);
  burger.addEventListener('click', () => set(!root.classList.contains('open')));
  $('#menu a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});
