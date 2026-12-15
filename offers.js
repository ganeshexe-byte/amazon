/* ==========================================================
   offers.js — offers for the whole site, kept calm.
   Rules of the system (this is the point of the redesign):
     • ONE banner per page, same shape everywhere, always a link.
     • Every product gets an "Offers" tab next to Specifications,
       plus one line in the buy box that opens it.
     • One Offers page lists everything, filterable.
   All offers, codes and amounts here are SAMPLE content for the
   design concept — nothing is charged or applied.
   Edit DEFS / BANNERS below to change what the site shows.
   ========================================================== */
(() => {
  'use strict';
  const INR = new Intl.NumberFormat('en-IN'), inr = n => '₹' + INR.format(Math.round(n));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cap = (v, max) => Math.min(Math.round(v), max);
  const ELEC = ['audio', 'mobiles', 'laptops', 'wearables', 'computers'];

  const ICON = {
    bank:     '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/></svg>',
    coupon:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z" transform="translate(0 -2)"/><path d="M9 9l6 6M9.5 14.5h.01M14.5 9.5h.01"/></svg>',
    emi:      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/></svg>',
    exchange: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>',
    cashback: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.4.7-2.4 1.8 0 2.7 5 1.2 5 3.9 0 1.1-1.1 1.9-2.6 1.9-1.1 0-2.1-.4-2.6-1.3M12 6.5V8M12 16v1.5"/></svg>',
    bundle:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/></svg>',
    arrow:    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    copy:     '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>'
  };
  const TYPES = [['bank', 'Bank offers'], ['coupon', 'Coupons'], ['emi', 'No-cost EMI'], ['exchange', 'Exchange'], ['cashback', 'Cashback'], ['bundle', 'Bundles & extras']];
  const CAT_LABEL = () => window.CATS || {};

  /* ---------- 1. the offers ---------- */
  // save(p) → rupees saved on that product (optional). detail may be a string or a function of p.
  const DEFS = [
    { id: 'hdfc10', type: 'bank', cats: 'all', min: 5000, title: '10% instant discount with HDFC Bank cards', detail: 'Up to ₹1,500 off on orders of ₹5,000 and above', save: p => cap(p.price * .10, 1500),
      tc: ['Valid on HDFC Bank credit and debit cards.', 'Minimum order value ₹5,000. Maximum discount ₹1,500 per card per month.', 'Applied automatically at payment.'] },
    { id: 'icici5', type: 'bank', cats: 'all', min: 1999, title: '5% instant discount with ICICI and SBI cards', detail: 'Up to ₹750 off on orders of ₹1,999 and above', save: p => cap(p.price * .05, 750),
      tc: ['Valid on ICICI Bank and SBI credit cards.', 'Minimum order value ₹1,999. Maximum discount ₹750 per order.', 'Applied automatically at payment.'] },
    { id: 'ap5', type: 'cashback', cats: 'all', min: 1000, title: '5% back with the Bazario Pay card', detail: 'Up to ₹1,000 back as Bazario Pay balance', save: null,
      tc: ['Credited as Bazario Pay balance within 3 days of delivery.', 'Maximum ₹1,000 per month.'] },
    { id: 'emi6', type: 'emi', cats: 'all', min: 3000, title: 'No-cost EMI for 6 months', detail: p => p ? `From ${inr(p.price / 6)} a month on select cards` : 'On orders of ₹3,000 and above, on select cards', save: null,
      tc: ['Available on select credit cards for orders of ₹3,000 and above.', 'The interest charged by the bank is passed back as an instant discount.', 'Choose EMI at payment.'] },
    { id: 'xmob', type: 'exchange', cats: ['mobiles'], min: 0, title: 'Exchange your old phone', detail: 'Up to ₹12,000 off, depending on model and condition', save: null,
      tc: ['Value depends on the model, age and condition of your old phone.', 'A pickup agent checks the device on delivery.'] },
    { id: 'xlap', type: 'exchange', cats: ['laptops', 'computers'], min: 15000, title: 'Exchange your old laptop', detail: 'Up to ₹8,000 off, depending on model and condition', save: null,
      tc: ['Value depends on the model, age and condition of your old laptop.', 'A pickup agent checks the device on delivery.'] },
    { id: 'xwear', type: 'exchange', cats: ['wearables', 'audio'], min: 3000, title: 'Exchange your old watch or headphones', detail: 'Up to ₹3,000 off, depending on condition', save: null,
      tc: ['Value depends on the model and condition of your old device.'] },
    { id: 'welcome', type: 'coupon', code: 'WELCOME100', cats: 'all', min: 999, title: '₹100 off your first order', detail: 'Use code WELCOME100 on orders above ₹999', save: () => 100,
      tc: ['For new customers, one use per account.', 'Minimum order value ₹999.'] },
    { id: 'tech5', type: 'coupon', code: 'TECH5', cats: ELEC, min: 1999, title: 'Extra 5% off on electronics', detail: 'Use code TECH5. Up to ₹500 off on orders above ₹1,999', save: p => cap(p.price * .05, 500),
      tc: ['Valid on audio, mobiles, laptops, wearables and computers.', 'Maximum discount ₹500 per order.'] },
    { id: 'style15', type: 'coupon', code: 'STYLE15', cats: ['clothing'], min: 1499, title: '15% off clothing', detail: 'Use code STYLE15. Up to ₹500 off on orders above ₹1,499', save: p => cap(p.price * .15, 500),
      tc: ['Valid on all clothing for men, women and kids.', 'Maximum discount ₹500 per order.'] },
    { id: 'step10', type: 'coupon', code: 'STEP10', cats: ['fashion'], min: 1299, title: 'Extra 10% off footwear', detail: 'Use code STEP10. Up to ₹400 off on orders above ₹1,299', save: p => cap(p.price * .10, 400),
      tc: ['Valid on shoes, sandals and chappals.', 'Maximum discount ₹400 per order.'] },
    { id: 'bags10', type: 'coupon', code: 'BAGS10', cats: ['bags'], min: 999, title: '10% off bags', detail: 'Use code BAGS10. Up to ₹300 off on orders above ₹999', save: p => cap(p.price * .10, 300),
      tc: ['Valid on backpacks, laptop bags, handbags, duffels and trolleys.', 'Maximum discount ₹300 per order.'] },
    { id: 'home8', type: 'coupon', code: 'HOME8', cats: ['home'], min: 1499, title: '8% off home and kitchen', detail: 'Use code HOME8. Up to ₹600 off on orders above ₹1,499', save: p => cap(p.price * .08, 600),
      tc: ['Valid on home and kitchen products.', 'Maximum discount ₹600 per order.'] },
    { id: 'buy2', type: 'bundle', cats: ['clothing', 'fashion', 'bags'], min: 0, title: 'Buy 2, save an extra 5%', detail: 'Add any two eligible items to your cart', save: null,
      tc: ['Valid on clothing, footwear and bags.', 'The discount appears in your cart when two eligible items are added.'] },
    { id: 'warranty', type: 'bundle', cats: ELEC, min: 2999, title: 'Add a 1-year extended warranty', detail: p => p ? `From ${inr(Math.max(199, p.price * .04))} at checkout` : 'Add at checkout', save: null,
      tc: ['Covers manufacturing defects after the brand warranty ends.', 'Add at checkout.'] }
  ];

  const eligible = (d, p) => (d.cats === 'all' || d.cats.includes(p.cat)) && p.price >= d.min;
  const detailOf = (d, p) => typeof d.detail === 'function' ? d.detail(p) : d.detail;
  const forProduct = p => DEFS.filter(d => eligible(d, p)).map(d => ({ ...d, detail: detailOf(d, p), saveAmt: d.save ? d.save(p) : 0 }));
  const bestSave = list => list.filter(o => o.type === 'bank' || o.type === 'coupon').reduce((m, o) => Math.max(m, o.saveAmt || 0), 0);
  const typeRank = t => TYPES.findIndex(x => x[0] === t);
  const top = (p, n = 2) => { const l = forProduct(p); return l.sort((a, b) => (b.saveAmt || 0) - (a.saveAmt || 0) || typeRank(a.type) - typeRank(b.type)).slice(0, n); };

  /* ---------- 2. banners: one per page ---------- */
  const O = 'offers.html';
  const BANNERS = {
    home: [
      { icon: 'bank', tag: 'Bank offer', title: '10% off with HDFC cards', sub: 'Up to ₹1,500 on orders of ₹5,000+', href: O + '#bank' },
      { icon: 'coupon', tag: 'First order', title: '₹100 off with WELCOME100', sub: 'On orders above ₹999', href: O + '#coupon' },
      { icon: 'emi', tag: 'No-cost EMI', title: 'Pay over 6 months', sub: 'On orders of ₹3,000 and above', href: O + '#emi' }
    ],
    audio:     { icon: 'cashback', tag: 'Audio offer', title: 'Extra 5% off with code TECH5', sub: 'Plus 5% back with the Bazario Pay card', href: O + '?cat=audio' },
    mobiles:   { icon: 'exchange', tag: 'Phone offer', title: 'Exchange up to ₹12,000 + no-cost EMI', sub: 'On every phone in this store', href: O + '?cat=mobiles' },
    laptops:   { icon: 'exchange', tag: 'Laptop offer', title: 'Exchange up to ₹8,000 + 10% off with HDFC', sub: 'Plus a 1-year extended warranty option', href: O + '?cat=laptops' },
    wearables: { icon: 'cashback', tag: 'Wearable offer', title: 'Extra 5% off with code TECH5', sub: 'And exchange your old watch for up to ₹3,000', href: O + '?cat=wearables' },
    computers: { icon: 'coupon', tag: 'Computer offer', title: 'Extra 5% off with code TECH5', sub: 'On accessories and components above ₹1,999', href: O + '?cat=computers' },
    bags:      { icon: 'coupon', tag: 'Bag offer', title: '10% off bags with code BAGS10', sub: 'Buy 2 and save an extra 5%', href: O + '?cat=bags' },
    clothing:  { icon: 'coupon', tag: 'Clothing offer', title: '15% off with code STYLE15', sub: 'Buy 2 and save an extra 5% — every size, XS to 5XL', href: O + '?cat=clothing' },
    fashion:   { icon: 'coupon', tag: 'Footwear offer', title: 'Extra 10% off with code STEP10', sub: 'Buy 2 and save an extra 5%', href: O + '?cat=fashion' },
    homeware:  { icon: 'coupon', tag: 'Home offer', title: '8% off with code HOME8', sub: 'On home and kitchen above ₹1,499', href: O + '?cat=home' },
    cart:      { icon: 'bank', tag: 'At checkout', title: 'Save up to ₹1,500 with an HDFC card', sub: 'Plus no-cost EMI on orders of ₹3,000+', href: O + '#bank' },
    offers:    null
  };
  const catKey = c => c === 'home' ? 'homeware' : c;
  const NEED_CAT = { sound: 'audio', kitchen: 'home', work: 'computers', fitness: 'wearables' };

  const bar = (b, cls = '') => `<a class="obar ${cls}" href="${b.href}"><span class="obar__ic" aria-hidden="true">${ICON[b.icon] || ICON.coupon}</span>
    <span class="obar__t"><small>${esc(b.tag)}</small><b>${esc(b.title)}</b>${b.sub ? `<em>${esc(b.sub)}</em>` : ''}</span>
    <span class="obar__go">${cls.includes('obar--tile') ? '' : 'View offer'}${ICON.arrow}</span></a>`;

  function mountBanner(page) {
    const A = document.querySelector('[data-offers-banner]'); if (A) return;               // already placed
    const q = new URLSearchParams(location.search);
    let html = '', anchor = null, where = 'afterend', cls = '';
    if (page === 'home') {
      anchor = document.querySelector('section.hero'); if (!anchor) return;
      html = `<section class="section obar-row" aria-label="Offers" data-offers-banner><div class="container"><div class="obar-row__in">${BANNERS.home.map(b => bar(b, 'obar--tile')).join('')}</div></div></section>`;
    } else {
      let key = null;
      if (page === 'category') key = catKey(q.get('cat') || 'mobiles');
      else if (page === 'need') key = catKey(NEED_CAT[q.get('need')]) || null;
      else if (page === 'cart') key = 'cart';
      else if (BANNERS[page]) key = page;                                                   // shop pages are named after their category
      if (!key && ['bags', 'laptops', 'clothing', 'footwear'].includes(page)) key = page === 'footwear' ? 'fashion' : page;
      const b = key && BANNERS[key]; if (!b) return;
      anchor = document.querySelector('.fwhero, .needhero, .cathead, #flowPage > :first-child'); if (!anchor) return;
      if (page === 'cart') where = 'beforebegin';
      html = `<div class="obar-wrap" data-offers-banner>${bar(b)}</div>`;
    }
    anchor.insertAdjacentHTML(where, html);
  }

  /* ---------- 3. product page pieces (called by app.js) ---------- */
  const rowHTML = o => `<li class="offer offer--${o.type}">
      <span class="offer__ic" aria-hidden="true">${ICON[o.type]}</span>
      <div class="offer__b"><b>${esc(o.title)}</b><span>${esc(o.detail)}</span>
        <details class="offer__tc"><summary>Terms</summary><ul>${o.tc.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details></div>
      ${o.code ? `<button type="button" class="offer__code" data-copy="${o.code}" aria-label="Copy code ${o.code}"><span>${o.code}</span>${ICON.copy}</button>` : ''}
    </li>`;

  function panelHTML(p) {
    const list = forProduct(p), best = bestSave(list);
    const groups = TYPES.map(([k, t]) => [k, t, list.filter(o => o.type === k)]).filter(g => g[2].length);
    return `<h2>Offers on this item</h2>
      ${best ? `<div class="offers__best"><div><small>Best price with offers</small><b>${inr(p.price - best)}</b></div><p>Save up to <b>${inr(best)}</b> more with the best bank offer or coupon below. Offers are applied at payment.</p></div>` : ''}
      <div class="offers__groups">${groups.map(([k, t, l]) => `<section class="ogroup"><h3>${t}<small>${l.length}</small></h3><ul>${l.map(rowHTML).join('')}</ul></section>`).join('')}</div>
      <p class="sample-note">Offers in this concept are sample content. Nothing is charged or applied.&ensp;<a href="${O}">See every offer</a></p>`;
  }
  const tabLabel = p => `Offers<small>${forProduct(p).length}</small>`;
  function buyLine(p) {
    const list = forProduct(p), t = top(p, 1)[0]; if (!t) return '';
    return `<a class="mo-offers" href="#offers" data-tab="offers"><span aria-hidden="true">${ICON[t.type]}</span><span><b>${esc(t.title)}</b><em>${list.length > 1 ? `+ ${list.length - 1} more offer${list.length > 2 ? 's' : ''}` : 'See details'}</em></span>${ICON.arrow}</a>`;
  }
  function productBar(p) {
    const list = forProduct(p), best = bestSave(list); if (!list.length) return '';
    const b = best
      ? { icon: 'bank', tag: `${list.length} offers on this item`, title: `Best price with offers: ${inr(p.price - best)}`, sub: `Save up to ${inr(best)} more`, href: '#offers' }
      : { icon: 'emi', tag: `${list.length} offers on this item`, title: top(p, 1)[0].title, sub: '', href: '#offers' };
    return `<div class="obar-wrap obar-wrap--pdp" data-offers-banner>${bar(b).replace('<a class="obar', '<a data-tab="offers" class="obar')}</div>`;
  }

  /* ---------- 4. copy a code (works anywhere a [data-copy] button exists) ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    e.preventDefault(); const code = b.dataset.copy;
    const done = () => { b.classList.add('is-copied'); const s = b.querySelector('span'); const old = s.textContent; s.textContent = 'Copied'; setTimeout(() => { s.textContent = old; b.classList.remove('is-copied'); }, 1400); };
    try { navigator.clipboard.writeText(code).then(done, done); } catch (err) { done(); }
  });

  /* ---------- 5. the Offers page ---------- */
  function renderPage(A) {
    const mount = document.getElementById('offersPage'); if (!mount) return;
    const q = new URLSearchParams(location.search), cats = CAT_LABEL();
    let type = (location.hash.slice(1) || 'all'), cat = q.get('cat') || 'all';
    if (type !== 'all' && !TYPES.some(t => t[0] === type)) type = 'all';
    if (cat !== 'all' && !cats[cat]) cat = 'all';
    const STORE = { fashion: 'footwear.html', clothing: 'clothing.html', laptops: 'laptops.html', bags: 'bags.html' };
    const shopHref = c => STORE[c] || `category.html?cat=${c}`;
    const applies = d => cat === 'all' || d.cats === 'all' || d.cats.includes(cat);
    document.title = 'Offers — Bazario Redesign Concept';
    mount.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><span aria-current="page">Offers</span></nav>
      <header class="cathead ohead"><div><span class="eyebrow">Offers</span><h1>Every offer, one calm page.</h1><p class="lead">Bank offers, coupons, EMI and exchange — grouped, labelled and easy to copy. Nothing hidden, nothing flashing.</p></div></header>
      <div class="ofilters">
        <div class="tabs" id="oType" role="tablist" aria-label="Offer type">${[['all', 'All offers'], ...TYPES].map(([k, t]) => `<button type="button" role="tab" class="tab" data-k="${k}" aria-selected="${k === type}">${t}</button>`).join('')}</div>
        <div class="tabs tabs--sm" id="oCat" role="tablist" aria-label="Category">${[['all', 'Everything'], ...Object.entries(cats)].map(([k, t]) => `<button type="button" role="tab" class="tab" data-k="${k}" aria-selected="${k === cat}">${t}</button>`).join('')}</div>
      </div>
      <div id="oList" class="ogrid" aria-live="polite"></div>
      <p class="sample-note" style="margin-top:28px">Offers in this concept are sample content. Nothing is charged or applied.</p>`;
    const list = mount.querySelector('#oList');
    const draw = () => {
      const items = DEFS.filter(d => (type === 'all' || d.type === type) && applies(d));
      list.innerHTML = items.length ? items.map(d => {
        const cs = d.cats === 'all' ? null : d.cats, target = cs ? (cat !== 'all' && cs.includes(cat) ? cat : cs[0]) : (cat !== 'all' ? cat : null);
        const shop = target ? shopHref(target) : 'index.html';
        return `<article class="ocard ocard--${d.type}"><span class="offer__ic" aria-hidden="true">${ICON[d.type]}</span>
          <small class="ocard__k">${(TYPES.find(t => t[0] === d.type) || [])[1]}</small>
          <h3>${esc(d.title)}</h3><p>${esc(detailOf(d, null))}</p>
          <p class="ocard__for">${cs ? 'On ' + cs.map(c => cats[c]).join(', ') : 'On everything'}</p>
          <div class="ocard__f">${d.code ? `<button type="button" class="offer__code" data-copy="${d.code}" aria-label="Copy code ${d.code}"><span>${d.code}</span>${ICON.copy}</button>` : '<span></span>'}<a class="ocard__shop" href="${shop}">${cs ? 'Shop ' + (cats[target] || '') : 'Start shopping'}${ICON.arrow}</a></div>
          <details class="offer__tc"><summary>Terms</summary><ul>${d.tc.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details></article>`;
      }).join('') : '<p class="empty">No offers match these filters.</p>';
    };
    const sync = () => { history.replaceState(null, '', location.pathname + (cat !== 'all' ? '?cat=' + cat : '') + (type !== 'all' ? '#' + type : '')); };
    const pick = (box, set) => box.addEventListener('click', e => {
      const b = e.target.closest('.tab'); if (!b) return; set(b.dataset.k);
      box.querySelectorAll('.tab').forEach(x => x.setAttribute('aria-selected', String(x === b))); draw(); sync();
    });
    pick(mount.querySelector('#oType'), v => { type = v; }); pick(mount.querySelector('#oCat'), v => { cat = v; });
    draw();
  }
  window.PAGES = window.PAGES || {};
  window.PAGES.offers = renderPage;

  window.OFFERS = { DEFS, TYPES, forProduct, top, bestSave, panelHTML, tabLabel, buyLine, productBar, mount: mountBanner, ICON };
})();
