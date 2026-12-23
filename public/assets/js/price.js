/* price.js: the one price engine. The home page, product page, quote page, printed quotation and WhatsApp message all use it.

   material  = area (m²) × sheets in one piece × quantity × paper rate × (1 + wastage)
   printing  = quantity × base rate × size scale × colour factor
   finishing = quantity × size scale × sum of the finish rates
   setup     = the product's setup fee, or CONFIG.setupFeeDefault
   rush      = subtotal × rush percent,  VAT = (subtotal + rush) × VAT percent
   Every line is rounded to whole taka first, so the lines always add up to the total. */
'use strict';
window.Price = (function () {
  const MM = { mm: 1, in: 25.4, ft: 304.8 }, find = (l, id) => l.find((x) => x.id === id);
  const product = (id) => find(PRODUCTS, id) || null, paper = (id) => find(PAPERS, id) || null;
  const num = (v) => Number(v).toLocaleString('en-IN');
  const paperName = (p) => p.name + ' ' + p.gsm + ' gsm';
  const COLOUR = { '1/0': 'One colour, one side', '4/0': 'Full colour, one side', '4/1': 'Full colour front, one colour back', '4/4': 'Full colour, both sides' };
  const round1 = (v) => Math.round(v * 10) / 10;
  /* Turns anything (URL, storage, form) into a valid specification. */
  function clean(s) {
    s = s && typeof s === 'object' ? s : {}; const p = product(s.product) || PRODUCTS[0];
    const o = { product: p.id, size: find(p.sizes, s.size) ? s.size : p.sizes[0].id, paper: p.papers.includes(s.paper) ? s.paper : p.papers[0], colour: p.colours.includes(s.colour) ? s.colour : p.colour, finish: [], qty: p.qty, rush: !!s.rush && p.rush !== false };
    if (p.custom && s.size === 'custom') { o.size = 'custom'; ['cw', 'ch'].forEach((k) => { const v = Number(s[k]); o[k] = round1(UI.clamp(v > 0 ? v : 4, p.custom.min, p.custom.max)); }); }
    const groups = {}; (Array.isArray(s.finish) ? s.finish : p.preset || []).forEach((f) => { if (!Object.hasOwn(p.finishes, f) || o.finish.includes(f)) return; const g = FINISHES[f].group; if (g && groups[g]) return; if (g) groups[g] = 1; o.finish.push(f); });
    const q = Math.floor(Number(s.qty)); if (q > 0) o.qty = UI.clamp(q, p.minQty, CONFIG.maxQty); return o;
  }
  const areaOf = (z) => z.w * MM[z.unit] * z.h * MM[z.unit] / 1e6;
  function size(s) {
    const p = product(s.product); if (s.size !== 'custom') return find(p.sizes, s.size);
    const base = p.sizes[0], z = { id: 'custom', name: 'Your size', w: s.cw, h: s.ch, unit: base.unit }; z.scale = areaOf(z) / areaOf(base); return z;
  }
  const sizeText = (z) => z.name + ', ' + (z.flat ? 'flat ' : '') + z.w + ' × ' + z.h + ' ' + z.unit;
  function quote(spec) {
    const s = clean(spec), p = product(s.product), z = size(s), pp = paper(s.paper), k = z.scale || 1, r = Math.round;
    const area = areaOf(z), sheets = p.sheets || 1, m2 = area * sheets * s.qty, factor = CONFIG.printFactor[s.colour] || 1;
    const material = r(m2 * pp.ratePerSqm * (1 + CONFIG.wastagePercent / 100)), printing = r(s.qty * p.baseRatePerUnit * k * factor), finishing = r(s.qty * k * s.finish.reduce((t, f) => t + p.finishes[f], 0));
    const setup = p.setupFee == null ? CONFIG.setupFeeDefault : p.setupFee, subtotal = material + printing + finishing + setup;
    const rush = s.rush ? r(subtotal * CONFIG.rush.percent / 100) : 0, vat = r((subtotal + rush) * CONFIG.vatPercent / 100), total = subtotal + rush + vat;
    return { spec: s, p, size: z, paper: pp, m2, scale: k, factor, material, printing, finishing, setup, subtotal, rush, vat, total, unit: total / s.qty };
  }
  const unit = (v) => CONFIG.currency + (v >= 100 ? Math.round(v).toLocaleString('en-IN') : v.toFixed(2));
  const rate = (v) => CONFIG.currency + String(Math.round(v * 100) / 100);
  /* Lowest unit price: the largest preset quantity with the usual options. */
  const from = (p) => { const q = p.qtySteps[p.qtySteps.length - 1]; return { qty: q, unit: quote({ product: p.id, qty: q }).unit }; };
  const finishNames = (s) => s.finish.map((f) => FINISHES[f].name);
  const rows = (q) => [
    ['c', 'Paper', num(Math.round(q.m2 * 100) / 100) + ' m² × ' + rate(q.paper.ratePerSqm) + ' + ' + CONFIG.wastagePercent + '% waste', q.material],
    ['m', 'Printing', num(q.spec.qty) + ' × ' + rate(q.p.baseRatePerUnit * q.scale * q.factor), q.printing],
    ['y', 'Finishing', finishNames(q.spec).join(', ') || 'None chosen', q.finishing],
    ['k', 'Setup', 'Plates and machine setup', q.setup]];
  const query = (s) => { const u = new URLSearchParams({ product: s.product, size: s.size, paper: s.paper, colour: s.colour, finish: s.finish.join('.'), qty: s.qty }); if (s.rush) u.set('rush', '1'); if (s.size === 'custom') { u.set('cw', s.cw); u.set('ch', s.ch); } return u.toString(); };
  function fromQuery(text) { const u = new URLSearchParams(text), o = {}; if (!product(u.get('product'))) return null; u.forEach((v, k) => { o[k] = v; }); if (u.has('finish')) o.finish = u.get('finish').split('.').filter(Boolean); o.rush = u.get('rush') === '1'; return clean(o); }
  /* ---------- dates, Dhaka time ---------- */
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  /* The day a job is ready when the proof is approved on the given day. Weekly holidays are not counted. */
  function ready(q, at) { let d = UI.addDays(at || now(), 0), n = q.spec.rush ? Math.ceil(CONFIG.rush.hours / 24) : q.p.leadDays; while (n > 0) { d = UI.addDays(d, 1); if (d.getDay() !== CONFIG.weeklyHoliday) n--; } return d; }
  const deliveryFee = (total, how, district) => how !== 'deliver' ? 0 : total >= CONFIG.delivery.freeAbove ? 0 : district === 'Dhaka' ? CONFIG.delivery.insideDhaka : CONFIG.delivery.outsideDhaka;
  return { MM, COLOUR, product, paper, paperName, clean, size, sizeText, areaOf, quote, unit, rate, num, from, finishNames, rows, query, fromQuery, now, ready, deliveryFee };
})();
