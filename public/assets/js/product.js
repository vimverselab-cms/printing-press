/* product.js: one product, its options and a quick quote. */
'use strict';
(function () {
  const { $, $$, esc, money } = UI, p = Price.product(UI.param('id'));
  if (!p) { $('#product').hidden = $('#details').hidden = $('#related').hidden = true; $('#p-missing').hidden = false; const b = $('.action-bar'); if (b) b.remove(); document.title = 'Product not found — ' + CONFIG.brandName; return; }
  document.title = p.name + ' — ' + CONFIG.brandName; let s = Price.clean({ product: p.id });
  $('#p-crumb').textContent = $('#p-name').textContent = p.name; $('#p-bn').textContent = p.nameBn; $('#p-text').textContent = p.text; $('#p-photo').innerHTML = UI.img(p.image, p.alt, 1100, 900).replace('loading="lazy"', 'loading="eager"');
  $('#p-facts').innerHTML = [['Smallest order', Price.num(p.minQty) + (p.minQty === 1 ? ' piece' : ' pieces')], ['Ready in', p.leadDays + (p.leadDays === 1 ? ' working day' : ' working days')], ['Rush', p.rush === false ? 'Not for this product' : CONFIG.rush.hours + ' hours']].map((x) => '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>').join('');
  const opt = (v, t, on) => '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(t) + '</option>';
  $('#q-size').innerHTML = p.sizes.map((z) => opt(z.id, Price.sizeText(z), z.id === s.size)).join(''); $('#q-paper').innerHTML = p.papers.map((x) => opt(x, Price.paperName(Price.paper(x)), x === s.paper)).join(''); $('#q-colour').innerHTML = p.colours.map((c) => opt(c, Price.COLOUR[c], c === s.colour)).join('');
  $('#q-qty').innerHTML = p.qtySteps.map((n) => '<button type="button" class="chip" data-qty="' + n + '">' + Price.num(n) + '</button>').join('');
  $('#q-finish').innerHTML = Object.keys(p.finishes).map((f) => '<label class="chip"><input type="checkbox" value="' + f + '">' + esc(FINISHES[f].name) + '</label>').join('');
  function render() {
    const q = Price.quote(s); s = q.spec; $$('#q-finish input').forEach((x) => { x.checked = s.finish.includes(x.value); }); $$('[data-qty]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.qty === s.qty)));
    Shop.tick($$('[data-total]'), q.total); $('#q-unit').textContent = Price.unit(q.unit) + ' each, VAT included'; $('#q-bar').innerHTML = Shop.bar(q); $('#q-rows').innerHTML = Shop.rows(q) + Shop.sums(q); $$('[data-full]').forEach((a) => { a.href = '/quote?' + Price.query(s); });
  }
  $('#quick').addEventListener('change', (e) => { const t = e.target; if (t.id === 'q-size') s.size = t.value; else if (t.id === 'q-paper') s.paper = t.value; else if (t.id === 'q-colour') s.colour = t.value; else if (t.type === 'checkbox') { const g = FINISHES[t.value].group; s.finish = s.finish.filter((f) => f !== t.value && !(t.checked && g && FINISHES[f].group === g)); if (t.checked) s.finish.push(t.value); } render(); });
  $('#quick').addEventListener('submit', (e) => e.preventDefault());
  document.addEventListener('click', (e) => { const n = e.target.closest('[data-qty]'), v = e.target.closest('[data-save]'); if (n) { s.qty = +n.dataset.qty; render(); } if (v) { Store.add(s); Shop.saved(v); } });
  $('#p-sizes').innerHTML = p.sizes.map((z) => '<tr><td>' + esc(z.name) + '</td><td class="num">' + z.w + ' × ' + z.h + ' ' + z.unit + (z.flat ? ' flat' : '') + '</td><td class="num">' + money(Price.quote({ product: p.id, size: z.id }).total) + '</td></tr>').join('') + (p.custom ? '<tr><td>Your size</td><td class="num">' + p.custom.min + ' to ' + p.custom.max + ' ' + p.sizes[0].unit + ' a side</td><td>Priced by area in the full quote</td></tr>' : ''); $('#p-sizes-q').textContent = 'Price for ' + Price.num(p.qty);
  $('#p-papers').innerHTML = p.papers.map((x) => { const a = Price.paper(x); return '<li>' + Shop.swatch(a) + '<div><strong>' + esc(Price.paperName(a)) + '</strong><p>' + esc(a.note) + '</p></div></li>'; }).join('');
  $('#p-finishes').innerHTML = Object.entries(p.finishes).map(([f, r]) => '<li><div><strong>' + esc(FINISHES[f].name) + '</strong><p>' + esc(FINISHES[f].note) + '</p></div><span class="num">' + Price.rate(r) + ' each</span></li>').join('');
  const dpi = p.dpi || 300; $('#p-dpi').textContent = dpi + ' dpi at full size'; $('#p-wa').dataset.wa = 'Assalamu alaikum, I have artwork for ' + p.name.toLowerCase() + ' (' + p.id + '). I will attach the file here.';
  const near = PRODUCTS.filter((x) => x !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category) || b.popular - a.popular).slice(0, 4); $('#p-more').innerHTML = near.map(Shop.card).join(''); render();
})();
