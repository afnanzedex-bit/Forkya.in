// Menu, prices and the 7-question "Find your bowl" questionnaire.
// The data (data.js: FORKYA_DATA) and the rules (engine.js: ForkyaEngine) are copied unchanged from the
// FORKYA_Website final page. This file only draws them in the site's own look.
const D = window.FORKYA_DATA, E = window.ForkyaEngine(D);
const byId = id => D.products.find(p => p.id === id);
const BADGE = { 'FORKYA HOUSE FAVOURITE': 'House favourite', 'PCOS-CONSCIOUS OPTION': 'PCOS-conscious option', CORE: 'Core' };
// [no, name, product, description, price, veg, badge, kcal, protein, carbs, fat, fibre, mrp, id]
const MENU = D.menu.categories.map(c => [c.number, c.title, c.items.map(byId).map(p => {
  const n = p.standard.nutrition;
  return [p.no, p.name, p.product, p.description, p.price, p.type === 'VEG' ? 1 : 0, BADGE[p.badge] || '', n.kcal, n.protein, n.carbs, n.fat, n.fibre, p.mrp, p.id];
})]);
const PCOS_NOTE = 'A thoughtfully balanced choice for anyone mindful of what they eat. Not intended to treat, prevent or cure any medical condition.';
const wa = t => 'https://wa.me/917012169990?text=' + encodeURIComponent(t);
const img = (no, name) => `img/${no}_${name.toLowerCase().replace(/ /g, '_')}.webp`;
const arrow = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rs = n => '₹' + Number(n).toLocaleString('en-IN');
// Price display from the final version: MRP struck through, current price in bold.
const priceTag = (price, mrp) => (mrp > price ? `<s class="mrp"><span class="sr">MRP </span>${rs(mrp)}</s>` : '') + rs(price);
const r0 = Math.round;
const nutriHTML = n => `<span><b>${r0(n.kcal)}</b> kcal</span><span><b>${r0(n.protein)}g</b> protein</span><span><b>${r0(n.carbs)}g</b> carbs</span><span><b>${r0(n.fat)}g</b> fat</span><span><b>${r0(n.fibre)}g</b> fibre</span>`;
const nutLis = n => `<li><b>${r0(n.kcal)}</b>kcal</li><li><b>${r0(n.protein)}g</b>protein</li><li><b>${r0(n.carbs)}g</b>carbs</li><li><b>${r0(n.fat)}g</b>fat</li><li><b>${r0(n.fibre)}g</b>fibre</li>`;
const fmtLong = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const todayISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const store = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
// Toasts use the popover top layer so they show above an open dialog.
const toast = msg => {
  $$('.toast').forEach(o => o.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  if (t.showPopover) t.popover = 'manual';
  document.body.append(t); t.showPopover?.();
  setTimeout(() => t.remove(), 3200);
};

// Questionnaire answers are kept in this browser (like the cart), so the version follows the customer between pages.
const QKEYS = ['goal', 'activity', 'workout', 'diet', 'allergy', 'spice', 'focus'];
const optLabel = (q, v) => (D.questionnaire[q].options.find(o => o.value === v) || {}).label || '';
const quizComplete = A => !!A && QKEYS.every(k => {
  const v = A[k], opts = D.questionnaire[k].options;
  return k === 'focus' ? Array.isArray(v) && v.length && v.every(x => opts.some(o => o.value === x)) : opts.some(o => o.value === v);
}) && !(A.allergy === 'yes' && !(A.avoidOther || '').trim()) && (!A.version || !!D.profiles[A.version]);
const quiz = { answers: store.get('fk-quiz') || {}, result: null };
if (quizComplete(quiz.answers)) quiz.result = E.recommend(quiz.answers); else quiz.answers = {};
const describeAvoid = A => A.allergy === 'yes' && (A.avoidOther || '').trim() ? A.avoidOther.trim() : 'No allergies';
const focusLabel = A => (A.focus || []).map(v => optLabel('focus', v)).join(', ');
const verLabel = () => D.profiles[quiz.result.profileKey].label;
const fits = id => !quiz.result || quiz.result.eligible.some(p => p.id === id);
const verNut = p => { if (!quiz.result) return p.standard.nutrition; const r = E.nutritionFor(p, quiz.result.profileKey); return r.nutrition || r.standardRef.nutrition; };
const PRIORITY_LABEL = { protein: 'higher protein', fibre: 'higher fibre', lowcal: 'lower calories', fatloss: 'protein and fibre per calorie', balanced: 'balanced nutrition' };

$$('a.wa').forEach(a => a.href = wa("Hi FORKYA! I'd like to place an order."));

// Home: menu glance cards.
const glance = $('#glance');
if (glance) glance.innerHTML = MENU.flatMap(c => c[2]).map(([no, name, prod, , price, , , , , , , , mrp]) =>
  `<article class="gcard" data-no="${no}" tabindex="0" aria-label="${name}, details"><span class="gno">${no}</span><img class="gbowl" src="${img(no, name)}" alt="" loading="lazy">
    <h3>${name}</h3><p>${prod}</p><div class="gbuy"><span class="gprice">${priceTag(price, mrp)}</span><span class="qty" data-no="${no}"></span></div></article>`).join('') +
  `<a class="gcard more" href="menu.html"><h3 class="display">Full menu</h3><span class="dot">${arrow}</span></a>`;

// Menu page: detailed rows. Nutrition and the version tags change once the questionnaire is answered.
const dishes = $('#dishes');
if (dishes) dishes.innerHTML = MENU.map(([n, title, items]) =>
  `<div class="cat" data-cat="${n}"><span class="kicker">${n}</span><h2>${title}</h2></div>` +
  items.map(([no, name, prod, desc, price, veg, badge, , , , , , mrp, id]) =>
    `<article class="dish" id="d${no}" data-veg="${veg}" data-no="${no}" data-id="${id}" data-cat="${n}" tabindex="0" aria-label="${name}, details">
      <img class="thumb" src="${img(no, name)}" alt="" loading="lazy">
      <span class="no">${no}</span>
      <span>
        <span class="name">${name}${badge ? `<span class="bdg">${badge}</span>` : ''}</span>
        <span class="meta"><i class="${veg ? 'v' : 'nv'}" title="${veg ? 'Veg' : 'Non-veg'}"></i>${prod}</span>
        <span class="desc" style="display:block">${desc}</span>
        <span class="vtags" data-vtags></span>
        <span class="nutri" data-nutri>${nutriHTML(verNut(byId(id)))}</span>
        ${badge.startsWith('PCOS') ? `<span class="note" style="display:block">${PCOS_NOTE}</span>` : ''}
      </span>
      <span class="price">${priceTag(price, mrp)}</span>
      <span class="qty" data-no="${no}"></span>
    </article>`).join('')).join('');

$$('.chip').forEach(b => b.addEventListener('click', () => {
  $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
  $$('.dish').forEach(d => d.classList.toggle('hidden', b.dataset.f !== 'all' && d.dataset.veg !== b.dataset.f));
  window.ScrollTrigger?.refresh();
}));

// Cart: kept in localStorage, sent to WhatsApp as one order message.
const cartUI = $('#cart');
if (cartUI) {
  const DISH = Object.fromEntries(MENU.flatMap(c => c[2]).map(d => [d[0], d]));
  const MAXQ = D.singleOrder.maxQtyPerItem;
  let cart = {}; try { cart = JSON.parse(localStorage.getItem('fk-cart')) || {}; } catch {}
  // A bowl saved in the cart on an earlier visit may now be unavailable (availability.js): drop it and say so.
  const gone = Object.keys(cart).filter(no => !DISH[no]);
  if (gone.length) {
    gone.forEach(no => delete cart[no]);
    store.set('fk-cart', Object.keys(cart).length ? cart : null);
    const names = gone.map(no => (window.FORKYA_REMOVED || []).find(p => p.no === no)).filter(Boolean).map(p => p.name);
    if (names.length) setTimeout(() => toast(`${names.join(', ')} ${names.length > 1 ? 'are' : 'is'} currently unavailable and ${names.length > 1 ? 'were' : 'was'} removed from your cart.`), 600);
  }
  const lines = () => Object.entries(cart).filter(([no]) => DISH[no]).map(([no, q]) => ({ no, q, name: DISH[no][1], price: DISH[no][4], mrp: DISH[no][12], id: DISH[no][13] }));
  const total = () => lines().reduce((t, l) => t + l.q * l.price, 0);
  const mrpTotal = () => lines().reduce((t, l) => t + l.q * l.mrp, 0);
  const outReason = id => { const x = quiz.result.excluded.find(e => e.product.id === id); return 'Doesn’t match your answers: ' + (x ? x.reasons.join(', ').toLowerCase() : 'excluded'); };
  const stepper = (no, q) => q
    ? `<button type="button" data-d="-1" data-no="${no}" aria-label="Remove one">−</button><b>${q}</b><button type="button" data-d="1" data-no="${no}" aria-label="Add one">+</button>`
    : `<button type="button" class="add" data-d="1" data-no="${no}">Add +</button>`;
  const render = () => {
    localStorage.setItem('fk-cart', JSON.stringify(cart));
    $$('.qty[data-no]').forEach(el => el.innerHTML = stepper(el.dataset.no, cart[el.dataset.no] || 0));
    const L = lines(), n = L.reduce((t, l) => t + l.q, 0);
    $('.cartbar').classList.toggle('on', n > 0);
    $('.cartbar .cnt').textContent = `${n} item${n === 1 ? '' : 's'} · ${rs(total())}`;
    $('#cart .items').innerHTML = L.map(l => `<li><span>${l.name}<small><s>${rs(l.mrp)}</s> ${rs(l.price)} each</small>${fits(l.id) ? '' : `<small class="warnline">${esc(outReason(l.id))}</small>`}</span><span class="qty">${stepper(l.no, l.q)}</span><b>${rs(l.q * l.price)}</b></li>`).join('')
      || '<li class="empty">Your cart is empty.</li>';
    $('#cart .totals').hidden = !n;
    $('#cart .mrprow s').textContent = rs(mrpTotal());
    $('#cart .saverow span').textContent = '− ' + rs(mrpTotal() - total());
    $('#cart .sum b').textContent = rs(total());
    $('#cart .vline').innerHTML = quiz.result
      ? `<b>${esc(verLabel())} version</b> for all bowls · <button type="button" data-quiz>change</button>`
      : 'Want your bowls as a Standard, Fat Loss, Muscle Gain or Lean Protein version? <button type="button" data-quiz>Answer 7 quick questions</button>';
    $('#cart [type=submit]').disabled = !n;
    preview();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    const q = (cart[b.dataset.no] || 0) + +b.dataset.d;
    if (q > MAXQ) return;
    q > 0 ? cart[b.dataset.no] = q : delete cart[b.dataset.no];
    render();
  });
  const dateIn = cartUI.querySelector('[name=date]');
  const form = cartUI.querySelector('form'), sent = cartUI.querySelector('.sent');
  const showSent = on => { form.hidden = on; sent.hidden = !on; };
  const openCart = () => { const t = todayISO(); dateIn.min = t; if (!dateIn.value || dateIn.value < t) dateIn.value = t; showSent(false); render(); cartUI.showModal(); };
  $('.cartbar').addEventListener('click', openCart);
  $$('#cart .x').forEach(x => x.addEventListener('click', () => cartUI.close()));
  cartUI.addEventListener('click', e => { if (e.target === cartUI) cartUI.close(); });  // backdrop click
  $('#cart .locate').addEventListener('click', e => {
    const btn = e.currentTarget, f = cartUI.querySelector('[name=location]');
    if (!navigator.geolocation) return;
    btn.textContent = 'Locating…';
    navigator.geolocation.getCurrentPosition(
      p => { f.value = `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`; btn.textContent = 'Location added'; },
      () => { btn.textContent = 'Couldn’t get location, type it instead'; }, { enableHighAccuracy: true, timeout: 10000 });
  });
  const orderMessage = f => {
    const A = quiz.answers, R = quiz.result, when = f.date ? fmtLong(new Date(f.date + 'T12:00:00')) : '';
    return ['Hi FORKYA! New order:', '',
      ...lines().map((l, i) => `${i + 1}. ${l.name} x ${l.q} = ${rs(l.q * l.price)}`), '',
      `MRP: ${rs(mrpTotal())}`, `You save: ${rs(mrpTotal() - total())}`, `Total to pay: ${rs(total())}`, '',
      `For: ${f.meal}${when ? ', ' + when : ''}`,
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Location: ${f.location}`, `Address: ${f.address}`,
      ...(R ? ['', `Version: ${verLabel()}`, `Goal: ${optLabel('goal', A.goal)}`, `Food preference: ${optLabel('diet', A.diet)}`, `Allergies: ${describeAvoid(A)}`,
        `Spice: ${optLabel('spice', A.spice)}`, `Activity: ${optLabel('activity', A.activity)}, workout ${optLabel('workout', A.workout)}`, `Focus: ${focusLabel(A)}`,
        ...(R.flags.length ? ['⚠ ALLERGY / INGREDIENT CHECK REQUIRED.'] : [])] : []),
      ...((f.notes || '').trim() ? [`Allergies / notes: ${f.notes.trim()}`] : []),
      '', 'Please confirm. Thank you!'].join('\n');
  };
  // The preview is exactly the text that is sent to WhatsApp.
  const preview = () => { const p = cartUI.querySelector('.msgprev'); if (p) p.textContent = orderMessage(Object.fromEntries(new FormData(form))); };
  form.addEventListener('input', preview); form.addEventListener('change', preview);
  cartUI.querySelector('.copy').addEventListener('click', () => {
    const m = orderMessage(Object.fromEntries(new FormData(form)));
    (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(() => toast('Message copied'), () => toast('Select the preview text to copy it'));
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const url = wa(orderMessage(f));
    localStorage.setItem('fk-me', JSON.stringify({ name: f.name, phone: f.phone, location: f.location, address: f.address }));
    window.open(url, '_blank', 'noopener');
    // The cart is kept until the customer says the message was sent, so nothing is lost if WhatsApp didn't open.
    sent.querySelector('.again').href = url; showSent(true); cartUI.scrollTop = 0;
  });
  sent.querySelector('.done').addEventListener('click', () => { cart = {}; render(); cartUI.close(); toast('Thank you! FORKYA will confirm on WhatsApp.'); });
  sent.querySelector('.back').addEventListener('click', () => showSent(false));
  // Customer details are remembered in this browser for the next order.
  try { Object.entries(JSON.parse(localStorage.getItem('fk-me')) || {}).forEach(([k, v]) => form[k] && (form[k].value = v)); } catch {}

  // Dish detail popup. Once a version is chosen it shows that version's nutrition and ingredient grams.
  const pop = $('#dish');
  const ALLERGEN = { EGG: 'egg', MILK: 'milk / dairy', GLUTEN: 'gluten / wheat', SOY: 'soy' };
  const grams = (p, key) => {
    const std = p.standard.quantities, q = E.quantitiesFor(p, key); if (!std || !q) return '';
    const bal = key === 'BALANCED', al = E.productAllergens(p);
    const rows = p.ingredients.map(i => { const a = std[i], b = q[i], d = b - a;
      return `<tr><td>${esc(D.ingredients[i].name)}</td>${bal ? '' : `<td>${a} g</td>`}<td><b>${b} g</b></td>${bal ? '' : `<td class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d === 0 ? '–' : (d > 0 ? '+' : '') + d + ' g'}</td>`}</tr>`; }).join('');
    const head = bal ? '<tr><th>Ingredient</th><th>Per bowl</th></tr>' : `<tr><th>Ingredient</th><th>Standard</th><th>${esc(D.profiles[key].label)}</th><th>Change</th></tr>`;
    const sN = E.nutritionFor(p, 'BALANCED').nutrition, pN = E.nutritionFor(p, key).nutrition;
    const diff = bal || !sN || !pN ? '' : `<p class="small">vs standard: ${['kcal', 'protein', 'carbs', 'fat', 'fibre'].map(k => { const v = Math.round((pN[k] - sN[k]) * 10) / 10; return `${k === 'kcal' ? 'energy' : k} ${v > 0 ? '+' : ''}${v}${k === 'kcal' ? ' kcal' : ' g'}`; }).join(' · ')}</p>`;
    return `<table class="grams"><thead>${head}</thead><tbody>${rows}</tbody></table>${diff}
      <p class="small">Allergens from listed ingredients: ${al.length ? al.map(a => ALLERGEN[a]).join(', ') : 'none listed'}. Sauces, seasonings, the “fresh vegetables” mix and kitchen cross-contact are still to be verified. Draft values from typical ingredient data, not laboratory-verified.</p>`;
  };
  const openDish = (no, o = {}) => {
    const [, name, prod, desc, price, veg, badge, , , , , , mrp, id] = DISH[no], p = byId(id), R = quiz.result;
    pop.querySelector('.body').innerHTML = `
      <img src="${img(no, name)}" alt="${name}">
      <span class="kicker">${no}${badge ? ` · <span class="bdg">${badge}</span>` : ''}</span>
      <h2 class="display">${name}</h2>
      <p class="meta"><i class="${veg ? 'v' : 'nv'}"></i>${prod} · ${veg ? 'Veg' : 'Non-veg'}</p>
      <p class="desc">${desc}</p>
      ${R ? `<p class="vkick">${esc(verLabel())} version · per bowl</p>` : ''}
      <ul class="nut">${nutLis(verNut(p))}</ul>
      ${R ? grams(p, R.profileKey) : ''}
      ${R && !fits(id) ? `<p class="note warnline">${esc(outReason(id))}</p>` : ''}
      ${badge.startsWith('PCOS') ? `<p class="note">${PCOS_NOTE}</p>` : ''}
      <div class="buy"><span class="price">${priceTag(price, mrp)}</span>${o.plan ? '<span class="small">Price per meal</span>' : `<span class="qty" data-no="${no}"></span>`}</div>
      ${o.extra || ''}`;
    pop.querySelector('.tocart').hidden = !!o.plan;
    render(); pop.showModal();
  };
  const card = e => e.target.closest('.dish, .gcard[data-no], .rec[data-no]');
  document.addEventListener('click', e => { const d = card(e); if (d && !e.target.closest('[data-d]')) openDish(d.dataset.no); });
  document.addEventListener('keydown', e => { const d = card(e); if (d && e.target === d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDish(d.dataset.no); } });
  pop.querySelector('.x').addEventListener('click', () => pop.close());
  pop.addEventListener('click', e => { if (e.target === pop) pop.close(); });
  pop.querySelector('.tocart').addEventListener('click', () => { pop.close(); openCart(); });

  // ---------- "Find your bowl": result panel on the menu page ----------
  const personal = $('#personal');
  let skipped = false;
  const vpick = cur => `<div class="vpick" role="group" aria-label="Choose your bowl version">${D.profileOrder.map(k =>
    `<button type="button" class="v-${k.toLowerCase()}" data-ver="${k}" aria-pressed="${k === cur}"><b>${esc(D.profiles[k].label)}</b><small>${esc(D.profiles[k].tagline || '')}</small></button>`).join('')}</div>`;
  const recCard = (x, i) => `<article class="rec" data-no="${x.p.no}" tabindex="0" aria-label="${esc(x.p.name)}, details">
      <img src="${img(x.p.no, x.p.name)}" alt="" loading="lazy">
      <div><p class="rk">#${i + 1} match${x.p.houseFavourite ? ' · House favourite' : ''}</p><h3>${esc(x.p.name)}</h3><p class="prod">${esc(x.p.product)}</p>
        <ul class="why">${x.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div class="row"><span class="price">${priceTag(x.p.price, x.p.mrp)}</span><span class="qty" data-no="${x.p.no}"></span></div></article>`;
  const drawPersonal = () => {
    if (!personal) return;
    const R = quiz.result, A = quiz.answers;
    if (!R) {
      personal.innerHTML = skipped ? '' : `<div class="findbowl">
        <div><p class="kicker">Personalise your meal</p><h2 class="display">Find your bowl in ${QKEYS.length} quick taps</h2>
          <p>Tell us your goal, food preference and allergies. We’ll recommend bowls and prepare them as your Standard, Fat Loss, Muscle Gain or Lean Protein version.</p></div>
        <p class="fb-ctas"><button type="button" class="btn" data-quiz>Start <span class="dot">${arrow}</span></button><button type="button" class="linkbtn" data-skip>Skip, show the full menu</button></p></div>`;
      return;
    }
    const prof = D.profiles[R.profileKey];
    personal.innerHTML = `<p class="kicker">Your bowl version · tap to switch</p>${vpick(R.profileKey)}
      <div class="profban v-${R.profileKey.toLowerCase()}"><p class="kicker">Your bowl version</p><h2 class="display">${esc(prof.label)} version</h2>
        <p>${esc(prof.summary)} Ranked for ${R.priorities.map(k => PRIORITY_LABEL[k]).join(' + ')}.</p>
        <ul><li>${esc(optLabel('goal', A.goal))}</li><li>${esc(optLabel('diet', A.diet))}</li><li>Allergies: ${esc(describeAvoid(A))}</li><li>${esc(focusLabel(A))}</li></ul>
        <p class="acts"><button type="button" class="btn" data-quiz>Change answers <span class="dot">${arrow}</span></button><button type="button" class="linkbtn" data-clear>Clear answers, show the full menu</button></p></div>
      ${R.flags.length ? `<div class="warnbox"><b>FORKYA will confirm</b><ul>${R.flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
      ${R.eligible.length ? `<h3 class="toph">Top picks for you</h3><div class="recs">${R.top.map(recCard).join('')}</div>`
        : `<div class="warnbox"><b>No menu meals match all your answers.</b> Message us on WhatsApp and we’ll help.
            <p style="margin-top:14px"><a class="btn" href="${wa("Hi FORKYA! None of the menu bowls fit my answers. Allergies: " + describeAvoid(A) + '. Food preference: ' + optLabel('diet', A.diet) + '.')}" target="_blank" rel="noopener">Ask FORKYA on WhatsApp <span class="dot">${arrow}</span></a></p></div>`}
      ${R.excluded.length ? `<p class="hidnote">${R.excluded.length} bowl${R.excluded.length > 1 ? 's' : ''} hidden because of your answers: ${R.excluded.map(x => esc(x.product.name)).join(', ')}.</p>` : ''}
      <p class="hidnote">Recommendations are based on the information you gave us and are not medical or dietetic advice. Same price for every version.</p>`;
  };
  const applyResult = init => {
    const R = quiz.result, top = R ? R.top.map(x => x.p.id) : [];
    $$('.dish[data-id]').forEach(el => {
      const p = byId(el.dataset.id);
      el.classList.toggle('out', !fits(p.id));
      el.querySelector('[data-nutri]').innerHTML = nutriHTML(verNut(p));
      el.querySelector('[data-vtags]').innerHTML = R ? (top.includes(p.id) ? '<span class="vtag top">Top match</span>' : '') + `<span class="vtag">${esc(verLabel())} version</span>` : '';
    });
    $$('.cat[data-cat]').forEach(c => c.classList.toggle('out', !$$(`.dish[data-cat="${c.dataset.cat}"]:not(.out)`).length));
    drawPersonal(); render();
    if (!init) window.ScrollTrigger?.refresh();
  };
  const scrollToEl = el => window.fkScroll ? window.fkScroll(el) : el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-quiz], [data-ver], [data-clear], [data-skip]'); if (!t) return;
    if (t.dataset.ver) {
      quiz.answers.version = t.dataset.ver; store.set('fk-quiz', quiz.answers); quiz.result = E.recommend(quiz.answers);
      applyResult(); toast(`${D.profiles[t.dataset.ver].label} version`);
    } else if (t.hasAttribute('data-clear')) { quiz.answers = {}; quiz.result = null; store.set('fk-quiz', null); applyResult(); }
    else if (t.hasAttribute('data-skip')) { skipped = true; drawPersonal(); window.ScrollTrigger?.refresh(); }
    else openQuiz({ fromCart: !!t.closest('#cart') });
  });

  // ---------- "Find your bowl": the 7 questions, one per screen ----------
  const ICONS = {
    flame: '<path d="M12 3c1 3 4 4.5 4 8.5A4 4 0 0 1 8 12c0-1.5.7-2.5 1.5-3.3C9.6 10 10.5 11 11.5 11 11 8 12 5.5 12 3z"/><path d="M6.5 14.5A5.5 5.5 0 0 0 17.5 15"/>',
    dumbbell: '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>',
    bolt: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
    chicken: '<path d="M15 4a5 5 0 0 1 0 10l-5 5-3-3 5-5a5 5 0 0 1 3-7z"/><path d="M7 16l-3 3"/>',
    egg: '<path d="M12 3c3.5 0 6 5.5 6 10a6 6 0 0 1-12 0c0-4.5 2.5-10 6-10z"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 10c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/>',
    sofa: '<path d="M4 11V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 17v2M18 17v2"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M11 21l2-6-2.5-2.5L12 8l3 3 3 1"/><path d="M9.5 12.5 8 16H5"/>',
    run: '<circle cx="15" cy="4.5" r="1.8"/><path d="M5 20l4-4 3 1 2-5 3 3h3"/><path d="M8 11l3-3 3 1"/>',
    chili: '<path d="M7 20c6 0 12-5 12-12 0-1.5-1-2-2-1.5C16 9 13 12 7 14c-3 1-3 6 0 6z"/><path d="M18 6c0-1.5 1-2.5 2-2.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', alert: '<path d="M12 4 3 20h18z"/><path d="M12 10v4M12 17v.5"/>',
    feather: '<path d="M20 4C12 4 6 9 6 18l-2 2"/><path d="M6 18c6 0 11-4 14-14"/><path d="M9 13h6"/>',
    scale: '<path d="M12 4v16M5 8h14M5 8l-2 6a3 3 0 0 0 4 0zM19 8l-2 6a3 3 0 0 0 4 0z"/>', smile: '<circle cx="12" cy="12" r="8"/><path d="M8.5 14a4 4 0 0 0 7 0M9 10h.01M15 10h.01"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ''}</svg>`;
  const QZ = document.createElement('dialog');
  QZ.id = 'quiz'; QZ.setAttribute('aria-label', 'Find your bowl'); QZ.setAttribute('data-lenis-prevent', '');
  QZ.innerHTML = `<div class="qz-top"><button type="button" class="qz-back" aria-label="Back">←</button><div class="qz-prog" aria-hidden="true">${QKEYS.map(() => '<i></i>').join('')}</div><button type="button" class="qz-x" aria-label="Close">×</button></div>
    <form class="qz-form" novalidate></form>
    <div class="qz-foot"><button type="button" class="btn qz-next"><span class="lbl">Next</span><span class="dot">${arrow}</span></button></div>
    <div class="qz-an" role="status" hidden></div>`;
  document.body.append(QZ);
  const qf = QZ.querySelector('.qz-form');
  let draft = {}, qi = 0, qOpts = {}, viaPointer = false, advT;
  const chips = () => {
    const out = QKEYS.slice(0, qi).map((k, i) => {
      const v = draft[k]; if (v == null || (Array.isArray(v) && !v.length)) return '';
      const lab = Array.isArray(v) ? v.map(x => optLabel(k, x)).join(', ') : k === 'allergy' && v === 'yes' ? 'Allergy: ' + (draft.avoidOther || '') : k === 'workout' ? 'Workout ' + optLabel(k, v) : optLabel(k, v);
      return `<button type="button" class="achip" data-jump="${i}" title="Change this answer">${esc(lab)}</button>`;
    }).join('');
    return out ? `<div class="achips">${out}</div>` : '';
  };
  const drawQuiz = () => {
    const k = QKEYS[qi], q = D.questionnaire[k], multi = q.type === 'multi', cur = draft[k];
    QZ.querySelectorAll('.qz-prog i').forEach((el, i) => el.className = i < qi ? 'dn' : i === qi ? 'on' : '');
    const tile = o => {
      const on = multi ? (cur || []).includes(o.value) : cur === o.value;
      const ic = o.badge ? `<span class="ic num">${esc(o.badge)}</span>` : o.chili ? `<span class="ic chili">${icon('chili').repeat(o.chili)}</span>` : `<span class="ic">${icon(o.icon)}</span>`;
      return `<div class="tile"><input type="${multi ? 'checkbox' : 'radio'}" name="${k}" id="q-${k}-${o.value}" value="${o.value}"${on ? ' checked' : ''}><label for="q-${k}-${o.value}">${ic}<span class="tl"><b>${esc(o.label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span><span class="tk"></span></label></div>`;
    };
    qf.innerHTML = `${qOpts.kicker ? `<p class="kicker qz-plan">${esc(qOpts.kicker)}</p>` : ''}${qi === 0 ? `<div class="qz-intro"><h2 class="display">Let’s build your bowl profile</h2><p>${QKEYS.length} quick taps, about 30 seconds. We use your answers only to recommend bowls and prepare your order.</p></div>` : ''}
      <p class="kicker qz-count">Question ${qi + 1} of ${QKEYS.length} <span>· ${Math.round(qi / QKEYS.length * 100)}% done</span></p>
      ${chips()}
      <fieldset class="q" tabindex="-1"><legend class="display">${esc(q.label)}</legend>${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ''}
        <div class="tiles t-${k}">${q.options.map(tile).join('')}</div>
        ${k === 'allergy' ? `<label class="qz-field"${draft.allergy === 'yes' ? '' : ' hidden'}>${esc(q.detail.label)}<input name="avoidOther" maxlength="${q.detail.maxLength}" placeholder="${esc(q.detail.placeholder)}" value="${esc(draft.avoidOther || '')}"><small>We’ll hide bowls that contain these, and confirm with you on WhatsApp.</small></label>` : ''}
        <p class="qz-err" hidden></p></fieldset>`;
    QZ.querySelector('.qz-next .lbl').textContent = qi === QKEYS.length - 1 ? 'Show my bowls' : 'Next';
  };
  const validate = () => {
    const k = QKEYS[qi], err = qf.querySelector('.qz-err'); let msg = '';
    if (k === 'focus' ? !(draft.focus || []).length : !draft[k]) msg = k === 'focus' ? 'Pick at least one.' : 'Please choose one option.';
    else if (k === 'allergy' && draft.allergy === 'yes' && !(draft.avoidOther || '').trim()) { msg = 'Please tell us what you’re allergic to.'; qf.querySelector('.qz-field').classList.add('err'); }
    err.hidden = !msg; err.textContent = msg;
    return !msg;
  };
  const finish = () => {
    const A = draft, quick = matchMedia('(prefers-reduced-motion: reduce)').matches, an = QZ.querySelector('.qz-an');
    const steps = [`Matching your ${D.profiles[E.selectProfile(A)].label} version`, A.allergy === 'yes' ? 'Removing bowls with your allergens' : `Checking ${optLabel('diet', A.diet).toLowerCase()} bowls`, `Ranking all ${D.products.length} bowls for you`];
    an.innerHTML = `<div class="an-card"><div class="an-ring"></div><h3>Building your bowl profile</h3><ul>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
    an.hidden = false;
    an.querySelectorAll('li').forEach((li, i) => setTimeout(() => li.classList.add('ok'), quick ? 0 : 300 + i * 320));
    setTimeout(() => {
      quiz.answers = A; store.set('fk-quiz', A); quiz.result = E.recommend(A);
      const dropped = Object.keys(cart).filter(no => DISH[no] && !fits(DISH[no][13]));
      dropped.forEach(no => delete cart[no]);
      const o = qOpts; qOpts = {};
      an.hidden = true; QZ.close(); applyResult();
      if (o.onDone) o.onDone(); else if (o.fromCart) openCart(); else if (personal) scrollToEl(personal);
      toast(dropped.length ? `Your bowls are ready. Removed from your order: ${dropped.map(no => DISH[no][1]).join(', ')}.` : 'Your bowls are ready');
    }, quick ? 300 : 1350);
  };
  const next = () => {
    clearTimeout(advT);
    if (!validate()) return;
    if (qi < QKEYS.length - 1) { qi++; drawQuiz(); QZ.scrollTop = 0; qf.querySelector('.q').focus({ preventScroll: true }); return; }
    finish();
  };
  const openQuiz = opts => {
    qOpts = opts || {}; if (cartUI.open) cartUI.close();
    draft = JSON.parse(JSON.stringify(quiz.answers)); qi = qOpts.qi || 0; drawQuiz();
    QZ.querySelector('.qz-an').hidden = true; QZ.showModal(); QZ.scrollTop = 0;
  };
  // Single-choice answers move on by themselves after a tap, as in the final version; keyboard users press Next.
  qf.addEventListener('pointerdown', () => viaPointer = true);
  qf.addEventListener('keydown', e => { viaPointer = false; if (e.key === 'Enter' && e.target.name === 'avoidOther') { e.preventDefault(); next(); } });
  qf.addEventListener('submit', e => e.preventDefault());
  qf.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (j) { qi = +j.dataset.jump; drawQuiz(); } });
  qf.addEventListener('change', e => {
    const t = e.target, k = QKEYS[qi], q = D.questionnaire[k]; if (t.name !== k) return;
    const err = qf.querySelector('.qz-err'); err.hidden = true;
    if (q.type !== 'multi') {
      draft[k] = t.value;
      if (k === 'goal') delete draft.version;
      if (k === 'allergy') {
        const yes = t.value === 'yes', f = qf.querySelector('.qz-field'), inp = f.querySelector('input');
        f.hidden = !yes;
        if (!yes) { draft.avoidOther = ''; inp.value = ''; } else { inp.focus(); return; }
      }
      clearTimeout(advT); if (viaPointer) advT = setTimeout(next, 260);
    } else {
      const none = q.noneValue || 'none', max = q.maxSelect || 3, boxes = [...qf.querySelectorAll(`input[name="${k}"]`)];
      if (t.checked) boxes.forEach(x => { if (x !== t && (t.value === none || x.value === none)) x.checked = false; });
      if (boxes.filter(x => x.checked).length > max) { t.checked = false; err.textContent = `Choose up to ${max}.`; err.hidden = false; }
      draft[k] = boxes.filter(x => x.checked).map(x => x.value);
    }
  });
  qf.addEventListener('input', e => {
    if (e.target.name !== 'avoidOther') return;
    draft.avoidOther = e.target.value; e.target.closest('.qz-field').classList.remove('err'); qf.querySelector('.qz-err').hidden = true;
  });
  QZ.querySelector('.qz-back').addEventListener('click', () => { clearTimeout(advT); if (qi > 0) { qi--; drawQuiz(); } else QZ.close(); });
  QZ.querySelector('.qz-x').addEventListener('click', () => QZ.close());
  QZ.querySelector('.qz-next').addEventListener('click', next);
  QZ.addEventListener('close', () => { clearTimeout(advT); const o = qOpts; qOpts = {}; if (o.fromCart) openCart(); });

  applyResult(true);
  // Used by plans.js (Meal Plans page).
  window.fk = { openQuiz, openDish, openCart, applyResult };
}

// Ribbon text.
const squig = '<svg viewBox="0 0 96 40"><path d="M6 20 C 18 6, 30 6, 42 20 S 66 34, 90 16" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></svg>';
$$('.ribbon .track').forEach(t => t.innerHTML = Array(8).fill(t.dataset.words.split('|').map(w => `<span>${w} ${squig}</span>`).join('')).join(''));

// ponytail: all motion lives behind this check; reduced-motion users get the static page.
if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) $('.loader').classList.add('done');
else {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  window.fkScroll = el => lenis.scrollTo(el, { offset: -90 });  // used by the questionnaire to bring its results into view
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')); }));
  addEventListener('load', () => { if (location.hash) lenis.scrollTo(location.hash, { offset: -90, immediate: true }); ScrollTrigger.refresh(); });


  // ---------- LOADER (two26-style): letters pop, squiggle draws, a giant coral stroke sweeps the page in ----------
  const loader = $('.loader'), sweep = $('.ld-sweep path'), heroIntro = gsap.timeline({ paused: true });
  const firstVisit = !sessionStorage.getItem('fk-seen'); sessionStorage.setItem('fk-seen', 1);
  const intro = gsap.timeline({ paused: true, onComplete: () => loader.classList.add('done') });
  // Start only after load: ScrollTrigger's load-time refresh (pins, measuring) would otherwise freeze the intro mid-pop.
  const go = () => requestAnimationFrame(() => intro.play());
  document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
  if (firstVisit) {
    // CSS hides letters/squiggle/sweep until GSAP takes over, so nothing flashes in its end state.
    intro.fromTo($$('.ld-logo .lt').sort((a, b) => a.dataset.i - b.dataset.i), { yPercent: 120, rotate: () => gsap.utils.random(-25, 25), opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: .9, stagger: .06, ease: 'back.out(1.8)' })
      .fromTo('.ld-squig path', { drawSVG: '0%' }, { drawSVG: '100%', duration: .7, stagger: .12, ease: 'power2.out' }, '-=.4')
      .to('.ld-in', { scale: .92, duration: .4, ease: 'power2.in' }, '+=.25')
      .set('.ld-sweep', { visibility: 'visible' }, '<')
      .fromTo(sweep, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: .9, ease: 'power3.inOut' }, '<');
  } else { gsap.set(sweep, { drawSVG: '0% 100%' }); gsap.set('.ld-sweep', { visibility: 'visible' }); }  // later pages: just the wipe
  intro.set('.ld-bg, .ld-in', { autoAlpha: 0 })
    .add(() => heroIntro.play())
    .to(sweep, { drawSVG: '100% 100%', duration: .9, ease: 'power3.inOut' });
  // Internal page links: sweep in, then navigate.
  $$('a[href$=".html"], a[href*=".html#"]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || a.target) return;
    e.preventDefault(); loader.classList.remove('done'); gsap.set('.ld-sweep', { visibility: 'visible' });
    gsap.fromTo(sweep, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: .7, ease: 'power3.in', onComplete: () => location.href = a.href });
  }));
  addEventListener('pageshow', e => { if (e.persisted) loader.classList.add('done'); });  // back/forward cache

  // ---------- HERO ----------
  if ($('.hero')) {
    heroIntro.from('.hero-logo', { yPercent: 40, scale: .85, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0)
      .from('.tagline', { y: 30, opacity: 0, duration: 1, ease: 'expo.out' }, .15)
      .from('.bowl', { scale: 0, rotate: -120, duration: 1.4, stagger: .08, ease: 'back.out(1.4)' }, .1)
      .from('.hero-cta > *', { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'expo.out' }, .35);

    // Idle life: bowls spin slowly (paused once the hero is off screen), stickers wobble.
    const spin = $$('.bowl img').map((b, i) => gsap.to(b, { rotate: i % 2 ? -360 : 360, duration: 40 + i * 8, ease: 'none', repeat: -1 }));
    $$('.sticker').forEach((el, i) =>
      gsap.to(el, { y: i % 2 ? -8 : 8, rotate: `+=${i % 2 ? 3 : -3}`, duration: 2 + i * .3, ease: 'sine.inOut', yoyo: true, repeat: -1 }));

    // Mouse parallax: each bowl drifts by its own depth; the logo barely moves.
    const depth = { 'hero-logo': 10, b1: 40, b2: 28, b3: 34, b4: 48 };
    const movers = Object.entries(depth).map(([k, d]) => [gsap.quickTo('.' + k, 'x', { duration: 1, ease: 'power3' }), gsap.quickTo('.' + k, 'y', { duration: 1, ease: 'power3' }), d]);
    $('.hero').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      movers.forEach(([mx, my, d]) => { mx(x * d); my(y * d); });
    });

    // Scroll: pin, bowls scatter, logo zooms through, packaging opens out from the centre.
    gsap.set('.reveal', { display: 'block', clipPath: 'circle(0% at 50% 50%)' });
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=140%', pin: true, scrub: 1 } })
      .to('.b1', { xPercent: -160, yPercent: -60, rotate: -140, ease: 'none' }, 0)
      .to('.b2', { xPercent: 160, yPercent: -80, rotate: 140, ease: 'none' }, 0)
      .to('.b3', { xPercent: -120, yPercent: 120, rotate: -120, ease: 'none' }, 0)
      .to('.b4', { xPercent: 160, yPercent: 60, rotate: 160, ease: 'none' }, 0)
      .to('.tagline, .hero-cta', { opacity: 0, y: -30, duration: .3, ease: 'none' }, 0)
      .to('.hero-logo svg', { scale: 2.6, opacity: 0, ease: 'power1.in' }, 0)
      .to('.reveal', { clipPath: 'circle(75% at 50% 50%)', duration: .7, ease: 'power2.in' }, .3)
      .from('.reveal .rv-bowl', { scale: 1.3, duration: 1, ease: 'none' }, .3)
      .from('.rv-tag', { scale: 0, rotate: 0, duration: .3, stagger: .08, ease: 'back.out(2)' }, .75);
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: '+=100%', onToggle: s => spin.forEach(t => s.isActive ? t.resume() : t.pause()) });
  } else heroIntro.add(() => {});

  // ---------- RIBBONS ----------
  $$('.ribbon .track').forEach(t => {
    const dir = +t.dataset.dir;
    const loop = gsap.fromTo(t, { xPercent: dir > 0 ? -50 : 0 }, { xPercent: dir > 0 ? 0 : -50, duration: 40, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: '.ribbons', onUpdate: s => gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 300, 6), duration: .2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1 }) }) });
  });
  if ($('.ribbons')) gsap.from('.ribbon', { scaleX: .6, ease: 'none', scrollTrigger: { trigger: '.ribbons', start: 'top bottom', end: 'center center', scrub: true } });

  // ---------- STATEMENT ----------
  if ($('.statement')) {
    const st = new SplitText('.statement', { type: 'words,chars' });
    gsap.from(st.chars.filter(c => !c.closest('.sticker')), { opacity: .15, stagger: .1, ease: 'none',
      scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from('.sticker', { scale: 0, duration: .7, stagger: .2, ease: 'back.out(2.5)', scrollTrigger: { trigger: '.statement', start: 'center 60%' } });
  }

  // Headline line masks.
  $$('h2.display').forEach(h => gsap.from(h.querySelectorAll('.mask>span'), { yPercent: 110, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

  // ---------- ROADMAP: line draws with scroll, fork-O rides the tip ----------
  // The SVG is stretched (preserveAspectRatio=none) with a non-scaling stroke, so dash lengths are in
  // screen pixels: measure the path on screen and drive the dash ourselves.
  if ($('.road')) {
    const ink = $('.road .ink'), svg = $('.road svg.path'), head = $('.road .head'), len = ink.getTotalLength(), N = 600;
    let table = [], L = 1, prog = 0;
    const raw = Array.from({ length: N + 1 }, (_, i) => ink.getPointAtLength(len * i / N));  // user-space points never change; sample once
    const measure = () => {
      const sx = svg.clientWidth / 1000, sy = svg.clientHeight / 2200; let acc = 0, prev;
      table = raw.map(p => {
        const q = { x: p.x * sx, y: p.y * sy };
        if (prev) acc += Math.hypot(q.x - prev.x, q.y - prev.y);
        prev = q; return { ...q, acc };
      });
      L = acc; ink.style.strokeDasharray = `${L + 2} ${L + 2}`; draw(prog);
    };
    const draw = p => {
      prog = p; if (!table.length) return;  // refresh can fire before the first measure
      ink.style.strokeDashoffset = (L + 2) * (1 - p);
      const target = L * p; let i = table.findIndex(t => t.acc >= target); if (i < 0) i = N;
      gsap.set(head, { x: table[i].x, y: table[i].y });
    };
    const o = { p: 0 };
    gsap.to(o, { p: 1, ease: 'none', onUpdate: () => draw(o.p),
      scrollTrigger: { trigger: '.road', start: 'top 40%', end: 'bottom 70%', scrub: .6, onRefresh: measure } });
    measure();
    $$('.step').forEach(s => gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 75%' } })
      .from(s.querySelector('h3'), { y: 60, opacity: 0, duration: 1, ease: 'expo.out' })
      .from(s.querySelector('p'), { scale: 0, rotate: -12, duration: .7, ease: 'back.out(2.4)' }, .25)
      .from(s.querySelectorAll('h3 img'), { rotate: -180, scale: 0, duration: 1.2, ease: 'back.out(1.5)' }, 0));
  }

  // ---------- MENU GLANCE: pinned horizontal deck ----------
  if (glance) {
    glance.style.overflow = 'visible';
    const dist = () => glance.scrollWidth - innerWidth;
    const slide = gsap.to(glance, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.glance', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
    $$('.gcard').forEach((c, i) => {
      gsap.from(c, { y: 160, rotate: i % 2 ? 14 : -14, scale: .85, ease: 'none',
        scrollTrigger: { trigger: c, containerAnimation: slide, start: 'left 105%', end: 'left 55%', scrub: true } });
      const b = c.querySelector('.gbowl');
      if (b) gsap.fromTo(b, { rotate: -120 }, { rotate: 60, ease: 'none',
        scrollTrigger: { trigger: c, containerAnimation: slide, start: 'left 105%', end: 'right -5%', scrub: true } });
    });
  }

  // ---------- MENU PAGE ----------
  if (dishes) {
    const chars = $$('.page-head h1 .mask>span');
    gsap.from(chars, { yPercent: 110, duration: 1.1, stagger: .1, ease: 'expo.out', delay: .1 });
    gsap.from('.page-head .kicker, .chips', { y: 20, opacity: 0, duration: .9, stagger: .1, delay: .4, ease: 'expo.out' });
    $$('.cat, .dish').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));
  }

  // ---------- NUMBERS ----------
  $$('[data-n]').forEach(b => {
    const o = { v: 0 }, pre = b.dataset.pre || '', post = b.dataset.post || '';
    gsap.to(o, { v: +b.dataset.n, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 85%' }, onUpdate: () => b.textContent = pre + Math.round(o.v) + post });
  });

  // ---------- FOOTER ----------
  gsap.from('.giant svg', { yPercent: 50, ease: 'none', scrollTrigger: { trigger: '.giant', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // Nav: logo + order button leave as the footer arrives. Created last so the hero/glance pin spacing is already counted.
  ScrollTrigger.create({ trigger: 'footer', start: 'top 85%', end: 'bottom top', onToggle: s => $('.nav').classList.toggle('away', s.isActive) });
}
