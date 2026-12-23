/* app.js: landing page (estimate ticket, products, quick quote, papers, work). */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI;
  const options = (sel) => PRODUCTS.map((p) => '<option value="' + p.id + '"' + (p.id === sel ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('');
  /* ---------- the ticket over the hero photo ---------- */
  const ep = $('#est-product'), er = $('#est-qty'); ep.innerHTML = options('business-cards');
  function ticket(reset) {
    const p = Price.product(ep.value); if (reset) { er.max = p.qtySteps.length - 1; er.value = p.qtySteps.indexOf(p.qty); }
    const q = Price.quote({ product: p.id, qty: p.qtySteps[er.value] }), pcs = Price.num(q.spec.qty) + (q.spec.qty === 1 ? ' piece' : ' pieces');
    $('#est-out').textContent = pcs; er.setAttribute('aria-valuetext', pcs); $('#est-spec').textContent = Price.sizeText(q.size) + ' · ' + Price.paperName(q.paper) + ' · ' + q.spec.colour;
    Shop.tick([$('#est-total')], q.total); $('#est-unit').textContent = Price.unit(q.unit) + ' each, VAT included'; $('#est-bar').innerHTML = Shop.bar(q); $('#est-rows').innerHTML = Shop.rows(q); $('#est-link').href = '/quote?' + Price.query(q.spec);
  }
  ep.addEventListener('change', () => ticket(true)); er.addEventListener('input', () => ticket(false)); ticket(true);
  /* ---------- products ---------- */
  const f = { q: UI.param('q'), cat: CATEGORIES.includes(UI.param('cat')) ? UI.param('cat') : '', sort: 'popular' };
  $('#cats').innerHTML = [''].concat(CATEGORIES).map((c) => '<button type="button" class="chip" data-cat="' + esc(c) + '">' + (esc(c) || 'All') + '</button>').join(''); $('#p-q').value = f.q;
  function products(sync) {
    const t = f.q.toLowerCase(), l = PRODUCTS.filter((p) => (!f.cat || p.category === f.cat) && (!t || (p.name + ' ' + p.nameBn + ' ' + p.category + ' ' + p.papers.map((x) => Price.paper(x).name).join(' ')).toLowerCase().includes(t)));
    l.sort({ popular: (a, b) => b.popular - a.popular, fast: (a, b) => a.leadDays - b.leadDays, low: (a, b) => Price.from(a).unit - Price.from(b).unit }[f.sort]);
    $('#pgrid').innerHTML = l.map(Shop.card).join(''); $('#pgrid').classList.toggle('feature', l.length > 6); $('#p-none').hidden = !!l.length; $('#p-count').textContent = l.length + (l.length === 1 ? ' product' : ' products') + (f.cat ? ' in ' + f.cat.toLowerCase().replace('id ', 'ID ') : '');
    $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === f.cat)));
    if (sync) { const u = new URLSearchParams(); if (f.q) u.set('q', f.q); if (f.cat) u.set('cat', f.cat); history.replaceState(null, '', location.pathname + (u.size ? '?' + u : '') + location.hash); }
  }
  $('#p-q').addEventListener('input', (e) => { f.q = e.target.value.trim(); products(true); }); $('#p-sort').addEventListener('change', (e) => { f.sort = e.target.value; products(false); }); products(false);
  /* ---------- quick quote: one product, every quantity ---------- */
  const qp = $('#qq-product'), qs = $('#qq-size'), qq = $('#qq-paper'); qp.innerHTML = options('leaflets');
  function ladder(reset) {
    const p = Price.product(qp.value); if (reset) { qs.innerHTML = p.sizes.map((z) => '<option value="' + z.id + '">' + esc(Price.sizeText(z)) + '</option>').join(''); qq.innerHTML = p.papers.map((x) => '<option value="' + x + '">' + esc(Price.paperName(Price.paper(x))) + '</option>').join(''); }
    const all = p.qtySteps.map((n) => Price.quote({ product: p.id, size: qs.value, paper: qq.value, qty: n })), top = Math.max(...all.map((q) => q.unit));
    $('#ladder').innerHTML = all.map((q) => '<li><a href="/quote?' + esc(Price.query(q.spec)) + '"><b>' + Price.num(q.spec.qty) + '</b><span class="track"><i style="width:' + Math.max(3, q.unit / top * 100).toFixed(1) + '%"></i></span><span class="u">' + Price.unit(q.unit) + ' each</span><strong>' + money(q.total) + '</strong>' + icon('arrow-right') + '</a></li>').join('');
    $('#qq-note').textContent = Price.COLOUR[p.colour] + (p.preset ? ', with ' + p.preset.map((x) => FINISHES[x].name.toLowerCase()).join(' and ') : ', no finishing') + '. VAT included, delivery extra.'; UI.icons();
  }
  qp.addEventListener('change', () => ladder(true)); [qs, qq].forEach((x) => x.addEventListener('change', () => ladder(false))); ladder(true);
  /* ---------- paper stocks ---------- */
  $('#stocks').innerHTML = PAPERS.map((p) => { const use = PRODUCTS.filter((x) => x.papers.includes(p.id)); return '<a class="stock ' + p.texture + '" style="--sheet:' + p.swatch + '" href="/quote?product=' + use[0].id + '&amp;paper=' + p.id + '"><b>' + p.gsm + '<small>gsm</small></b><span><strong>' + esc(p.name) + '</strong>' + esc(p.note) + '</span><em>' + esc(use.map((x) => x.name.toLowerCase()).slice(0, 3).join(', ')) + '</em></a>'; }).join('');
  /* ---------- sample work and the lightbox ---------- */
  $('#jobs').innerHTML = JOBS.map((j, i) => '<button type="button" data-job="' + i + '" aria-haspopup="dialog">' + UI.img(j.image, j.alt, 900, 900) + '<span><strong>' + esc(j.title) + '</strong>' + j.finish.map((x) => '<em>' + esc(x) + '</em>').join('') + '</span></button>').join(''); let at = 0;
  function show(i) { at = (i + JOBS.length) % JOBS.length; const j = JOBS[at], im = $('#viewer img'); delete im.dataset.failed; im.src = UI.pic(j.image, 1300, 900); im.alt = j.alt; $('#viewer-t').textContent = j.title; $('#viewer-f').textContent = j.finish.join(', '); $('#viewer-n').textContent = (at + 1) + ' of ' + JOBS.length; $('#viewer-a').href = '/product?id=' + j.product; }
  document.addEventListener('keydown', (e) => { if ($('#viewer').classList.contains('open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) show(at + (e.key === 'ArrowRight' ? 1 : -1)); });
  let x0 = 0; $('#viewer').addEventListener('pointerdown', (e) => { x0 = e.clientX; }); $('#viewer').addEventListener('pointerup', (e) => { const d = e.clientX - x0; if (Math.abs(d) > 60) show(at + (d < 0 ? 1 : -1)); });
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-cat]'), j = e.target.closest('[data-job]'), v = e.target.closest('[data-view]'), r = e.target.closest('[data-reset]');
    if (c) { f.cat = c.dataset.cat; products(true); } if (j) { show(+j.dataset.job); UI.open('viewer'); } if (v) show(at + +v.dataset.view);
    if (r) { f.q = f.cat = ''; $('#p-q').value = ''; products(true); $('#p-q').focus(); }
  });
  $$('[data-rush]').forEach((x) => { x.textContent = CONFIG.rush.hours + ' hours, ' + CONFIG.rush.percent + '% extra'; });
})();
