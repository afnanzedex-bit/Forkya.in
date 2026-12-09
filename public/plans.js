// Meal Plans page: weekly / monthly weekday subscription, from the FORKYA_Website final page.
// Flow: pick lunch/dinner/both and a plan -> the same 7 questions as the menu -> matches -> weekday meal calendar
// -> review with WhatsApp message preview -> order on WhatsApp. Uses data.js, engine.js and main.js (window.fk).
(() => {
  if (!$('#planGrid') || !window.fk) return;
  const S = { plan: null, mealTime: D.mealTimes.default, times: ['LUNCH'], slots: [], selection: {}, start: null, week: 1, step: 0, ranker: null,
    customer: { name: (store.get('fk-me') || {}).name || '', area: '', c1: false, c2: false } };
  const dlg = $('#plan'), pick = $('#pick');
  const fmtDate = d => d ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '';
  const plan = () => D.plans[S.plan];
  const mtOpt = () => D.mealTimes.options.find(o => o.value === S.mealTime);
  const mtText = () => mtOpt().label;
  const planMeals = () => plan().days * S.times.length;
  const slotLabel = s => s.day + (S.times.length > 1 || S.times[0] !== 'LUNCH' ? ' ' + D.mealTimes.labels[s.mealTime].toLowerCase() : '');
  const R = () => quiz.result;
  const kicker = () => `${plan().label} · ${planMeals()} meals · ${mtText()}`;
  const ARROW = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const nline = n => `${r0(n.kcal)} kcal · ${r0(n.protein)} g protein · ${r0(n.carbs)} g carbs · ${r0(n.fat)} g fat · ${r0(n.fibre)} g fibre`;
  const pnut = p => { const r = E.nutritionFor(p, R().profileKey); return r.nutrition || r.standardRef.nutrition; };

  /* ---------- page sections ---------- */
  $('#profCards').innerHTML = D.profileOrder.map(k => { const p = D.profiles[k];
    return `<article class="prof v-${k.toLowerCase()}"><h3>${esc(p.label)}</h3><p class="tg">${esc(p.tagline || '')}</p><p>${esc(p.summary)}</p><ul>${p.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></article>`; }).join('');

  const VCOL = { BALANCED: 'var(--forest)', FAT_LOSS: 'var(--petrol)', MUSCLE_GAIN: 'var(--coral)', LEAN_PROTEIN: '#9AAA2A' };
  let cmp = D.products.some(p => p.id === 'fajita_flirt') ? 'fajita_flirt' : D.products[0].id;
  const renderCompare = () => {
    $('#cmpBowls').innerHTML = D.products.map(p => `<button type="button" data-cmp="${p.id}" aria-pressed="${p.id === cmp}"><img src="${img(p.no, p.name)}" alt="" loading="lazy"><span>${esc(p.name)}</span></button>`).join('');
    const p = byId(cmp), V = D.profileOrder.map(k => ({ k, n: E.nutritionFor(p, k) })), q = k => E.quantitiesFor(p, k);
    const rows = [['Calories', 'kcal', 'kcal'], ['Protein', 'protein', 'g'], ['Carbs', 'carbs', 'g'], ['Fat', 'fat', 'g'], ['Fibre', 'fibre', 'g'], ['Bowl weight', 'w', 'g']];
    const val = (v, key) => key === 'w' ? v.n.servingWeightG : v.n.nutrition[key];
    const keyIngs = p.ingredients.filter(i => ['PROTEIN', 'GRAIN', 'VEG', 'EGG', 'SOY', 'MEAT', 'LEGUME'].includes((D.ingredients[i] || {}).group) && i !== 'fresh_vegetables' || i === 'fresh_vegetables')
      .map(i => ({ i, spread: Math.max(...D.profileOrder.map(k => q(k)[i])) - Math.min(...D.profileOrder.map(k => q(k)[i])) })).sort((a, b) => b.spread - a.spread).slice(0, 4).map(x => x.i);
    $('#cmpBody').innerHTML = `<div class="cmp-head"><img src="${img(p.no, p.name)}" alt="${esc(p.name)}"><div><h3>${esc(p.name)}</h3><p class="prod">${esc(p.product)}</p>
      <div class="legend">${V.map(v => `<span><i style="background:${VCOL[v.k]}"></i>${esc(D.profiles[v.k].label)}</span>`).join('')}</div></div></div>
      <div class="bars">${rows.map(([lab, key, u]) => { const mx = Math.max(...V.map(v => val(v, key)));
        return `<div class="brow"><p>${lab}</p>${V.map(v => { const x = val(v, key);
          return `<div class="bar" title="${esc(D.profiles[v.k].label)}"><span style="--w:${(x / mx * 100).toFixed(1)}%;background:${VCOL[v.k]}"></span><em>${key === 'kcal' || key === 'w' ? Math.round(x) : Math.round(x * 10) / 10}${u === 'kcal' ? '' : ' g'}</em></div>`; }).join('')}</div>`; }).join('')}</div>
      <table class="gtab"><thead><tr><th>Key ingredients (g)</th>${V.map(v => `<th style="color:${VCOL[v.k]}">${esc(D.profiles[v.k].label)}</th>`).join('')}</tr></thead>
      <tbody>${keyIngs.map(i => `<tr><td>${esc(D.ingredients[i].name)}</td>${D.profileOrder.map(k => `<td>${q(k)[i]}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="small">Draft values from typical ingredient data; to be confirmed by our kitchen and nutritionist. Not medical advice.</p>`;
    requestAnimationFrame(() => requestAnimationFrame(() => $$('#cmpBody .bar span').forEach(el => el.classList.add('go'))));
  };
  $('#cmpBowls').addEventListener('click', e => { const b = e.target.closest('[data-cmp]'); if (b) { cmp = b.dataset.cmp; renderCompare(); } });
  renderCompare();

  const renderPlans = () => {
    S.times = mtOpt().times; const n = S.times.length, what = n === 2 ? 'Lunch and dinner' : 'One ' + mtText().toLowerCase();
    $('#mtSeg').innerHTML = D.mealTimes.options.map(o => `<button type="button" data-mt="${o.value}" aria-pressed="${o.value === S.mealTime}">${esc(o.label)}</button>`).join('');
    $('#planGrid').innerHTML = Object.values(D.plans).map(pl => `
      <button class="plan" type="button" data-plan="${pl.id}">
        <span class="meals">${pl.days * n} meals · ${pl.weeks === 1 ? 'Mon–Fri' : pl.weeks + ' Mon–Fri weeks'}</span>
        <h3>${esc(pl.label)}</h3>
        <ul><li>${what} every weekday</li><li>${pl.weeks === 1 ? '1 week, Monday to Friday' : '4 weeks, Monday to Friday'}</li><li>No Saturday or Sunday delivery</li><li>Change any meal before you order</li></ul>
        <span class="from">Starting from*<b>${priceTag(E.startingPrice(pl.id, n), E.startingMrp(pl.id, n))}</b></span>
        <span class="go">Choose this plan <span class="dot">${ARROW}</span></span>
      </button>`).join('');
  };
  $('#mtSeg').addEventListener('click', e => { const b = e.target.closest('[data-mt]'); if (b) { S.mealTime = b.dataset.mt; renderPlans(); } });
  $('#planGrid').addEventListener('click', e => { const b = e.target.closest('[data-plan]'); if (b) startFlow(b.dataset.plan); });
  renderPlans();
  $('#startNote').textContent = '*' + D.pricing.startingPriceNote;

  /* ---------- flow ---------- */
  const LABELS = { 2: 'Matches', 3: 'Your meals', 4: 'Review' };
  function startFlow(id) { S.plan = id; S.times = mtOpt().times; S.selection = {}; S.ranker = null; S.week = 1; fk.openQuiz({ kicker: kicker(), onDone: () => go(2) }); }
  function go(step) {
    S.step = step;
    dlg.querySelectorAll('[data-step]').forEach(sec => sec.hidden = +sec.dataset.step !== step);
    dlg.querySelectorAll('.pl-prog i').forEach((i, n) => i.className = n < Math.min(step, 4) ? 'dn' : '');
    $('#plStep').textContent = step < 5 ? `${step}/4 · ${LABELS[step]}` : 'Done';
    if (step === 2) renderRecs(); if (step === 3) renderMeals(); if (step === 4) renderSummary();
    updateCTA();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  const back = () => {
    if (S.step === 2) { dlg.close(); fk.openQuiz({ kicker: kicker(), onDone: () => go(2), qi: QKEYS.length - 1 }); }
    else go(S.step === 5 ? 4 : S.step - 1);
  };
  $('#plBack').addEventListener('click', back);
  $('#plX').addEventListener('click', () => dlg.close());

  function updateCTA() {
    const info = $('#ctaInfo'), btn = $('#ctaBtn'), lbl = btn.querySelector('.lbl');
    $('#plCta').hidden = S.step > 4; btn.disabled = false;
    if (S.step === 2) { info.innerHTML = `<b>${esc(verLabel())}</b>version selected`; lbl.textContent = 'Choose meals'; btn.disabled = !R().eligible.length; }
    if (S.step === 3 || S.step === 4) {
      const t = E.totals(S.plan, S.selection, S.times);
      info.innerHTML = `<b>${rs(t.payable)}</b>${t.count}/${t.required} meals${t.savings ? ` · you save ${rs(t.savings)}` : ''}`;
      lbl.textContent = S.step === 3 ? 'Review order' : 'Order on WhatsApp';
    }
  }
  $('#ctaBtn').addEventListener('click', () => {
    if (S.step === 2) go(3);
    else if (S.step === 3) { if (validateMeals()) go(4); }
    else if (S.step === 4) submit();
  });

  /* step 2: matches */
  function renderRecs() {
    const r = R(), A = quiz.answers, prof = D.profiles[r.profileKey];
    const flags = r.flags.length ? `<div class="warnbox"><b>For FORKYA to confirm</b><ul>${r.flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : '';
    const banner = `<p class="kicker">Your bowl version · tap to switch</p><div class="vpick" role="group" aria-label="Choose your bowl version">${D.profileOrder.map(k =>
        `<button type="button" class="v-${k.toLowerCase()}" data-pver="${k}" aria-pressed="${k === r.profileKey}"><b>${esc(D.profiles[k].label)}</b><small>${esc(D.profiles[k].tagline || '')}</small></button>`).join('')}</div>
      <div class="profban v-${r.profileKey.toLowerCase()}"><p class="kicker">Your bowl version</p><h2 class="display">${esc(prof.label)}</h2><p>${esc(prof.summary)} Ranked for ${r.priorities.map(k => PRIORITY_LABEL[k]).join(' + ')}.</p><ul>${prof.rules.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    if (!r.eligible.length) {
      $('#recsBody').innerHTML = banner + `<div class="warnbox"><b>No menu meals match all your choices yet.</b> Every current meal conflicts with your food preference or the ingredients you asked us to avoid. Message us and we’ll see what the kitchen can do.
        <p style="margin-top:14px"><a class="btn" href="${wa("Hi FORKYA! I'd like a meal subscription but none of the menu meals fit my restrictions: " + describeAvoid(A))}" target="_blank" rel="noopener">Ask FORKYA on WhatsApp <span class="dot">${ARROW}</span></a></p>
        <p style="margin-top:10px"><button class="linkbtn" type="button" data-back>Change my answers</button></p></div>` + flags;
      return;
    }
    const cards = r.top.map((x, i) => `<article class="rec prec">
        <img src="${img(x.p.no, x.p.name)}" alt="" loading="lazy">
        <div><p class="rk">#${i + 1} match${x.p.houseFavourite ? ' · House favourite' : ''}</p><h3>${esc(x.p.name)}</h3><p class="prod">${esc(x.p.product)}</p>
          <ul class="why">${x.reasons.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="nl">${nline(x.n)}</p></div>
        <div class="row"><span class="price">${priceTag(x.p.price, x.p.mrp)}</span><button class="linkbtn" type="button" data-detail="${x.p.no}">Details</button></div></article>`).join('');
    const alts = r.ranked.slice(3);
    $('#recsBody').innerHTML = banner + `<div class="recs">${cards}</div>` +
      (alts.length ? `<h3 class="toph">Other meals that fit you</h3><div class="alts">${alts.map(x => `<button class="alt" type="button" data-detail="${x.p.no}"><img src="${img(x.p.no, x.p.name)}" alt="" loading="lazy"><span><b>${esc(x.p.name)}</b><small>${r0(x.n.kcal)} kcal · ${r0(x.n.protein)} g protein · ${r0(x.n.fibre)} g fibre</small></span><span class="price">${priceTag(x.p.price, x.p.mrp)}</span></button>`).join('')}</div>` : '') +
      (r.excluded.length ? `<details class="excl"><summary>${r.excluded.length} meal${r.excluded.length > 1 ? 's' : ''} hidden because of your answers</summary><ul>${r.excluded.map(x => `<li><b>${esc(x.product.name)}</b>: ${esc(x.reasons.join(', '))}</li>`).join('')}</ul></details>` : '') +
      flags + '<p class="hidnote">Recommendations are based on the information you gave us and are not medical or dietetic advice. Same price for every version.</p>';
  }
  $('#recsBody').addEventListener('click', e => {
    const v = e.target.closest('[data-pver]'), d = e.target.closest('[data-detail]');
    if (v) { quiz.answers.version = v.dataset.pver; store.set('fk-quiz', quiz.answers); quiz.result = E.recommend(quiz.answers); fk.applyResult(); S.selection = {}; renderRecs(); updateCTA(); toast(D.profiles[v.dataset.pver].label + ' version'); }
    if (d) fk.openDish(d.dataset.detail, { plan: true });
    if (e.target.closest('[data-back]')) back();
  });

  /* step 3: weekday meal calendar */
  function initSchedule() {
    const mondays = E.upcomingMondays(new Date(), 4, D.pricing.orderLeadDays);
    if (!S.start || !mondays.some(m => +m === +S.start)) S.start = mondays[0];
    const old = S.selection;
    S.slots = E.buildSlots(S.plan, S.start, S.times);
    if (!Object.keys(old).length || S.ranker !== R()) { S.selection = E.autofill(S.slots, R().ranked); S.ranker = R(); }
    else { const keep = {}; S.slots.forEach(s => keep[s.key] = old[s.key] || null); S.selection = keep; }
    return mondays;
  }
  function renderMeals() {
    const mondays = initSchedule();
    $('#mealsKicker').textContent = `${kicker()} · ${verLabel()} version`;
    $('#startSel').innerHTML = mondays.map(m => `<option value="${+m}" ${+m === +S.start ? 'selected' : ''}>${fmtLong(m)}</option>`).join('');
    $('#weekTabs').hidden = plan().weeks === 1;
    if (S.week > plan().weeks) S.week = 1;
    renderWeek();
  }
  function renderWeek() {
    $('#weekTabs').innerHTML = Array.from({ length: plan().weeks }, (_, i) => {
      const w = i + 1, filled = S.slots.filter(s => s.week === w && S.selection[s.key]).length;
      return `<button role="tab" type="button" data-week="${w}" aria-selected="${S.week === w}">Week ${w}<span>${filled}/${5 * S.times.length}</span></button>`;
    }).join('');
    const recIds = R().top.map(x => x.p.id);
    $('#days').innerHTML = S.slots.filter(s => s.week === S.week).map(s => {
      const p = byId(S.selection[s.key]);
      const dd = `<div class="dd"><b>${s.day.slice(0, 3)}</b><small>${fmtDate(s.date)}</small>${S.times.length > 1 || s.mealTime !== 'LUNCH' ? `<span class="mtl">${D.mealTimes.labels[s.mealTime]}</span>` : ''}</div>`;
      if (!p) return `<div class="slot empty">${dd}<button class="meal" type="button" data-pick="${s.key}"><span class="ph">+</span><span class="t"><b>Choose a meal</b><small>Required</small></span></button><div class="act"></div></div>`;
      return `<div class="slot">${dd}
        <button class="meal" type="button" data-view="${p.no}" data-key="${s.key}"><img src="${img(p.no, p.name)}" alt="" loading="lazy"><span class="t"><b>${esc(p.name)}</b><small>${esc(verLabel())} · ${r0(pnut(p).kcal)} kcal</small>${recIds.includes(p.id) ? '<span class="vtag top">Top match</span>' : ''}</span></button>
        <div class="act"><span class="price">${priceTag(p.price, p.mrp)}</span><button class="linkbtn" type="button" data-pick="${s.key}">Change</button></div></div>`;
    }).join('');
    $('#mealsErr').hidden = true;
    updateCTA();
  }
  $('#weekTabs').addEventListener('click', e => { const b = e.target.closest('[data-week]'); if (b) { S.week = +b.dataset.week; renderWeek(); } });
  $('#days').addEventListener('click', e => {
    const pk = e.target.closest('[data-pick]'), v = e.target.closest('[data-view]');
    if (pk) openPicker(pk.dataset.pick);
    else if (v) fk.openDish(v.dataset.view, { plan: true, extra: `<button class="btn wide chg" type="button" data-chg="${v.dataset.key}">Change this meal <span class="dot">${ARROW}</span></button>` });
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-chg]'); if (c) { $('#dish').close(); openPicker(c.dataset.chg); } });
  function openPicker(key) {
    const slot = S.slots.find(s => s.key === key), cur = S.selection[key], recIds = R().top.map(x => x.p.id);
    $('#pickTitle').textContent = `${slotLabel(slot)}${slot.date ? ', ' + fmtDate(slot.date) : ''}${plan().weeks > 1 ? ' · Week ' + slot.week : ''}`;
    $('#pickNote').textContent = `Showing meals that fit your answers. ${verLabel()} version.`;
    $('#pickList').innerHTML = R().ranked.map(x => `<button class="pk" type="button" data-choose="${x.p.id}" data-key="${key}" aria-pressed="${cur === x.p.id}"><img src="${img(x.p.no, x.p.name)}" alt="" loading="lazy">
      <span><b>${esc(x.p.name)}</b>${recIds.includes(x.p.id) ? ' <span class="vtag top">Top match</span>' : ''}<small>${r0(x.n.kcal)} kcal · ${r0(x.n.protein)} g protein · ${r0(x.n.fibre)} g fibre</small></span><span class="price">${priceTag(x.p.price, x.p.mrp)}</span></button>`).join('');
    pick.showModal();
  }
  $('#pickList').addEventListener('click', e => {
    const b = e.target.closest('[data-choose]'); if (!b) return;
    const slot = S.slots.find(s => s.key === b.dataset.key);
    S.selection[b.dataset.key] = b.dataset.choose; pick.close(); renderWeek(); toast(`${slotLabel(slot)}: ${byId(b.dataset.choose).name}`);
  });
  pick.querySelector('.x').addEventListener('click', () => pick.close());
  pick.addEventListener('click', e => { if (e.target === pick) pick.close(); });
  $('#startSel').addEventListener('change', e => { S.start = new Date(+e.target.value); const sel = S.selection; S.slots = E.buildSlots(S.plan, S.start, S.times); S.selection = sel; renderWeek(); });
  $('#refill').addEventListener('click', () => { S.selection = E.autofill(S.slots, R().ranked); renderWeek(); toast('Filled with your top matches'); });
  $('#clearAll').addEventListener('click', () => { S.slots.forEach(s => S.selection[s.key] = null); renderWeek(); });
  function validateMeals() {
    const missing = S.slots.filter(s => !S.selection[s.key]);
    if (!missing.length) return true;
    S.week = missing[0].week; renderWeek();
    $('#mealsErr').hidden = false;
    $('#mealsErr').textContent = `Choose ${missing.length} more meal${missing.length > 1 ? 's' : ''} (${missing.slice(0, 3).map(s => (plan().weeks > 1 ? 'Week ' + s.week + ' ' : '') + slotLabel(s)).join(', ')}${missing.length > 3 ? '…' : ''}).`;
    return false;
  }

  /* step 4: review, details, WhatsApp message preview */
  function renderSummary() {
    const A = quiz.answers, r = R(), t = E.totals(S.plan, S.selection, S.times), body = []; let wk = 0;
    S.slots.forEach(s => {
      const p = byId(S.selection[s.key]);
      if (plan().weeks > 1 && s.week !== wk) { wk = s.week; body.push(`<tr class="wk"><td colspan="2">Week ${wk}</td></tr>`); }
      body.push(`<tr><td><b>${slotLabel(s)}</b> · ${fmtDate(s.date)}<br>${esc(p.name)} <small>(${esc(verLabel())})</small></td><td><s>${rs(p.mrp)}</s> ${rs(p.price)}</td></tr>`);
    });
    $('#sumBody').innerHTML = `
      <div class="sumcard"><h3>Your plan</h3><dl class="kv">
        <dt>Subscription</dt><dd>${esc(plan().label)} (${planMeals()} meals)</dd>
        <dt>Meals</dt><dd>${esc(mtText())}</dd>
        <dt>Deliveries</dt><dd>${fmtLong(S.slots[0].date)} – ${fmtLong(S.slots[S.slots.length - 1].date)}, Mon–Fri only</dd>
        <dt>Goal</dt><dd>${esc(optLabel('goal', A.goal))}</dd>
        <dt>Version</dt><dd>${esc(verLabel())}</dd>
        <dt>Activity</dt><dd>${esc(optLabel('activity', A.activity))} · workout ${esc(optLabel('workout', A.workout))}</dd>
        <dt>Spice level</dt><dd>${esc(optLabel('spice', A.spice))}</dd>
        <dt>Food preference</dt><dd>${esc(optLabel('diet', A.diet))}</dd>
        <dt>Allergies</dt><dd>${esc(describeAvoid(A))}</dd>
        <dt>Focus</dt><dd>${esc(focusLabel(A))}</dd>
      </dl>${r.flags.length ? `<div class="warnbox"><b>FORKYA will confirm before your first delivery</b><ul>${r.flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}</div>
      <div class="sumcard"><h3>Your meals</h3><table class="lines"><tbody>${body.join('')}</tbody></table>
        <div class="totals"><p><span>Meals</span><span>${t.count}</span></p><p><span>MRP total</span><s>${rs(t.mrp)}</s></p><p class="save"><span>You save</span><span>− ${rs(t.savings)}</span></p>
        ${D.pricing.discountsEnabled ? `<p><span>Subscription discount</span><span>− ${rs(t.discount)}</span></p>` : ''}
        <p class="grand"><span>Total</span><span>${rs(t.payable)}</span></p></div>
        <p class="small">MRP is the price before discount; you pay the current price. Delivery charges, if any, will be confirmed by FORKYA on WhatsApp.</p></div>
      <div class="sumcard"><h3>Your details</h3>
        <label class="pl-field" id="f-name">Name *<input id="custName" autocomplete="name" maxlength="60" value="${esc(S.customer.name)}"></label>
        <label class="pl-field" id="f-area">Delivery area in Kochi *<input id="custArea" autocomplete="address-level3" maxlength="80" placeholder="e.g. Kakkanad, Edappally" value="${esc(S.customer.area)}"></label>
        <div class="consent">
          <label><input type="checkbox" id="c1" ${S.customer.c1 ? 'checked' : ''}><span>I agree that FORKYA may use my answers, including food allergy and body details, to prepare my meals and contact me about this order. *</span></label>
          <label><input type="checkbox" id="c2" ${S.customer.c2 ? 'checked' : ''}><span>I understand nutrition values are estimates and these meals are not medical treatment. *</span></label>
        </div>
        <p class="qz-err" id="sumErr" hidden></p></div>
      <div class="sumcard"><h3>WhatsApp message preview</h3><pre class="msgprev" id="msgPrev"></pre><button class="copy" type="button" id="copyMsg">Copy message</button></div>`;
    const sync = () => { $('#f-name').classList.remove('err'); $('#f-area').classList.remove('err'); $('#sumErr').hidden = true; S.customer = { name: $('#custName').value, area: $('#custArea').value, c1: $('#c1').checked, c2: $('#c2').checked }; $('#msgPrev').textContent = buildMessage(); };
    ['#custName', '#custArea', '#c1', '#c2'].forEach(s => { $(s).addEventListener('input', sync); $(s).addEventListener('change', sync); });
    sync();
    $('#copyMsg').addEventListener('click', () => { const m = buildMessage(); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(() => toast('Message copied'), () => toast('Select the preview text to copy it')); });
  }
  function buildMessage() {
    const A = quiz.answers, r = R(), t = E.totals(S.plan, S.selection, S.times), L = [];
    L.push("Hi FORKYA! I'd like to start a Meal Subscription.", '');
    L.push(`*Plan:* ${plan().label} (${planMeals()} meals, Mon–Fri)`, `*Meals:* ${mtText()}`, `*Start:* ${fmtLong(S.slots[0].date)}`);
    L.push(`*Name:* ${(S.customer.name || '').trim()}`, `*Area:* ${(S.customer.area || '').trim()}`, '');
    L.push(`*Goal:* ${optLabel('goal', A.goal)}`, `*Version:* ${verLabel()}`, `*Food preference:* ${optLabel('diet', A.diet)}`, `*Allergies:* ${describeAvoid(A)}`,
      `*Spice:* ${optLabel('spice', A.spice)}`, `*Activity:* ${optLabel('activity', A.activity)}, workout ${optLabel('workout', A.workout)}`, `*Focus:* ${focusLabel(A)}`);
    L.push('', '*Meal plan:*');
    let wk = 0;
    S.slots.forEach(s => {
      const p = byId(S.selection[s.key]);
      if (plan().weeks > 1 && s.week !== wk) { wk = s.week; L.push(`_Week ${wk}_`); }
      L.push(`${s.day.slice(0, 3)} ${fmtDate(s.date)}${S.times.length > 1 || s.mealTime !== 'LUNCH' ? ' ' + D.mealTimes.labels[s.mealTime] : ''}: ${p ? p.name + ' – ' + rs(p.price) : '(not selected)'}`);
    });
    L.push('', `*Number of meals:* ${t.count}`, `*MRP:* ${rs(t.mrp)}`, `*You save:* ${rs(t.savings)}`, `*Total to pay:* ${rs(t.payable)}`);
    if (r.flags.length) L.push('', '⚠ ALLERGY / INGREDIENT CHECK REQUIRED before first delivery.');
    L.push('', 'Please confirm availability and delivery. Thank you!');
    return L.join('\n');
  }
  function submit() {
    const errs = [], name = ($('#custName').value || '').trim(), area = ($('#custArea').value || '').trim();
    $('#f-name').classList.toggle('err', name.length < 2); $('#f-area').classList.toggle('err', area.length < 2);
    if (name.length < 2) errs.push('Enter your name.'); if (area.length < 2) errs.push('Enter your delivery area.');
    if (!$('#c1').checked || !$('#c2').checked) errs.push('Please tick both confirmations.');
    if (E.totals(S.plan, S.selection, S.times).count !== planMeals()) errs.push('Your plan is missing meals.');
    $('#sumErr').hidden = !errs.length; $('#sumErr').textContent = errs.join(' ');
    if (errs.length) { $('#sumErr').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const url = wa(buildMessage());
    store.set('fk-me', { ...(store.get('fk-me') || {}), name });
    $('#waAgain').href = url;
    window.open(url, '_blank', 'noopener');
    go(5);
  }
  $('#restart').addEventListener('click', () => {
    Object.assign(S, { plan: null, slots: [], selection: {}, start: null, week: 1, step: 0, ranker: null, customer: { ...S.customer, c1: false, c2: false } });
    dlg.close(); window.fkScroll ? window.fkScroll($('#plan-cards')) : $('#plan-cards').scrollIntoView();
  });
})();
