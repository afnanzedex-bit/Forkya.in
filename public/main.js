// Menu data, from the FORKYA digital menu.
// [no, name, product, description, price, veg, badge, kcal, protein, carbs, fat, fibre]
const MENU = [
  ['01', 'Rice & Grain Bowls', [
    ['07','Fajita Flirt','Chicken Fajita Rice Bowl','Fajita-seasoned chicken, rice, colourful capsicum, corn and fresh vegetables.',219,0,'House favourite',440,33,53,12,6],
    ['01','Quinoa Club','Quinoa Chicken Bowl','A wholesome quinoa-based bowl with chicken, chickpeas, broccoli and fresh vegetables.',239,0,'PCOS-conscious option',500,44,50,14,9],
    ['02','Egg Theory','Egg Protein Rice Bowl','Rice, whole eggs, egg whites, chickpeas, sprouts and vegetables.',159,0,'',525,36,48,17,9],
    ['03','Med Club','Mediterranean Chicken Rice Bowl','Chicken, rice, bell peppers, cucumber, olives and Greek yoghurt basil sauce.',219,0,'',490,37,48,13,4],
    ['04','Green Room','Healthy Vegetable Rice Bowl','Rice, tofu, zucchini, mushrooms, broccoli and fresh vegetables.',149,1,'',410,25,48,16,7],
    ['05','PepperD','Pepper Chicken Rice Bowl','Pepper-seasoned chicken, rice, capsicum, onion and fresh vegetables.',179,0,'',460,32,48,14,6],
    ['06','Spaghetti Twist','Garlic Chicken Spaghetti','Garlic butter spaghetti with chicken, mushrooms, zucchini and vegetables.',239,0,'',555,43,64,14,7]]],
  ['02', 'Fresh Salad Bowls', [
    ['08','Garden Glow','Healthy Vegetable Salad','Chickpeas, tofu, mushrooms, broccoli, lettuce, fresh vegetables and yoghurt dressing.',139,1,'',415,23,48,16,14],
    ['09','Garden Grilled','Grilled Chicken Salad','Seasoned grilled chicken with lettuce, cucumber, red cabbage, carrot, baby corn, olives, gherkins and herbs.',169,0,'Core',430,34,50,13,15]]]
];
const PCOS_NOTE = 'A thoughtfully balanced choice for anyone mindful of what they eat. Not intended to treat, prevent or cure any medical condition.';
const wa = t => 'https://wa.me/918147841485?text=' + encodeURIComponent(t);
const img = (no, name) => `img/${no}_${name.toLowerCase().replace(/ /g, '_')}.webp`;
const arrow = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

$$('a.wa').forEach(a => a.href = wa("Hi FORKYA! I'd like to place an order."));

// Home: menu glance cards.
const glance = $('#glance');
if (glance) glance.innerHTML = MENU.flatMap(c => c[2]).map(([no, name, prod, , price]) =>
  `<article class="gcard" data-no="${no}" tabindex="0" aria-label="${name}, details"><span class="gno">${no}</span><img class="gbowl" src="${img(no, name)}" alt="" loading="lazy">
    <h3>${name}</h3><p>${prod}</p><div class="gbuy"><span class="gprice">₹${price}</span><span class="qty" data-no="${no}"></span></div></article>`).join('') +
  `<a class="gcard more" href="menu.html"><h3 class="display">Full menu</h3><span class="dot">${arrow}</span></a>`;

