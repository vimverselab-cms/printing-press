/* store.js: saved quotes, the current draft, the saved client, and pieces of interface used on every page. */
'use strict';
window.Store = (function () {
  const K = CONFIG.storageKeys, subs = [], MAX = 10;
  const load = () => { const l = UI.store.get(K.saved, []); return (Array.isArray(l) ? l : []).filter((x) => x && typeof x.id === 'string' && x.spec && Price.product(x.spec.product)).slice(0, MAX).map((x) => ({ id: x.id, at: x.at, sent: !!x.sent, spec: Price.clean(x.spec) })); };
  let list = load(); const tell = () => subs.forEach((f) => f()), save = () => { UI.store.set(K.saved, list); tell(); };
  addEventListener('storage', (e) => { if (e.key === K.saved) { list = load(); tell(); } });
  return {
    entries: () => list.map((x) => Object.assign({ quote: Price.quote(x.spec) }, x)), count: () => list.length,
    /* Saving the same specification again moves it to the top instead of adding a copy. */
    add(spec, ref) { const s = Price.clean(spec), q = Price.query(s); list = [{ id: ref || UI.ref(), at: new Date().toISOString(), sent: !!ref, spec: s }].concat(list.filter((x) => Price.query(x.spec) !== q)).slice(0, MAX); save(); },
    remove(id) { list = list.filter((x) => x.id !== id); save(); }, clear() { list = []; save(); },
    draft: () => { const d = UI.store.get(K.quote, null); return d && Price.product(d.product) ? Price.clean(d) : null; }, setDraft: (s) => UI.store.set(K.quote, s),
    client: () => { const c = UI.store.get(K.client, null); return c && typeof c === 'object' && !Array.isArray(c) ? c : null; }, setClient: (c) => UI.store.set(K.client, c), clearClient: () => UI.store.del(K.client),
    onChange(f) { subs.push(f); f(); }
  };
})();
window.Shop = (function () {
  const { $, $$, esc, money, icon } = UI;
  /* The price bar: four process inks, one for each part of the subtotal. */
  const bar = (q) => '<div class="inkbar" aria-hidden="true">' + Price.rows(q).map((r) => '<i class="' + r[0] + '" style="flex-grow:' + r[3] + '"></i>').join('') + '</div>';
  const rows = (q, long) => Price.rows(q).map((r) => '<div><dt><i class="dot ' + r[0] + '"></i>' + r[1] + (long ? '<small>' + esc(r[2]) + '</small>' : '') + '</dt><dd>' + money(r[3]) + '</dd></div>').join('');
  const sums = (q) => '<div class="rule"><dt>Subtotal</dt><dd>' + money(q.subtotal) + '</dd></div>' + (q.rush ? '<div><dt>Rush, ' + CONFIG.rush.percent + '%</dt><dd>' + money(q.rush) + '</dd></div>' : '') + '<div><dt>VAT, ' + CONFIG.vatPercent + '%</dt><dd>' + money(q.vat) + '</dd></div>';
  /* Numbers roll to the new total. Screen readers hear only the final one, through #say. */
  let sayTimer; function tick(els, value) {
    clearTimeout(sayTimer); sayTimer = setTimeout(() => { const s = $('#say'); if (s) s.textContent = 'Total ' + money(value); }, 700);
    els.forEach((el) => { const a = Number(el.dataset.v || value); el.dataset.v = value; cancelAnimationFrame(el._raf); if (a === value || UI.reduced() || document.hidden) { el.textContent = money(value); return; } const t0 = performance.now(); (function step(t) { const p = UI.clamp((t - t0) / 420, 0, 1); el.textContent = money(a + (value - a) * (1 - Math.pow(1 - p, 3))); if (p < 1) el._raf = requestAnimationFrame(step); })(t0); });
  }
  const swatch = (p) => '<i class="sw ' + p.texture + '" style="background-color:' + p.swatch + '" aria-hidden="true"></i>';
  const card = (p) => { const f = Price.from(p); return '<article class="pc"><a class="pic" href="/product?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + UI.img(p.image, '', 760, 620) + '</a><div><h3><a href="/product?id=' + p.id + '">' + esc(p.name) + '</a></h3><p class="bn" lang="bn">' + esc(p.nameBn) + '</p><p class="spec">' + esc(Price.paperName(Price.paper(p.papers[0]))) + ', from ' + Price.num(p.minQty) + (p.minQty === 1 ? ' piece' : ' pieces') + '</p><p class="pr"><strong>' + Price.unit(f.unit) + '</strong> each at ' + Price.num(f.qty) + '</p></div></article>'; };
  function describe(q) { const s = q.spec; return [Price.sizeText(q.size), Price.paperName(q.paper), Price.COLOUR[s.colour], ...Price.finishNames(s), Price.num(s.qty) + ' pcs', s.rush ? 'Rush' : ''].filter(Boolean).join(' · '); }
  Store.onChange(() => {
    const l = Store.entries(); $$('[data-saved-count]').forEach((b) => { b.textContent = l.length; b.hidden = !l.length; });
    $('#drawer-body').innerHTML = l.length ? '<ul class="saved">' + l.map((x) => '<li><div><h3>' + esc(x.quote.p.name) + '</h3><strong>' + money(x.quote.total) + '</strong></div><p>' + esc(describe(x.quote)) + '</p>' + bar(x.quote) + '<p class="act"><a class="linkish" href="/quote?' + esc(Price.query(x.spec)) + '">Open</a><button type="button" class="linkish" data-unsave="' + esc(x.id) + '" aria-label="Delete the quote for ' + esc(x.quote.p.name) + '">Delete</button><span class="muted">' + (x.sent ? 'Sent, ' : 'Saved, ') + esc(x.id) + '</span></p></li>').join('') + '</ul>' : '<div class="empty">' + icon('file-text') + '<h3>No saved quotes</h3><p>Save a quote to compare papers and quantities side by side.</p></div>';
    $('#drawer-foot').innerHTML = l.length ? '<p class="hint" style="margin-bottom:12px">The last ten stay in this browser. Prices use today\'s rates.</p><a class="btn btn-primary btn-block" href="/quote">Start another quote</a>' : '<a class="btn btn-primary btn-block" href="/quote">Start a quote</a>'; UI.icons();
  });
  function saved(btn) { UI.toast('Saved. Open it from the top of any page.'); if (!btn) return; const b = $('[data-open="drawer"]'); if (b && !UI.reduced()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }); const t = btn.innerHTML; btn.textContent = 'Saved ✓'; btn.disabled = true; setTimeout(() => { btn.innerHTML = t; btn.disabled = false; }, 1500); }
  document.addEventListener('click', (e) => { const u = e.target.closest('[data-unsave]'); if (!u) return; Store.remove(u.dataset.unsave); const f = $('#drawer-body .linkish') || $('#drawer [data-close]'); if (f) f.focus(); });
  return { bar, rows, sums, tick, swatch, card, describe, saved };
})();
