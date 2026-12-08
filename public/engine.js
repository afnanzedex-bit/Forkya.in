// Copied unchanged from "FORKYA_Website finalll.html" (shared 2026-12-08), <script id="forkya-engine">.
// main.js reads it. Replace this file as a whole when a newer version of that page arrives.
/* FORKYA Lunch Subscription – rule-based engine (framework-free, testable).
   Usage: const E = ForkyaEngine(DATA);  All functions are pure except where noted. */
(function (root) {
  const NUTRI_KEYS = ['kcal', 'protein', 'carbs', 'fat', 'fibre'];
  const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const SYNONYMS = {
    EGG: ['egg', 'eggs', 'mutta'], MILK: ['milk', 'dairy', 'lactose', 'yoghurt', 'yogurt', 'curd', 'butter', 'cheese', 'paneer', 'cream'],
    GLUTEN: ['gluten', 'wheat', 'pasta', 'maida', 'atta'], SOY: ['soy', 'soya', 'tofu']
  };
  const NOT_IN_RECIPES = ['peanut', 'groundnut', 'nut', 'cashew', 'almond', 'walnut', 'pista', 'sesame', 'til', 'fish', 'prawn', 'shrimp', 'shellfish', 'crab', 'seafood', 'mustard', 'coconut'];

  function ForkyaEngine(D) {
    const P = () => D.products;

    /* ---------- nutrition from ingredient quantities ---------- */
    function calcFromQuantities(quantities) {
      if (!quantities || !Object.keys(quantities).length) return null;
      const db = D.ingredientNutritionPer100g || {}, tot = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
      let weight = 0;
      for (const [ing, grams] of Object.entries(quantities)) {
        const per = db[ing];
        if (grams == null || grams === '' || isNaN(+grams) || !per) return null;
        for (const k of NUTRI_KEYS) { if (per[k] == null || isNaN(+per[k])) return null; tot[k] += (+grams) * (+per[k]) / 100; }
        weight += +grams;
      }
      for (const k of NUTRI_KEYS) tot[k] = Math.round(tot[k] * (k === 'kcal' ? 1 : 10)) / (k === 'kcal' ? 1 : 10);
      return { nutrition: tot, servingWeightG: Math.round(weight) };
    }
    function quantitiesComplete(p, q) { return !!q && p.ingredients.every(i => q[i] != null && q[i] !== ''); }

    /* Returns {status, nutrition|null, servingWeightG|null, label} for a product + profile.
       status: CALCULATED | MENU_ESTIMATE | PENDING_VERIFICATION */
    function nutritionFor(p, profileKey) {
      const std = p.standard;
      const stdCalc = quantitiesComplete(p, std.quantities) ? calcFromQuantities(std.quantities) : null;
      const standardResult = stdCalc
        ? { status: 'CALCULATED', nutrition: stdCalc.nutrition, servingWeightG: stdCalc.servingWeightG, label: 'Calculated from standard recipe quantities (draft)' }
        : { status: 'MENU_ESTIMATE', nutrition: std.nutrition, servingWeightG: std.servingWeightG, label: 'Standard recipe · preliminary menu estimate' };
      if (profileKey === 'BALANCED') return standardResult;
      const prof = p.profiles[profileKey] || {};
      const c = quantitiesComplete(p, prof.quantities) ? calcFromQuantities(prof.quantities) : null;
      if (c) return { status: 'CALCULATED', nutrition: c.nutrition, servingWeightG: c.servingWeightG, label: 'Calculated from ' + D.profiles[profileKey].label + ' recipe quantities (draft)' };
      if (prof.nutrition && prof.status === 'VERIFIED') return { status: 'VERIFIED', nutrition: prof.nutrition, servingWeightG: prof.servingWeightG, label: 'Verified by FORKYA nutrition team' };
      return { status: 'PENDING_VERIFICATION', nutrition: null, servingWeightG: null, label: 'RECIPE PROFILE PENDING VERIFICATION', standardRef: standardResult };
    }
    /* nutrition used for ranking: profile value when known, else standard estimate */
    function rankingNutrition(p, profileKey) {
      const r = nutritionFor(p, profileKey);
      return r.nutrition || r.standardRef.nutrition;
    }

    /* ---------- profile selection ---------- */
    function selectProfile(a) {
      if (a.version && D.profiles[a.version]) return a.version;      // customer chose a version directly
      const opt = (D.questionnaire.goal.options || []).find(o => o.value === a.goal);
      if (opt && opt.profile) return opt.profile;
      switch (a.goal) {
        case 'fat_loss': return 'FAT_LOSS';
        case 'muscle_gain': return 'MUSCLE_GAIN';
        case 'protein': return (a.activity === 'moderate' || a.activity === 'very') ? 'MUSCLE_GAIN' : 'BALANCED';
        default: return 'BALANCED';
      }
    }
    /* focus is multi-select (max 3). Returns an ordered list of priorities. */
    function selectPriorities(a) {
      const f = (Array.isArray(a.focus) ? a.focus : [a.focus]).filter(v => v && v !== 'none');
      let pr = f.length ? [...new Set(f)].slice(0, 3) : [{ fat_loss: 'fatloss', muscle_gain: 'protein', protein: 'protein', maintain: 'balanced', balanced: 'balanced' }[a.goal] || 'balanced'];
      const trains = a.activity === 'very' || a.workout === '3-4' || a.workout === '5+';
      if (trains && a.goal !== 'fat_loss' && !pr.includes('protein') && pr.length < 3) pr = [...pr, 'protein'];
      return pr;
    }
    function selectPriority(a) { return selectPriorities(a)[0]; }

    /* ---------- hard filters ---------- */
    function allAvoidOptions() { return (D.questionnaire.avoid && D.questionnaire.avoid.groups || []).flatMap(g => g.options); }
    function productAllergens(p) { return [...new Set(p.ingredients.flatMap(i => (D.ingredients[i] || {}).allergens || []))]; }

    function parseOther(text) {
      const out = { allergens: [], ingredients: [], unmatched: [], notInRecipes: [] };
      if (!text || !text.trim()) return out;
      text.toLowerCase().split(/[,;/]+|\band\b/).map(s => s.trim()).filter(Boolean).forEach(term => {
        let hit = false;
        for (const [al, words] of Object.entries(SYNONYMS)) if (words.some(w => term.includes(w))) { out.allergens.push(al); hit = true; }
        for (const [key, ing] of Object.entries(D.ingredients)) {
          const nm = ing.name.toLowerCase().replace(/\(.*?\)/g, '').trim();
          const words = nm.split(/[\s/]+/).filter(w => w.length > 3);
          const st = x => x.replace(/(es|s)$/, ''), tw = term.split(/\s+/).filter(x => x.length > 3).map(st);
          if (term.includes(key.replace(/_/g, ' ')) || term.includes(nm) || words.some(w => term.includes(w) || tw.some(t => st(w) === t))) {
            if (key !== 'fresh_vegetables') { out.ingredients.push(key); hit = true; }
          }
        }
        if (!hit && NOT_IN_RECIPES.some(w => term.includes(w))) { out.notInRecipes.push(term); hit = true; }
        if (!hit) out.unmatched.push(term);
      });
      out.allergens = [...new Set(out.allergens)]; out.ingredients = [...new Set(out.ingredients)];
      return out;
    }

    function filterProducts(a) {
      const opts = allAvoidOptions(), sel = (a.avoid || []).filter(v => v !== 'none');
      if (a.allergy === 'yes' && !(a.avoidOther || '').trim()) a = { ...a, avoidOther: '' };
      if (a.allergy === 'no') a = { ...a, avoidOther: '' };
      const avoidAllergens = new Set(), avoidIngr = new Set(), flags = [];
      let vegFlag = false;
      sel.forEach(v => {
        const o = opts.find(x => x.value === v); if (!o) return;
        (o.matchAllergens || []).forEach(x => avoidAllergens.add(x));
        (o.matchIngredients || []).forEach(x => avoidIngr.add(x));
        if (o.vegFlag) vegFlag = true;
        if (o.unverifiable) flags.push(`${o.label}: not listed in any FORKYA recipe, but sauces, seasonings and kitchen cross-contact are not yet verified. FORKYA must confirm before the first delivery.`);
      });
      const other = parseOther(a.avoidOther);
      other.allergens.forEach(x => avoidAllergens.add(x)); other.ingredients.forEach(x => avoidIngr.add(x));
      if (other.notInRecipes.length) flags.push(`${other.notInRecipes.join(', ')}: not used in any listed FORKYA recipe, but sauces, seasonings, cooking oil and kitchen cross-contact are not yet verified. FORKYA must confirm before the first delivery.`);
      if (other.ingredients.some(i => (D.ingredients[i] || {}).group === 'VEG')) vegFlag = true;
      if (other.unmatched.length) flags.push(`"${other.unmatched.join(', ')}" could not be matched to a listed ingredient. FORKYA must review this before confirming.`);

      const eligible = [], excluded = [];
      P().forEach(p => {
        const reasons = [];
        if (a.diet === 'veg' && (p.contains.meat || p.contains.egg)) reasons.push(p.contains.meat ? 'Contains chicken' : 'Contains egg');
        if (a.diet === 'egg' && p.contains.meat) reasons.push('Contains chicken');
        productAllergens(p).forEach(al => { if (avoidAllergens.has(al)) reasons.push('Contains ' + al.toLowerCase()); });
        p.ingredients.forEach(i => { if (avoidIngr.has(i)) reasons.push('Contains ' + D.ingredients[i].name.toLowerCase()); });
        (reasons.length ? excluded : eligible).push(reasons.length ? { product: p, reasons: [...new Set(reasons)] } : p);
      });
      if (vegFlag && eligible.some(p => p.ingredients.includes('fresh_vegetables')))
        flags.push('Some meals list "fresh vegetables" without naming them. FORKYA must confirm these do not include the vegetables you asked us to avoid.');
      if (sel.length || (a.avoidOther || '').trim())
        flags.push('Ingredient and allergen data is pending verification by FORKYA (sauces, seasonings, dressings and cross-contact).');
      return { eligible, excluded, flags, avoidAllergens: [...avoidAllergens], avoidIngredients: [...avoidIngr] };
    }

    /* ---------- ranking ---------- */
    const SCORERS = {
      protein: n => n.protein + n.protein * 4 / n.kcal * 10,
      fibre: n => n.fibre * 10 - n.kcal / 100,
      lowcal: n => -n.kcal,
      fatloss: n => (n.protein * 4 / n.kcal) * 100 + n.fibre - n.kcal / 50,
      balanced: n => {
        const p = n.protein * 4 / n.kcal * 100, c = n.carbs * 4 / n.kcal * 100, f = n.fat * 9 / n.kcal * 100;
        return -(Math.abs(p - 25) + Math.abs(c - 45) + Math.abs(f - 30));
      }
    };
    /* Multi-priority ranking: each selected priority is min–max normalised to 0..1
       across the eligible meals, then averaged (equal weight). */
    function rank(list, priorities, profileKey) {
      const pr = (Array.isArray(priorities) ? priorities : [priorities]).map(k => SCORERS[k] ? k : 'balanced');
      const rows = list.map(p => ({ p, n: rankingNutrition(p, profileKey) }));
      const parts = pr.map(k => { const raw = rows.map(r => SCORERS[k](r.n)), lo = Math.min(...raw), hi = Math.max(...raw);
        return raw.map(v => hi === lo ? 1 : (v - lo) / (hi - lo)); });
      return rows.map((r, i) => ({ ...r, scores: Object.fromEntries(pr.map((k, j) => [k, Math.round(parts[j][i] * 100) / 100])), score: parts.reduce((a, arr) => a + arr[i], 0) / pr.length }))
        .sort((a, b) => b.score - a.score || a.p.price - b.p.price || a.p.no.localeCompare(b.p.no));
    }

    function reasonsFor(x, ranked, priorities, a, f, profileKey) {
      const n = x.n, out = [], all = ranked.map(r => r.n);
      const max = k => Math.max(...all.map(v => v[k])), min = k => Math.min(...all.map(v => v[k]));
      const r1 = v => Math.round(v);
      (Array.isArray(priorities) ? priorities : [priorities]).forEach(priority => {
        if (priority === 'lowcal') out.push(n.kcal === min('kcal') ? `Lowest calories of your matches: ${n.kcal} kcal` : `Lighter option: ${n.kcal} kcal`);
        else if (priority === 'fatloss') out.push(`${r1(n.protein)} g protein for ${n.kcal} kcal, with ${r1(n.fibre)} g fibre`);
        else if (priority === 'protein') out.push(n.protein === max('protein') ? `Highest protein of your matches: ${r1(n.protein)} g` : `High protein: ${r1(n.protein)} g per bowl`);
        else if (priority === 'fibre') out.push(n.fibre === max('fibre') ? `Highest fibre of your matches: ${r1(n.fibre)} g` : `${r1(n.fibre)} g fibre per bowl`);
        else out.push(`Balanced split: ${r1(n.protein)} g protein · ${r1(n.carbs)} g carbs · ${r1(n.fat)} g fat`);
      });
      const diet = { veg: 'Vegetarian', egg: 'Eggetarian', nonveg: 'Non-vegetarian' }[a.diet];
      if (a.diet !== 'nonveg') out.push(`Fits your ${diet} preference`);
      if (f.avoidAllergens.length || f.avoidIngredients.length) out.push('Free from the listed ingredients you asked us to avoid');
      const prof = D.profiles[profileKey];
      const hasGrain = x.p.ingredients.some(i => (D.ingredients[i] || {}).group === 'GRAIN');
      const rule = profileKey === 'FAT_LOSS' && !hasGrain ? prof.rules[1] : prof.rules[0];
      out.push(profileKey === 'BALANCED' ? 'Served as our standard menu recipe' : `Prepared as the ${prof.label} version: ${rule.toLowerCase().replace(/\.$/, '')}`);
      if (x.p.houseFavourite) out.push('FORKYA house favourite');
      return out.slice(0, 5);
    }

    function recommend(a) {
      const profileKey = selectProfile(a), priorities = selectPriorities(a), priority = priorities[0], f = filterProducts(a);
      const ranked = rank(f.eligible, priorities, profileKey);
      const top = ranked.slice(0, 3).map(x => ({ ...x, reasons: reasonsFor(x, ranked, priorities, a, f, profileKey) }));
      return { profileKey, priority, priorities, ranked, top, ...f };
    }

    /* ---------- schedule (Mon–Fri only) ---------- */
    function upcomingMondays(today, count, leadDays) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (leadDays || 0));
      while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
      const out = []; for (let i = 0; i < count; i++) { out.push(new Date(d)); d.setDate(d.getDate() + 7); }
      return out;
    }
    function buildSlots(planId, startMonday, mealTimes) {
      const plan = D.plans[planId], slots = [], times = mealTimes && mealTimes.length ? mealTimes : ['LUNCH'];
      for (let w = 0; w < plan.weeks; w++) for (let i = 0; i < 5; i++) {
        const date = startMonday ? new Date(startMonday.getFullYear(), startMonday.getMonth(), startMonday.getDate() + w * 7 + i) : null;
        times.forEach(t => slots.push({ key: `w${w + 1}d${i + 1}${t[0]}`, week: w + 1, dayIndex: i, day: DAY_NAMES[i], date, mealTime: t }));
      }
      return slots;
    }
    function autofill(slots, ranked) {
      const sel = {}; if (!ranked.length) return sel;
      slots.forEach((s, i) => { sel[s.key] = ranked[(s.week - 1 + i) % ranked.length].p.id; });
      return sel;
    }

    /* ---------- pricing ---------- */
    function totals(planId, selection, mealTimes) {
      const plan = D.plans[planId], perDay = (mealTimes && mealTimes.length) || 1;
      const items = Object.values(selection).filter(Boolean).map(id => P().find(p => p.id === id));
      const mrp = items.reduce((s, p) => s + p.mrp, 0), price = items.reduce((s, p) => s + p.price, 0);
      const pct = D.pricing.discountsEnabled ? (plan.discountPercent || 0) : 0;
      const planDiscount = Math.round(price * pct / 100);
      return { count: items.length, required: plan.days * perDay, mrp, price, savings: mrp - price + planDiscount, discount: planDiscount, payable: price - planDiscount };
    }
    function startingPrice(planId, perDay) { return Math.min(...P().map(p => p.price)) * D.plans[planId].days * (perDay || 1); }
    function startingMrp(planId, perDay) { const p = P().reduce((a, b) => a.price <= b.price ? a : b); return p.mrp * D.plans[planId].days * (perDay || 1); }

    function quantitiesFor(p, key) { return key === 'BALANCED' ? p.standard.quantities : (p.profiles[key] || {}).quantities; }
    return { quantitiesFor, NUTRI_KEYS, calcFromQuantities, nutritionFor, selectProfile, selectPriority, selectPriorities, filterProducts, parseOther,
             rank, recommend, upcomingMondays, buildSlots, autofill, totals, startingPrice, startingMrp, productAllergens };
  }
  root.ForkyaEngine = ForkyaEngine;
})(typeof window !== 'undefined' ? window : globalThis);