// Menu page: detailed rows.
const dishes = $('#dishes');
if (dishes) dishes.innerHTML = MENU.map(([n, title, items]) =>
  `<div class="cat"><span class="kicker">${n}</span><h2>${title}</h2></div>` +
  items.map(([no, name, prod, desc, price, veg, badge, kcal, pro, carb, fat, fib]) =>
    `<article class="dish" id="d${no}" data-veg="${veg}" data-no="${no}" tabindex="0" aria-label="${name}, details">
      <img class="thumb" src="${img(no, name)}" alt="" loading="lazy">
      <span class="no">${no}</span>
      <span>
        <span class="name">${name}${badge ? `<span class="bdg">${badge}</span>` : ''}</span>
        <span class="meta"><i class="${veg ? 'v' : 'nv'}" title="${veg ? 'Veg' : 'Non-veg'}"></i>${prod}</span>
        <span class="desc" style="display:block">${desc}</span>
        <span class="nutri"><span><b>${kcal}</b> kcal</span><span><b>${pro}g</b> protein</span><span><b>${carb}g</b> carbs</span><span><b>${fat}g</b> fat</span><span><b>${fib}g</b> fibre</span></span>
        ${badge.startsWith('PCOS') ? `<span class="note" style="display:block">${PCOS_NOTE}</span>` : ''}
      </span>
      <span class="price">₹${price}</span>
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
  let cart = {}; try { cart = JSON.parse(localStorage.getItem('fk-cart')) || {}; } catch {}
  const rs = n => '₹' + n;
  const lines = () => Object.entries(cart).filter(([no]) => DISH[no]).map(([no, q]) => ({ no, q, name: DISH[no][1], price: DISH[no][4] }));
  const total = () => lines().reduce((t, l) => t + l.q * l.price, 0);
  const stepper = (no, q) => q
    ? `<button type="button" data-d="-1" data-no="${no}" aria-label="Remove one">−</button><b>${q}</b><button type="button" data-d="1" data-no="${no}" aria-label="Add one">+</button>`
    : `<button type="button" class="add" data-d="1" data-no="${no}">Add +</button>`;
  const render = () => {
    localStorage.setItem('fk-cart', JSON.stringify(cart));
    $$('.qty[data-no]').forEach(el => el.innerHTML = stepper(el.dataset.no, cart[el.dataset.no] || 0));
    const L = lines(), n = L.reduce((t, l) => t + l.q, 0);
    $('.cartbar').classList.toggle('on', n > 0);
    $('.cartbar .cnt').textContent = `${n} item${n === 1 ? '' : 's'} · ${rs(total())}`;
    $('#cart .items').innerHTML = L.map(l => `<li><span>${l.name}<small>${rs(l.price)} each</small></span><span class="qty">${stepper(l.no, l.q)}</span><b>${rs(l.q * l.price)}</b></li>`).join('')
      || '<li class="empty">Your cart is empty.</li>';
    $('#cart .sum b').textContent = rs(total());
    $('#cart [type=submit]').disabled = !n;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    const q = (cart[b.dataset.no] || 0) + +b.dataset.d;
    q > 0 ? cart[b.dataset.no] = q : delete cart[b.dataset.no];
    render();
  });
  $('.cartbar').addEventListener('click', () => cartUI.showModal());
  $('#cart .x').addEventListener('click', () => cartUI.close());
  cartUI.addEventListener('click', e => { if (e.target === cartUI) cartUI.close(); });  // backdrop click
  $('#cart .locate').addEventListener('click', e => {
    const btn = e.currentTarget, f = cartUI.querySelector('[name=location]');
    if (!navigator.geolocation) return;
    btn.textContent = 'Locating…';
    navigator.geolocation.getCurrentPosition(
      p => { f.value = `https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`; btn.textContent = 'Location added'; },
      () => { btn.textContent = 'Couldn’t get location, type it instead'; }, { enableHighAccuracy: true, timeout: 10000 });
  });
  cartUI.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const msg = ['Hi FORKYA! New order:', '',
      ...lines().map((l, i) => `${i + 1}. ${l.name} x ${l.q} = ${rs(l.q * l.price)}`), '',
      `Total: ${rs(total())}`, '',
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Location: ${f.location}`, `Address: ${f.address}`].join('\n');
    localStorage.setItem('fk-me', JSON.stringify({ name: f.name, phone: f.phone, location: f.location, address: f.address }));
    window.open(wa(msg), '_blank', 'noopener');
    cart = {}; render(); cartUI.close();
  });
  // Customer details are remembered in this browser for the next order.
  const form = cartUI.querySelector('form');
  try { Object.entries(JSON.parse(localStorage.getItem('fk-me')) || {}).forEach(([k, v]) => form[k] && (form[k].value = v)); } catch {}

  // Dish detail popup.
  const pop = $('#dish');
  const openDish = no => {
    const [, name, prod, desc, price, veg, badge, kcal, pro, carb, fat, fib] = DISH[no];
    pop.querySelector('.body').innerHTML = `
      <img src="${img(no, name)}" alt="${name}">
      <span class="kicker">${no}${badge ? ` · <span class="bdg">${badge}</span>` : ''}</span>
      <h2 class="display">${name}</h2>
      <p class="meta"><i class="${veg ? 'v' : 'nv'}"></i>${prod} · ${veg ? 'Veg' : 'Non-veg'}</p>
      <p class="desc">${desc}</p>
      <ul class="nut"><li><b>${kcal}</b>kcal</li><li><b>${pro}g</b>protein</li><li><b>${carb}g</b>carbs</li><li><b>${fat}g</b>fat</li><li><b>${fib}g</b>fibre</li></ul>
      ${badge.startsWith('PCOS') ? `<p class="note">${PCOS_NOTE}</p>` : ''}
      <div class="buy"><span class="price">${rs(price)}</span><span class="qty" data-no="${no}"></span></div>`;
    render(); pop.showModal();
  };
  const card = e => e.target.closest('.dish, .gcard[data-no]');
  document.addEventListener('click', e => { const d = card(e); if (d && !e.target.closest('[data-d]')) openDish(d.dataset.no); });
  document.addEventListener('keydown', e => { const d = card(e); if (d && e.target === d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDish(d.dataset.no); } });
  pop.querySelector('.x').addEventListener('click', () => pop.close());
  pop.addEventListener('click', e => { if (e.target === pop) pop.close(); });
  pop.querySelector('.tocart').addEventListener('click', () => { pop.close(); cartUI.showModal(); });
  render();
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
      .from('.reveal img', { scale: 1.3, duration: 1, ease: 'none' }, .3);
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
