/* ==========================================================
   shop.js — one reusable "store page" engine.
   bags.js and laptops.js hand it their products and filter
   rules through window.registerShop(config); it draws the
   hero, type pills, filters, sorting, load-more and the phone
   filter sheet, and keeps the choices in the page address.
   ========================================================== */
(() => {
  'use strict';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON_X = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const ICON_FILTER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
  const ALL_ICON = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width="7" height="7" rx="2"/><rect x="13.500" y="3.500" width="7" height="7" rx="2"/><rect x="3.500" y="13.500" width="7" height="7" rx="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="2"/></svg>';
  const offOf = p => p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const score = p => p.rating * Math.log(p.reviews + 10);
  const PAGE_SIZE = 24;
  const SORTS = [['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Avg. rating'], ['discount', 'Biggest discount'], ['reviews', 'Most reviewed']];
  const sorters = {
    featured: () => 0, 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews, discount: (a, b) => offOf(b) - offOf(a), reviews: (a, b) => b.reviews - a.reviews
  };
  const PAGES = (window.PAGES = window.PAGES || {});

  window.registerShop = cfg => {
    /* lets the shopping assistant ask "what would these filters show?" without opening the page */
    (window.SHOPS = window.SHOPS || {})[cfg.page] = { file: cfg.file, label: cfg.label, prices: cfg.priceRanges, match(q) {
      q = new URLSearchParams(q); const list = k => (q.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
      const who = q.get('for') || 'all', type = q.get('type') || 'all', whoOf = cfg.whoOf || (() => []);
      const [lo, hi] = (q.get('price') || 'any') === 'any' ? [0, Infinity] : q.get('price').split('-').map(Number);
      return cfg.items.slice().sort((a, b) => score(b) - score(a)).filter(p => {
        if (who !== 'all' && !whoOf(p).includes(who)) return false;
        if (type !== 'all' && cfg.typeOf(p) !== type) return false;
        for (const f of cfg.facets) { const v = list(f.k); if (v.length && !f.get(p).some(x => v.includes(x))) return false; }
        return p.price >= lo && p.price < hi;
      });
    } };
    PAGES[cfg.page] = A => {
      const mount = document.getElementById(cfg.mountId); if (!mount) return;
      document.title = cfg.title;
      const ITEMS = cfg.items.slice().sort((a, b) => score(b) - score(a));
      const byId = {}; ITEMS.forEach(p => { byId[p.id] = p; });
      const art = p => p && p.art ? window.itemArt(p, 0) : '';
      const drawn = ITEMS.find(p => p.art);
      const typeOf = cfg.typeOf, whoOf = cfg.whoOf || (() => []);
      const TY = cfg.types, typeKeys = TY.map(t => t.k);
      const rep = t => byId[t.rep] || ITEMS.find(p => typeOf(p) === t.k);
      const brandsAll = [...new Set(ITEMS.map(p => p.brand))];
      const PR = cfg.priceRanges;

      /* ---- state mirrored in the URL ---- */
      const S = { who: 'all', type: 'all', f: {}, price: 'any', rating: 0, off: 0, sort: 'featured', shown: PAGE_SIZE };
      cfg.facets.forEach(f => { S.f[f.k] = new Set(); });
      const qs = new URLSearchParams(location.search);
      const list = k => (qs.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
      if (cfg.who && cfg.who.some(w => w[0] === qs.get('for'))) S.who = qs.get('for');
      if (typeKeys.includes(qs.get('type'))) S.type = qs.get('type');
      cfg.facets.forEach(f => list(f.k).forEach(v => S.f[f.k].add(v)));
      if (PR.some(x => x[0] === qs.get('price'))) S.price = qs.get('price');
      if ([4, 4.5].includes(+qs.get('rating'))) S.rating = +qs.get('rating');
      if ([20, 40].includes(+qs.get('off'))) S.off = +qs.get('off');
      if (SORTS.some(x => x[0] === qs.get('sort'))) S.sort = qs.get('sort');
      const pushUrl = () => {
        const q = new URLSearchParams();
        if (S.who !== 'all') q.set('for', S.who); if (S.type !== 'all') q.set('type', S.type);
        cfg.facets.forEach(f => { if (S.f[f.k].size) q.set(f.k, [...S.f[f.k]].join(',')); });
        if (S.price !== 'any') q.set('price', S.price); if (S.rating) q.set('rating', S.rating); if (S.off) q.set('off', S.off); if (S.sort !== 'featured') q.set('sort', S.sort);
        const s = q.toString();
        try { history.replaceState(null, '', cfg.file + (s ? '?' + s : '')); } catch (e) { /* file:// */ }
      };

      /* ---- filtering ---- */
      const test = (p, ex) => {
        if (!ex.has('who') && S.who !== 'all' && !whoOf(p).includes(S.who)) return false;
        if (!ex.has('type') && S.type !== 'all' && typeOf(p) !== S.type) return false;
        for (const f of cfg.facets) if (!ex.has(f.k) && S.f[f.k].size && !f.get(p).some(v => S.f[f.k].has(v))) return false;
        if (!ex.has('price') && S.price !== 'any') { const [lo, hi] = S.price.split('-').map(Number); if (p.price < lo || p.price >= hi) return false; }
        if (!ex.has('rating') && p.rating < S.rating) return false;
        if (!ex.has('off') && offOf(p) < S.off) return false;
        return true;
      };
      const scope = (...ex) => { const e = new Set(ex); return ITEMS.filter(p => test(p, e)); };

      /* ---- layout ---- */
      const H = cfg.hero;
      mount.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><span aria-current="page">${esc(cfg.label)}</span></nav>
      <header class="needhero fwhero" style="--nc:${cfg.accent || '#ff9900'}">
        <div class="needhero__txt">
          <span class="needhero__kick">${esc(H.kick)}</span>
          <h1>${esc(H.h1)}</h1>
          <p>${esc(H.lead)}</p>
          ${cfg.who ? `<div class="needswitch fwwho" id="fwWho" role="tablist" aria-label="Who is it for?">${cfg.who.map(([k, t]) => `<button type="button" role="tab" class="needswitch__a" data-who="${k}" aria-selected="false">${esc(t)}</button>`).join('')}</div>` : ''}
          <p class="fwhero__stat">${H.stat(ITEMS, brandsAll)}</p>
          ${H.extra || ''}
        </div>
        <div class="needhero__art" aria-hidden="true">${H.art.map((id, i) => byId[id] && byId[id].art ? `<img src="${art(byId[id])}" alt="" class="nh nh--${i + 1}" width="320" height="320">` : '').join('')}</div>
      </header>

      <div class="subnav fwtypes" id="fwTypes" role="tablist" aria-label="Type">
        <button type="button" role="tab" class="sub" data-type="all" aria-selected="false"><span class="sub__img sub__img--all">${ALL_ICON}</span><span class="sub__t">All</span></button>
        ${TY.map(t => `<button type="button" role="tab" class="sub" data-type="${t.k}" aria-selected="false"><span class="sub__img">${rep(t) ? A.img(rep(t), 0, 160, 'width="72" height="72" loading="lazy"') : ''}</span><span class="sub__t">${esc(t.pill)}</span></button>`).join('')}
      </div>

      <section class="subinfo" id="fwInfo" aria-live="polite"></section>

      <div class="fwbar">
        <p class="fwcount" id="fwCount" aria-live="polite"></p>
        <button type="button" class="btn btn--outline btn--sm fwfbtn" id="fwOpen" aria-controls="fwSide">${ICON_FILTER} Filters <i class="fwfbtn__n" id="fwOpenN" hidden></i></button>
        <label class="fwsort">Sort by <select id="fwSort">${SORTS.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      </div>
      <div class="fwtags" id="fwTags" aria-label="Active filters"></div>

      <div class="fwlayout">
        <aside class="fwside" id="fwSide" aria-label="Filters">
          <div class="fwside__head"><h2>Filters</h2><button type="button" class="link-btn" id="fwClearS">Clear all</button><button type="button" class="icon-btn" id="fwClose" aria-label="Close filters">${ICON_X}</button></div>
          <div class="fwside__body">
            ${cfg.facets.map(f => `<details class="fwf"${f.open === false ? '' : ' open'}><summary>${esc(f.label)}</summary><div class="fwf__b" id="fct-${f.k}"></div></details>`).join('')}
            <details class="fwf" open><summary>Price</summary><div class="fwf__b">${PR.map(([k, t]) => `<label class="fck"><input type="radio" name="price" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
            <details class="fwf"><summary>Customer rating</summary><div class="fwf__b">${[[0, 'Any rating'], [4, '4★ & up'], [4.5, '4.5★ & up']].map(([k, t]) => `<label class="fck"><input type="radio" name="rating" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
            <details class="fwf"><summary>Discount</summary><div class="fwf__b">${[[0, 'Any discount'], [20, '20% off or more'], [40, '40% off or more']].map(([k, t]) => `<label class="fck"><input type="radio" name="off" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
          </div>
          <div class="fwside__foot"><button type="button" class="btn btn--primary btn--block" id="fwApply">Show results</button></div>
        </aside>
        <div class="fwmain">
          <div class="grid fwgrid" id="fwGrid"></div>
          <div class="fwmore" id="fwMore"></div>
          <div class="fwempty" id="fwEmpty" hidden>
            <img src="${art(drawn)}" alt="" width="160" height="160">
            <h2>Nothing matches those filters</h2>
            <p>Try another type or brand, or clear a filter or two.</p>
            <button type="button" class="btn btn--primary" id="fwReset">Clear all filters</button>
          </div>
        </div>
      </div>
      ${cfg.guide ? `<section class="fwguide" aria-labelledby="fwGuideH"><h2 id="fwGuideH">${esc(cfg.guide.title)}</h2>${cfg.guide.html}</section>` : ''}
      <p class="sample-note">${esc(cfg.note)}</p>
      <div class="fwov" id="fwOv" hidden></div>`;

      const $ = id => document.getElementById(id);
      const grid = $('fwGrid'), side = $('fwSide'), ov = $('fwOv');
      const whoBtns = [...mount.querySelectorAll('[data-who]')], typeBtns = [...mount.querySelectorAll('[data-type]')];
      const facetKey = {}; let current = [], rendered = 0;

      const cardHTML = (p, i) => {
        const m = cfg.meta(p).filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('');
        return A.cardHTML(p, i).replace('<div class="rating">', `<p class="card__meta">${m}</p><div class="rating">`);
      };
      const drawFacet = f => {
        const avail = new Set(); scope(f.k).forEach(p => f.get(p).forEach(v => avail.add(v))); S.f[f.k].forEach(v => avail.add(v));
        let names = [...avail]; names = f.order ? f.order.filter(v => avail.has(v)) : names.sort((a, b) => a.localeCompare(b));
        const key = names.join('|'); if (facetKey[f.k] === key) return; facetKey[f.k] = key;
        const box = $('fct-' + f.k); box.closest('details').hidden = !names.length;
        const box_ = box, q = (box.querySelector('.fwf__q') || {}).value || '';
        box.innerHTML = `${f.search && names.length > 9 ? `<input type="search" class="fwf__q" placeholder="Search ${esc(f.label.toLowerCase())}" aria-label="Search ${esc(f.label.toLowerCase())}" autocomplete="off" value="${esc(q)}">` : ''}<div class="fwf__list">${names.map(v => `<label class="fck" data-n="${esc(v.toLowerCase())}"><input type="checkbox" name="${f.k}" value="${esc(v)}"${S.f[f.k].has(v) ? ' checked' : ''}><span class="fck__b"></span><span>${esc(v)}</span></label>`).join('')}</div>`;
        if (q) filterList(box, q);
      };
      const filterList = (box, q) => { q = q.trim().toLowerCase(); box.querySelectorAll('.fck').forEach(l => { l.hidden = !!q && !l.dataset.n.includes(q); }); };
      const syncControls = () => {
        whoBtns.forEach(b => { const on = b.dataset.who === S.who; b.setAttribute('aria-selected', String(on)); b.classList.toggle('is-active', on); });
        const typeOK = new Set(scope('type', 'price', 'rating', 'off', ...cfg.facets.map(f => f.k)).map(typeOf));
        typeBtns.forEach(b => { const t = b.dataset.type, on = t === S.type, off = t !== 'all' && !typeOK.has(t); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; b.disabled = off; b.classList.toggle('is-off', off); });
        $('fwSort').value = S.sort;
        mount.querySelectorAll('input[name=price]').forEach(i => { i.checked = i.value === S.price; });
        mount.querySelectorAll('input[name=rating]').forEach(i => { i.checked = +i.value === S.rating; });
        mount.querySelectorAll('input[name=off]').forEach(i => { i.checked = +i.value === S.off; });
        cfg.facets.forEach(f => mount.querySelectorAll(`input[name=${f.k}]`).forEach(i => { i.checked = S.f[f.k].has(i.value); }));
      };
      const infoHTML = () => {
        const t = TY.find(x => x.k === S.type);
        if (t) return `<div class="subinfo__main"><h2>${esc(t.label)}</h2><p>${esc(t.tips[0])}</p></div><div class="subinfo__tips"><h3>How to choose</h3><ul>${t.tips[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
        const w = cfg.who && cfg.who.find(x => x[0] === S.who), g = cfg.general;
        return `<div class="subinfo__main"><h2>${esc(w && S.who !== 'all' ? w[1] : g.h)}</h2><p>${esc(g.p)}</p></div><div class="subinfo__tips"><h3>Good to know</h3><ul>${g.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
      };
      const tags = () => {
        const t = [];
        if (S.type !== 'all') t.push(['type', S.type, TY.find(x => x.k === S.type).pill]);
        cfg.facets.forEach(f => [...S.f[f.k]].forEach(v => t.push([f.k, v, v])));
        if (S.price !== 'any') t.push(['price', S.price, PR.find(x => x[0] === S.price)[1]]);
        if (S.rating) t.push(['rating', S.rating, S.rating + '★ & up']); if (S.off) t.push(['off', S.off, S.off + '%+ off']);
        return t;
      };
      const drawTags = () => {
        const t = tags(), box = $('fwTags');
        box.innerHTML = t.length ? t.map(([k, v, l]) => `<button type="button" class="fwtag" data-k="${k}" data-v="${esc(v)}">${esc(l)} ${ICON_X}<span class="sr-only"> — remove filter</span></button>`).join('') + '<button type="button" class="link-btn fwtags__clear" data-clear>Clear all</button>' : '';
        box.hidden = !t.length; const n = $('fwOpenN'); n.textContent = t.length; n.hidden = !t.length; $('fwClearS').hidden = !t.length;
      };

      function render(animate = true) {
        syncControls(); cfg.facets.forEach(drawFacet); syncControls();
        current = scope().sort(sorters[S.sort]); const n = current.length;
        $('fwCount').innerHTML = n ? `<b>${n}</b> ${n === 1 ? 'product' : 'products'}` : 'No products';
        $('fwApply').textContent = n ? `Show ${n} ${n === 1 ? 'product' : 'products'}` : 'No products match';
        drawTags(); pushUrl();
        const info = $('fwInfo'), ik = S.type + '|' + S.who; if (info.dataset.k !== ik) { info.dataset.k = ik; info.innerHTML = infoHTML(); info.classList.remove('is-in'); void info.offsetWidth; info.classList.add('is-in'); }
        grid.innerHTML = ''; rendered = 0; more(animate); $('fwEmpty').hidden = n > 0; grid.hidden = n === 0;
      }
      function more(animate = true) {
        const next = current.slice(rendered, S.shown); if (!next.length && rendered) return;
        const start = rendered; rendered += next.length;
        grid.insertAdjacentHTML('beforeend', next.map((p, i) => cardHTML(p, start + i)).join(''));
        const fresh = [...grid.querySelectorAll('.card')].slice(start);
        fresh.forEach((c, i) => { c.style.setProperty('--d', (Math.min(i, 12) * 45) + 'ms'); c.classList.add('in'); if (animate) c.classList.remove('pop'); });
        if (animate) A.flushPop(fresh);
        const left = current.length - rendered;
        $('fwMore').innerHTML = current.length > PAGE_SIZE ? `<p class="fwmore__t">Showing <b>${rendered}</b> of <b>${current.length}</b></p><div class="fwmore__bar" aria-hidden="true"><i style="--w:${Math.round(rendered / current.length * 100)}%"></i></div>${left > 0 ? `<button type="button" class="btn btn--outline" id="fwMoreBtn">Show ${Math.min(PAGE_SIZE, left)} more</button>` : ''}` : '';
      }
      const reset = () => { S.type = 'all'; cfg.facets.forEach(f => S.f[f.k].clear()); S.price = 'any'; S.rating = 0; S.off = 0; S.shown = PAGE_SIZE; Object.keys(facetKey).forEach(k => { facetKey[k] = ''; }); };
      const change = (fn, scroll) => {
        fn(); S.shown = PAGE_SIZE;
        const typeOK = new Set(scope('type', 'price', 'rating', 'off', ...cfg.facets.map(f => f.k)).map(typeOf)); if (S.type !== 'all' && !typeOK.has(S.type)) S.type = 'all';
        const cur = typeBtns.find(b => b.dataset.type === S.type);
        render(); if (cur) A.centerTab(cur);
        if (scroll) { const y = $('fwTypes').getBoundingClientRect().top + scrollY - (innerWidth < 761 ? 8 : 132); if (scrollY > y + 40) scrollTo({ top: y, behavior: A.reduceMotion ? 'auto' : 'smooth' }); }
      };
      const tog = (set, v) => set.has(v) ? set.delete(v) : set.add(v);

      /* ---- events ---- */
      if ($('fwWho')) $('fwWho').addEventListener('click', e => { const b = e.target.closest('[data-who]'); if (b && b.dataset.who !== S.who) change(() => { S.who = b.dataset.who; }); });
      $('fwTypes').addEventListener('click', e => { const b = e.target.closest('[data-type]'); if (b && !b.disabled) change(() => { S.type = b.dataset.type; }, true); });
      $('fwTypes').addEventListener('keydown', e => {
        const l = typeBtns.filter(b => !b.disabled), i = l.indexOf(document.activeElement); if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
        e.preventDefault(); const nx = l[(i + (e.key === 'ArrowRight' ? 1 : -1) + l.length) % l.length]; nx.focus(); change(() => { S.type = nx.dataset.type; }); nx.focus();
      });
      $('fwSort').addEventListener('change', e => change(() => { S.sort = e.target.value; }));
      side.addEventListener('change', e => {
        const t = e.target;
        change(() => { if (S.f[t.name]) tog(S.f[t.name], t.value); else if (t.name === 'price') S.price = t.value; else if (t.name === 'rating') S.rating = +t.value; else if (t.name === 'off') S.off = +t.value; });
      });
      side.addEventListener('input', e => { if (e.target.classList.contains('fwf__q')) filterList(e.target.closest('.fwf__b'), e.target.value); });
      $('fwTags').addEventListener('click', e => {
        if (e.target.closest('[data-clear]')) return change(reset);
        const b = e.target.closest('.fwtag'); if (!b) return; const k = b.dataset.k, v = b.dataset.v;
        change(() => { if (S.f[k]) S.f[k].delete(v); else if (k === 'type') S.type = 'all'; else if (k === 'price') S.price = 'any'; else if (k === 'rating') S.rating = 0; else if (k === 'off') S.off = 0; });
      });
      $('fwClearS').addEventListener('click', () => change(reset)); $('fwReset').addEventListener('click', () => change(reset));
      mount.addEventListener('click', e => { if (e.target.id === 'fwMoreBtn') { S.shown += PAGE_SIZE; more(true); } });
      const last = { el: null };
      const openSheet = () => { last.el = document.activeElement; side.classList.add('is-open'); ov.hidden = false; requestAnimationFrame(() => ov.classList.add('is-on')); document.body.classList.add('is-locked'); $('fwClose').focus({ preventScroll: true }); };
      const closeSheet = () => { side.classList.remove('is-open'); ov.classList.remove('is-on'); document.body.classList.remove('is-locked'); setTimeout(() => { ov.hidden = true; }, 300); if (last.el) last.el.focus({ preventScroll: true }); };
      $('fwOpen').addEventListener('click', openSheet); $('fwClose').addEventListener('click', closeSheet); $('fwApply').addEventListener('click', closeSheet); ov.addEventListener('click', closeSheet);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('is-open')) closeSheet(); });
      addEventListener('resize', () => { if (innerWidth > 900 && side.classList.contains('is-open')) closeSheet(); });

      document.querySelectorAll(`#catbar a[data-nav="${cfg.cat}"]`).forEach(a => a.classList.add('is-active'));
      render(false);
      if (location.search && S.type !== 'all') setTimeout(() => { const cur = typeBtns.find(b => b.dataset.type === S.type); if (cur) A.centerTab(cur, false); }, 40);
    };
  };
})();