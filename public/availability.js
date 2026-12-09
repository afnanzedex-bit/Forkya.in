// Bowls that are out of stock right now.
// A bowl listed here is removed from every page before anything is drawn: menu, home,
// questionnaire picks, plans compare, meal plan calendar and picker. Its details stay in data.js.
//
//   To take a bowl off:  add its "id" from data.js, e.g. 'quinoa_club'.
//   To bring it back:    delete its line.
//
// Loaded after data.js and before engine.js / main.js. data.js itself is never changed.
window.FORKYA_UNAVAILABLE = [
  'quinoa_club', // Quinoa Club: out of stock since 9 Dec 2026
];

(function () {
  const D = window.FORKYA_DATA, off = new Set(window.FORKYA_UNAVAILABLE || []);
  window.FORKYA_REMOVED = [];
  if (!D || !off.size) return;
  const keep = D.products.filter(p => !off.has(p.id));
  if (!keep.length) { console.warn('availability.js: every bowl is listed as unavailable; ignoring the list.'); return; }

  window.FORKYA_REMOVED = D.products.filter(p => off.has(p.id)).map(p => ({ id: p.id, no: p.no, name: p.name }));
  D.products = keep;
  D.menu.categories.forEach(c => { c.items = c.items.filter(id => !off.has(id)); });
  D.menu.categories = D.menu.categories.filter(c => c.items.length);

  // Home page: bowl count and the decorative hero bowls (scripts run at the end of <body>, so the markup exists).
  document.querySelectorAll('[data-bowls]').forEach(el => {
    el.textContent = keep.length;
    if (el.dataset.n) el.dataset.n = keep.length;
  });
  const file = p => `img/${p.no}_${p.name.toLowerCase().replace(/ /g, '_')}.webp`;
  const heroImgs = [...document.querySelectorAll('.hero .bowl img')];
  const shown = new Set(heroImgs.map(i => i.getAttribute('src')));
  const spare = keep.map(file).filter(f => !shown.has(f));
  heroImgs.forEach(i => {
    if (window.FORKYA_REMOVED.some(p => file(p) === i.getAttribute('src')) && spare.length) i.src = spare.shift();
  });
})();
