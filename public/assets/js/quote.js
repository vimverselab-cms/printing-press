/* quote.js: the full builder, the artwork check, the printed quotation and the WhatsApp message. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, form = $('#quote-form'), K = CONFIG; let s = Price.fromQuery(location.search) || Store.draft() || Price.clean({}), art = null, done = false; const ref = UI.ref();
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);
  const radio = (name, v, on, body, cls) => '<label class="opt ' + (cls || '') + '"><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (on ? ' checked' : '') + '>' + body + '</label>';
  /* A small outline of each size, all drawn to the same scale. */
  function outline(z, max) { const k = 34 / max, w = z.w * Price.MM[z.unit] * k, h = z.h * Price.MM[z.unit] * k; return '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="' + (20 - w / 2).toFixed(1) + '" y="' + (20 - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"/></svg>'; }
  $('#o-product').innerHTML = PRODUCTS.map((p) => radio('product', p.id, p.id === s.product, UI.img(p.image, '', 120, 120) + '<strong>' + esc(p.name) + '</strong>', 'prod')).join('');
  function options() {
    const p = Price.product(s.product), max = Math.max(...p.sizes.flatMap((z) => [z.w, z.h].map((v) => v * Price.MM[z.unit])));
    $('#o-size').innerHTML = p.sizes.map((z) => radio('size', z.id, z.id === s.size, outline(z, max) + '<strong>' + esc(z.name) + '</strong><span>' + (z.flat ? 'Flat ' : '') + z.w + ' × ' + z.h + ' ' + z.unit + '</span>', 'sz')).join('') + (p.custom ? radio('size', 'custom', s.size === 'custom', '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="9" width="30" height="22" stroke-dasharray="3 3"/></svg><strong>Your size</strong><span>Type it in ' + p.sizes[0].unit + '</span>', 'sz') : '');
    $('#o-paper').innerHTML = p.papers.map((x) => { const a = Price.paper(x); return radio('paper', x, x === s.paper, Shop.swatch(a) + '<strong>' + esc(Price.paperName(a)) + '</strong><span>' + esc(a.note) + '</span>', 'pap'); }).join('');
    $('#o-colour').innerHTML = p.colours.map((c) => radio('colour', c, c === s.colour, '<b class="num">' + c + '</b><span>' + esc(Price.COLOUR[c]) + '</span>', 'col')).join('');
    $('#o-finish').innerHTML = Object.entries(p.finishes).map(([f, r]) => '<label class="opt fin"><input type="checkbox" name="fin-' + f + '" value="' + f + '" data-finish><i class="box"></i><strong>' + esc(FINISHES[f].name) + '</strong><span>' + esc(FINISHES[f].note) + '</span><em class="num">' + Price.rate(r * (Price.size(s).scale || 1)) + '</em></label>').join(''); $('#finish-hint').hidden = !(p.finishes.matt && p.finishes.gloss);
    $('#o-qty').innerHTML = p.qtySteps.map((n) => '<button type="button" class="chip" data-qty="' + n + '">' + Price.num(n) + '</button>').join(''); $('#qty').min = p.minQty; $('#qty').max = K.maxQty; $('#qty-hint').textContent = 'From ' + Price.num(p.minQty) + ' to ' + Price.num(K.maxQty) + (p.sheets ? '. Each one has ' + p.sheets + ' ' + p.sheetName + '.' : '.');
    if (p.custom) { $('#custom-hint').textContent = 'From ' + p.custom.min + ' to ' + p.custom.max + ' ' + p.sizes[0].unit + ' on each side.'; ['cw', 'ch'].forEach((k) => { $('#' + k).min = p.custom.min; $('#' + k).max = p.custom.max; }); }
    const no = p.rush === false; $('#rush').disabled = no; $('#rush-text').textContent = no ? 'Not possible for ' + p.name.toLowerCase() + '. They need ' + p.leadDays + ' working days.' : 'Ready ' + K.rush.hours + ' hours after you approve the proof. Adds ' + K.rush.percent + '%.';
  }
  /* The job drawn to scale, with 3 mm bleed (dashed) around the trim line. */
  function draw(q) {
    const z = q.size, w = z.w * Price.MM[z.unit], h = z.h * Price.MM[z.unit], k = Math.min(230 / w, 128 / h), W = w * k, H = h * k, x = 160 - W / 2, y = 92 - H / 2, b = Math.max(4, 3 * k), g = 7, L = 11;
    const corner = (a, c, dx, dy) => '<path d="M' + (a + dx * g) + ' ' + c + 'h' + dx * L + 'M' + a + ' ' + (c + dy * g) + 'v' + dy * L + '"/>', f = (n) => n.toFixed(1), has = (n) => q.spec.finish.includes(n), r = has('round') ? 9 : 1.5;
    const front = art && art.url ? '<clipPath id="trim"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(W) + '" height="' + f(H) + '" rx="' + r + '"/></clipPath><image href="' + art.url + '" x="' + f(x) + '" y="' + f(y) + '" width="' + f(W) + '" height="' + f(H) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#trim)"/>'
      : '<g opacity=".9"><rect x="' + f(x + W * .09) + '" y="' + f(y + H * .14) + '" width="' + f(W * .3) + '" height="' + f(H * .1) + '" fill="' + (q.spec.colour[0] === '1' ? '#121212' : '#1D4ED8') + '"/><rect x="' + f(x + W * .09) + '" y="' + f(y + H * .74) + '" width="' + f(W * .46) + '" height="' + f(H * .04) + '" fill="#12121288"/><rect x="' + f(x + W * .09) + '" y="' + f(y + H * .82) + '" width="' + f(W * .34) + '" height="' + f(H * .04) + '" fill="#12121288"/>' + (q.spec.colour[0] === '1' ? '' : ['#22C1E8', '#E6357A', '#FFC61A'].map((c, i) => '<circle cx="' + f(x + W * .74 + i * Math.min(W, H) * .09) + '" cy="' + f(y + H * .26) + '" r="' + f(Math.min(W, H) * .08) + '" fill="' + c + '" style="mix-blend-mode:multiply"/>').join('')) + '</g>';
    const holes = has('eyelet') ? [[8, 8], [W - 8, 8], [8, H - 8], [W - 8, H - 8], [W / 2, 8], [W / 2, H - 8]].map((c) => '<circle cx="' + f(x + c[0]) + '" cy="' + f(y + c[1]) + '" r="3" fill="none" stroke="#7a8290" stroke-width="1.6"/>').join('') : '', punch = has('punch') ? '<rect x="' + f(160 - 9) + '" y="' + f(y + 6) + '" width="18" height="4" rx="2" fill="#7a8290"/>' : '', perf = has('perforate') ? '<path d="M' + f(x) + ' ' + f(y + H * .1) + 'h' + f(W) + '" stroke="#7a8290" stroke-dasharray="3 3"/>' : '', fold = has('fold') || has('crease') || has('staple') ? '<path d="M160 ' + f(y) + 'v' + f(H) + '" stroke="#7a8290" stroke-dasharray="6 4"/>' : '';
    return '<svg viewBox="0 0 320 184" role="img" aria-label="' + esc(q.p.name + ', ' + Price.sizeText(z)) + ', drawn to scale">' + '<rect class="bleed" x="' + f(x - b) + '" y="' + f(y - b) + '" width="' + f(W + 2 * b) + '" height="' + f(H + 2 * b) + '"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(W) + '" height="' + f(H) + '" rx="' + r + '" fill="' + q.paper.swatch + '" stroke="#0000002e"/>' + front + holes + punch + perf + fold + '<g class="marks">' + corner(x, y, -1, -1) + corner(x + W, y, 1, -1) + corner(x, y + H, -1, 1) + corner(x + W, y + H, 1, 1) + '</g><text x="160" y="' + Math.min(182, y + H + 21).toFixed(1) + '" text-anchor="middle">' + z.w + ' ' + z.unit + '</text><text x="' + f(Math.max(16, x - 21)) + '" y="96" text-anchor="middle" transform="rotate(-90 ' + f(Math.max(16, x - 21)) + ' 92)">' + z.h + ' ' + z.unit + '</text></svg>';
  }
  const v = (id) => $('#' + id).value.trim(), how = () => ($('input[name=how]:checked') || {}).value;
  function artCheck(q) {
    const box = $('#art-msg'); $('#art-clear').hidden = !art; if (!art) { box.textContent = 'PDF, AI, PSD, JPG or PNG. The file stays on your device; you attach it in WhatsApp yourself.'; box.className = 'hint'; return; }
    if (!art.w) { box.className = 'hint'; box.innerHTML = '<strong>' + esc(art.name) + '</strong> chosen. We check bleed, fonts and colours by hand.'; return; }
    const inch = [q.size.w, q.size.h].map((n) => n * Price.MM[q.size.unit] / 25.4), straight = Math.min(art.w / inch[0], art.h / inch[1]), turned = Math.min(art.h / inch[0], art.w / inch[1]), dpi = Math.floor(Math.max(straight, turned) + 0.01), need = q.p.dpi || 300; art.dpi = dpi;
    box.className = dpi >= need ? 'good' : 'warn'; box.innerHTML = '<strong>' + esc(art.name) + '</strong>, ' + Price.num(art.w) + ' × ' + Price.num(art.h) + ' px. At this size that is about ' + Price.num(dpi) + ' dpi. ' + (dpi >= need ? 'Sharp enough for this job.' : 'We suggest ' + need + ' dpi or more, so small text may look soft.');
  }
  function render() {
    if (done) return; const q = Price.quote(s); s = q.spec; Store.setDraft(s);
    ['size', 'paper', 'colour'].forEach((n) => $$('input[name=' + n + ']').forEach((x) => { x.checked = x.value === s[n]; })); $$('[data-finish]').forEach((x) => { x.checked = s.finish.includes(x.value); $('em', x.parentNode).textContent = Price.rate(q.p.finishes[x.value] * q.scale) + ' each'; }); $$('[data-qty]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.qty === s.qty)));
    if (document.activeElement !== $('#qty')) $('#qty').value = s.qty; $('#rush').checked = s.rush; $('#custom').hidden = s.size !== 'custom'; if (s.size === 'custom') ['cw', 'ch'].forEach((k) => { if (document.activeElement !== $('#' + k)) $('#' + k).value = s[k]; });
    $('#less').disabled = s.qty <= q.p.minQty; $('#more').disabled = s.qty >= K.maxQty;
    const known = how() !== 'deliver' || !!v('district') || q.total >= K.delivery.freeAbove, fee = known ? Price.deliveryFee(q.total, how(), v('district')) : 0, pay = q.total + fee;
    $('#sum-name').textContent = q.p.name + ', ' + Price.num(s.qty); $('#proof').innerHTML = draw(q); $('#sum-bar').innerHTML = Shop.bar(q);
    $('#sum-rows').innerHTML = Shop.rows(q, true) + Shop.sums(q) + '<div class="tot"><dt>Total</dt><dd>' + money(q.total) + '</dd></div><div><dt>' + (how() === 'deliver' ? 'Delivery' : 'Collect from the press') + '</dt><dd>' + (!known ? 'Choose a district' : fee ? money(fee) : 'Free') + '</dd></div>';
    Shop.tick($$('[data-total]'), pay); $('#sum-unit').textContent = Price.unit(q.unit) + ' each before delivery'; $('#sum-ready').textContent = 'Approve the proof today and it is ready about ' + UI.niceDate(Price.ready(q)) + '.'; $('#addr').hidden = how() !== 'deliver'; artCheck(q); return { q, fee, pay, known };
  }
  /* ---------- printed quotation ---------- */
  function slip() {
    const r = render(), q = r.q, n = Price.now(), row = (a, b, c) => '<tr><td>' + esc(a) + '</td><td>' + esc(b) + '</td><td>' + c + '</td></tr>', who = [v('name'), UI.cleanPhone(v('phone')), how() === 'deliver' ? [v('address'), v('district')].filter(Boolean).join(', ') : 'Collects from the press'].filter(Boolean);
    $('#slip').innerHTML = '<header><div><strong>' + esc(K.brandName) + '</strong><p>' + esc(K.contact.address) + '<br>' + esc(K.contact.phone) + ' · ' + esc(K.contact.email) + '</p></div><div><h1>Quotation</h1><p>Ref ' + ref + '<br>Date ' + UI.niceDate(n) + ' ' + n.getFullYear() + '<br>Valid until ' + UI.niceDate(UI.addDays(n, K.validDays)) + '</p></div></header>' + (who.length ? '<p>For: ' + esc(who.join(' · ')) + '</p>' : '') + '<h2>' + esc(q.p.name) + '</h2><p>' + esc(Shop.describe(q)) + '</p><table><thead><tr><th>Item</th><th>How it is worked out</th><th>Amount</th></tr></thead><tbody>' + Price.rows(q).map((x) => row(x[1], x[2], money(x[3]))).join('') + row('Subtotal', '', money(q.subtotal)) + (q.rush ? row('Rush', K.rush.percent + '% of the subtotal, ' + K.rush.hours + ' hours', money(q.rush)) : '') + row('VAT', K.vatPercent + '%', money(q.vat)) + row('Total', Price.unit(q.unit) + ' each', '<b>' + money(q.total) + '</b>') + (how() === 'deliver' ? row('Delivery', v('district') || 'District not chosen', r.known ? money(r.fee) : 'To add') + (r.known ? row('To pay', '', '<b>' + money(r.pay) + '</b>') : '') : '') + '</tbody></table><p>This is an estimate from the website. The press confirms the price and the date after checking your artwork.</p>';
  }
  addEventListener('beforeprint', () => { if (!done) slip(); }); $('#print').addEventListener('click', () => { slip(); window.print(); });
  const brief = (q) => UI.lines(K.brandName + ' estimate, ref ' + ref, q.p.name + ': ' + Shop.describe(q), Price.rows(q).map((r) => r[1] + ' ' + money(r[3])).join(', '), 'Subtotal ' + money(q.subtotal) + (q.rush ? ', rush ' + money(q.rush) : '') + ', VAT ' + money(q.vat), 'Total ' + money(q.total) + ' (' + Price.unit(q.unit) + ' each), before delivery', 'Valid until ' + UI.niceDate(UI.addDays(Price.now(), K.validDays)));
  $('#copy').addEventListener('click', () => UI.copy(brief(Price.quote(s)))); $('#save').addEventListener('click', (e) => { Store.add(s); Shop.saved(e.currentTarget); });
  /* ---------- fields ---------- */
  $('#district').insertAdjacentHTML('beforeend', UI.DISTRICTS.map((d) => '<option>' + esc(d) + '</option>').join(''));
  const c = Store.client(); if (c) { UI.fill(form, { name: c.name, phone: c.phone, district: c.district, address: c.address, keep: true }); $('#forget').hidden = false; }
  $('#forget').addEventListener('click', () => { Store.clearClient(); UI.fill(form, { name: '', phone: '', district: '', address: '', keep: false }); $('#forget').hidden = true; render(); $('#name').focus(); UI.toast('Saved details removed'); });
  const pay = () => ($('input[name=pay]:checked') || {}).value;
  function payment() { const p = pay(), cash = p === 'Cash'; $('#trx-field').hidden = cash; $('#pay-how').textContent = cash ? 'Pay when you collect the job or when the rider hands it over.' : 'After we confirm the price, send the money to ' + (p === 'Bank' ? K.payments.bank : K.payments[p.toLowerCase()] + ' (' + p + ')') + '.'; }
  const step = (d) => { const p = Price.product(s.product), l = p.qtySteps, by = p.minQty; s.qty = d > 0 ? (s.qty < l[l.length - 1] ? l.find((n) => n > s.qty) : s.qty + by) : (s.qty > l[l.length - 1] ? Math.max(l[l.length - 1], s.qty - by) : [...l].reverse().find((n) => n < s.qty) || p.minQty); render(); $('#qty').value = s.qty; };
  $('#less').addEventListener('click', () => step(-1)); $('#more').addEventListener('click', () => step(1));
  const typed = (id, on) => { const el = $('#' + id); el.addEventListener('input', () => { if (Number(el.value) > 0) { s[on] = Number(el.value); render(); } }); el.addEventListener('blur', () => { const was = el.value; el.value = s[on]; if (was !== '' && Number(was) !== s[on]) UI.toast('Changed to ' + Price.num(s[on]) + ', the nearest we can do', 'info'); }); };
  typed('qty', 'qty'); typed('cw', 'cw'); typed('ch', 'ch');
  form.addEventListener('change', (e) => {
    const t = e.target; if (done || ['qty', 'cw', 'ch'].includes(t.id)) return;
    if (t.name === 'product') { s = Price.clean({ product: t.value, rush: s.rush }); options(); $('#qty').value = s.qty; } else if (['size', 'paper', 'colour'].includes(t.name)) s[t.name] = t.value;
    else if (t.matches('[data-finish]')) { const g = FINISHES[t.value].group; s.finish = s.finish.filter((f) => f !== t.value && !(t.checked && g && FINISHES[f].group === g)); if (t.checked) s.finish.push(t.value); } else if (t.id === 'rush') s.rush = t.checked; else if (t.name === 'pay') payment(); else if (t.id === 'art') return pick(t.files[0]); render();
  });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-qty]'); if (b && !done) { s.qty = +b.dataset.qty; render(); $('#qty').value = s.qty; } });
  function pick(file) {
    if (art && art.url) URL.revokeObjectURL(art.url); art = null; if (!file) { render(); return; } const me = art = { name: file.name.slice(0, 80) };
    if (/^image\/(png|jpeg|webp|gif)$/.test(file.type) && file.size < 6e7) { const url = URL.createObjectURL(file), im = new Image(); im.onload = () => { if (art !== me) { URL.revokeObjectURL(url); return; } me.w = im.naturalWidth; me.h = im.naturalHeight; me.url = url; render(); }; im.onerror = () => { URL.revokeObjectURL(url); render(); }; im.src = url; } render();
  }
  $('#art-clear').addEventListener('click', () => { $('#art').value = ''; pick(null); $('#art').focus(); });
  const wide = matchMedia('(min-width:1024px)'), fold = () => { $('#sum-d').open = wide.matches; }; fold(); wide.addEventListener('change', fold); $('#sum-d summary').addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); });
  options(); $('#qty').value = s.qty; payment(); render();
  /* ---------- send ---------- */
  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (done) return; const f = UI.values(form), del = f.how === 'deliver', err = [];
    if (f.name.length < 2) err.push(['name', 'Enter your name']); if (!UI.phoneOk(f.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
    if (del && !f.district) err.push(['district', 'Choose a district']); if (del && f.address.length < 6) err.push(['address', 'Enter the delivery address']);
    if (f.pay !== 'Cash' && f.trx && !/^[A-Za-z0-9-]{6,30}$/.test(f.trx)) err.push(['trx', 'Check the transaction ID. Never enter a PIN here']); if (!f.ack) err.push(['ack', 'Tick the box to show you know this is an estimate']);
    if (!UI.report($('#errors'), err)) return;
    const { q, fee, pay: due } = render(), n = Price.now(), fins = Price.finishNames(s).join(' + '), F = UI.fields, note = Array.from(f.note);
    const text = UI.fit((i) => UI.lines('🖨️ PRINT QUOTE REQUEST — Ref: ' + ref, F(['👤 Name', f.name], ['📞', UI.cleanPhone(f.phone)], ['📍', del ? f.district : 'Collects from the press']), del ? 'Address: ' + f.address : null,
      '📄 Product: ' + q.p.name + ' [' + q.p.id + '] · ' + Price.sizeText(q.size) + ' · ' + Price.paperName(q.paper), '🎨 Print: ' + s.colour + (fins ? ' · Finishing: ' + fins : ''), '🔢 Quantity: ' + Price.num(s.qty) + ' · ⚡ Rush: ' + (s.rush ? 'yes (' + K.rush.hours + 'h)' : 'no'),
      '💰 Material: ' + money(q.material) + ' · Print: ' + money(q.printing) + ' · Finishing: ' + money(q.finishing) + ' · Setup: ' + money(q.setup), '🧾 Subtotal: ' + money(q.subtotal) + (q.rush ? ' · Rush: ' + money(q.rush) : '') + ' · VAT: ' + money(q.vat),
      F(['💵 Total', money(q.total)], ['Payment', f.pay], ['TrxID', f.pay === 'Cash' ? '' : f.trx]), del ? '🚚 Delivery: ' + (fee ? money(fee) : 'free') + ' · To pay: ' + money(due) : null,
      '📎 Artwork: ' + (art ? art.name + (art.dpi ? ' (' + art.dpi + ' dpi)' : '') + ', I will attach it here' : 'not ready yet'), i && note.length ? '📝 Note: ' + note.slice(0, i * 20).join('') + (note.length > i * 20 ? '…' : '') : null, 'Time: ' + UI.niceDate(n) + ', ' + UI.pad(n.getHours()) + ':' + UI.pad(n.getMinutes())), Math.ceil(note.length / 20));
    if (f.keep) Store.setClient({ name: f.name, phone: UI.cleanPhone(f.phone), district: f.district, address: f.address }); else Store.clearClient();
    slip(); done = true; Store.add(s, ref); UI.store.del(K.storageKeys.quote); const link = UI.send(text, { ref, product: q.p.id, qty: s.qty, total: q.total, due }); const bar = $('.action-bar'); if (bar) bar.remove(); document.body.classList.remove('has-bar');
    UI.success($('#quote-view'), { title: 'Your quote is ready to send', text: 'Press send in WhatsApp' + (art ? ' and attach ' + art.name : '') + '. We check the artwork, confirm ' + money(due) + ' and send a proof before we print.', ref, link, actions: '<button type="button" class="btn btn-ghost" id="print-again">' + icon('printer') + ' Print the quotation</button><a class="btn btn-ghost" href="/quote">New quote</a>' });
    $('#print-again').addEventListener('click', () => window.print());
  });
})();
