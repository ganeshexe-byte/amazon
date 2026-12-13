/* ==========================================================
   Amazon.in redesign — app.js
   Vanilla JavaScript, no libraries.
   Powers: shared header/footer, live search, cart drawer,
   dark/light theme, hero carousel, deal filters, product pages.
   Reads its data from products.js.
   ========================================================== */
(() => {
  'use strict';

  const P = window.PRODUCTS, CATS = window.CATS;
  const PAGE = document.body.dataset.page;               // "home" | "product" | "category" | "login" | "account" | "cart" | "checkout" | "track" | "cancel" | "help"
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  const INR = new Intl.NumberFormat('en-IN'), ETA = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });   // built once — toLocaleString is slow
  const inr = n => '₹' + INR.format(n);
  const off = p => Math.round((1 - p.price / p.mrp) * 100);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eta = d => ETA.format(new Date(Date.now() + d * 864e5));
  const store = {                                         // localStorage that never throws
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  /* Photos: real photos saved by get-photos.mjs (listed in photos.js) win; otherwise
     phones use the drawn art and everything else uses Unsplash with an SVG fallback. */
  const artOf = (p, i) => (p.art && p.art.kind) ? window.itemArt(p, i) : window.phoneArt(p, i);   // drawn product art: phones use phoneArt, everything else itemArt
  const localList = p => (window.LOCAL_PHOTOS && window.LOCAL_PHOTOS[p.id]) || null;
  const STOCK_PHOTOS = true;    // true = Unsplash photos for non-phone products; false = the designed illustrations (images/*.svg). Phones always use the drawn art.
  const nPhotos = p => localList(p) ? localList(p).length : (p.art || STOCK_PHOTOS) ? p.photos.length : 1;
  const photo = (p, i = 0, w = 900) => {
    const L = localList(p); if (L) return L[i % L.length];
    if (p.art) return artOf(p, i);
    return STOCK_PHOTOS ? `https://images.unsplash.com/photo-${p.photos[i % p.photos.length]}?auto=format&fit=crop&w=${w}&q=80` : `images/${p.fallback}.svg`;
  };
  const fallbackSrc = p => p.art ? artOf(p, 0) : `images/${p.fallback}.svg`;
  window.__fb = id => fallbackSrc(byId[id]);              // used by inline onerror handlers
  const onErr = p => (p.art && !localList(p)) ? '' : `onerror="this.onerror=null;this.src=__fb('${p.id}');if(this.src.indexOf('data:')!==0)this.classList.add('is-fallback')"`;
  const img = (p, i, w, extra = '') => `<img src="${photo(p, i, w)}" alt="${esc(p.alt)}" decoding="async" ${extra} ${onErr(p)}>`;
  function setSrc(el, p, i, w) {                          // swap a photo and keep the fallback working
    el.classList.remove('is-fallback');
    el.onerror = () => { el.onerror = null; el.src = fallbackSrc(p); if (!p.art) el.classList.add('is-fallback'); };
    el.src = photo(p, i, w);
  }
  const centerTab = (el, smooth = true) => {                // scroll a tab bar sideways only — never move the page itself
    const box = el && el.parentElement; if (!box) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
  };
  const flushPop = list => { if (!list.length) return; void list[0].offsetWidth; list.forEach(c => c.classList.add('pop')); };   // one reflow for the whole batch, not one per card
  const badgeCls = p => p.badge === 'Best seller' ? 'best' : (p.badge === 'New' || p.badge === 'Flagship') ? 'new' : 'deal';
  const hasOff = p => p.mrp > p.price;
  const stars = r => `<span class="stars" style="--r:${r}" role="img" aria-label="${r} out of 5 stars"></span>`;

  const ICON = {
    trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/></svg>',
    search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cart: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.700 4.500 7 4.500c2 0 3.400 1 5 3 1.600-2 3-3 5-3 3.300 0 5.400 3.300 4.200 6.700-1.700 4.700-9.200 9.300-9.200 9.300z"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>',
    sun: '<svg class="i-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg>',
    moon: '<svg class="i-moon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.500 14.500A8.500 8.500 0 0 1 9.500 3.500a8.500 8.500 0 1 0 11 11z"/></svg>',
    spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.900 6.100L20 10l-6.100 1.900L12 18l-1.900-6.100L4 10l6.100-1.900z"/></svg>'
  };

  /* ==========================================================
     1. THEME  (light / dark, circular reveal where supported)
     ========================================================== */
  function applyTheme(t) {
    root.dataset.theme = t;
    const sw = $('#themeToggle');
    if (sw) sw.setAttribute('aria-checked', String(t === 'dark'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#0a0e13' : '#131921';
  }
  function setTheme(t, x, y) {
    try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    if (reduceMotion) return applyTheme(t);
    if (document.startViewTransition) {
      // the old page stays on screen while the new theme reveals over it — the screen never blanks
      const phone = matchMedia('(max-width: 760px)').matches;
      root.classList.add('theme-vt'); if (phone) root.classList.add('theme-vt--fade');
      const vt = document.startViewTransition(() => applyTheme(t));
      vt.updateCallbackDone.catch(() => {});
      vt.ready.then(() => {
        if (phone) return;                                   // phones: a plain cross-fade is lighter than the circle
        const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
      vt.finished.catch(() => {}).finally(() => root.classList.remove('theme-vt', 'theme-vt--fade'));
      return;
    }
    // browsers without View Transitions: cross-fade the colours in place
    root.classList.add('theme-fade'); applyTheme(t);
    setTimeout(() => root.classList.remove('theme-fade'), 500);
  }

  /* ==========================================================
     2. SHARED LAYOUT  (header, footer, cart drawer, about)
     ========================================================== */
  const NAV = Object.entries(CATS);
  const STORE_PAGE = { fashion: 'footwear.html', clothing: 'clothing.html', laptops: 'laptops.html', bags: 'bags.html' };          // categories that have their own store page
  const catHref = (cat, brand) => STORE_PAGE[cat] ? STORE_PAGE[cat] + (brand ? '?brand=' + encodeURIComponent(brand) : '') : `category.html?cat=${cat}` + (brand ? '&brand=' + encodeURIComponent(brand) : '');

  const MI = {                                              // bottom-bar icons
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.500 12 4l9 7.500"/><path d="M5.500 10v10h13V10"/><path d="M10 20v-5h4v5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width="7" height="7" rx="2"/><rect x="13.500" y="3.500" width="7" height="7" rx="2"/><rect x="3.500" y="13.500" width="7" height="7" rx="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.200 2 8 6"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.400"/><circle cx="18" cy="20" r="1.400"/><path d="M2 3h3l2.400 12.200a1.500 1.500 0 0 0 1.500 1.200h8.700a1.500 1.500 0 0 0 1.500-1.100L21 8H6"/></svg>'
  };

  function mountLayout() {
    $('#siteHeader').outerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <header class="header" id="header">
      <div class="container header__main">
        <a href="index.html" class="brand" aria-label="Amazon.in home">amazon<span>.in</span></a>
        <button class="location" type="button" aria-label="Choose delivery location">${ICON.pin}<span>Deliver to<strong>Bengaluru 560001</strong></span></button>
        <form class="search" role="search" id="searchForm" autocomplete="off">
          <label class="sr-only" for="q">Search products</label>
          <select id="qcat" aria-label="Search category"><option value="all">All</option>${NAV.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
          <input id="q" type="search" placeholder="Search Sony, iPhone, laptop, shoes…" role="combobox" aria-expanded="false" aria-controls="suggest" aria-autocomplete="list">
          <kbd class="search__key" aria-hidden="true">/</kbd>
          <button type="submit" aria-label="Search">${ICON.search}</button>
          <ul class="suggest" id="suggest" role="listbox" hidden></ul>
        </form>
        <div class="header__actions">
          <button class="tswitch" id="themeToggle" type="button" role="switch" aria-checked="false" aria-label="Dark mode">
            <span class="tswitch__thumb">${ICON.sun}${ICON.moon}</span>
          </button>
          <a href="${getUser() ? 'account.html' : 'login.html'}" class="hdr-link" id="acctLink">Hello, ${getUser() ? esc(getUser().name.split(' ')[0]) : 'sign in'}<strong>Account</strong></a>
          <button class="cart" id="cartBtn" type="button" aria-label="Open cart">${ICON.cart}<span class="cart__count" id="cartCount">0</span><span class="cart__txt">Cart</span></button>
        </div>
      </div>
      <nav class="catbar" aria-label="Main categories">
        <div class="container">
          <ul class="catbar__list" id="catbar">
            <li><a href="index.html#categories" class="catbar__all"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>All</a></li>
            <li><a href="index.html" data-top class="${PAGE === 'home' ? 'is-active' : ''}" id="navHome">Home</a></li>
            ${NAV.map(([k, l]) => `<li><a href="${catHref(k)}" data-nav="${k}">${l}</a></li>`).join('')}
            <li class="catbar__push"><a href="index.html#deals" data-cat="all" class="catbar__deal">Today's Deals</a></li>
          </ul>
        </div>
      </nav>
    </header>`;

    $('#siteFooter').outerHTML = `
    <a href="#top" class="to-top">Back to top</a>
    <footer class="footer">
      <div class="container footer__grid">
        <div><h4>Get to know us</h4><ul><li><a href="#">About us</a></li><li><a href="#">Careers</a></li><li><a href="#">Press</a></li><li><a href="#">Sustainability</a></li></ul></div>
        <div><h4>Make money with us</h4><ul><li><a href="#">Sell on Amazon</a></li><li><a href="#">Become an affiliate</a></li><li><a href="#">Advertise</a></li><li><a href="#">Deliver with us</a></li></ul></div>
        <div><h4>Payments</h4><ul><li><a href="#">Credit and debit cards</a></li><li><a href="#">UPI</a></li><li><a href="#">EMI options</a></li><li><a href="#">Gift cards</a></li></ul></div>
        <div><h4>Help</h4><ul><li><a href="account.html">Your account</a></li><li><a href="account.html#orders">Track orders</a></li><li><a href="help.html#returns">Returns centre</a></li><li><a href="help.html">Contact us</a></li></ul></div>
      </div>
      <div class="footer__bar">
        <p>Redesign concept for portfolio use — not affiliated with Amazon. Photos from Unsplash; phones and other items without a photo are original illustrations drawn in code. Brand names are used for illustration only; prices, ratings and counts are sample content.</p>
      </div>
    </footer>

    <div class="overlay" id="overlay"></div>
    <aside class="drawer" id="drawer" aria-label="Shopping cart" tabindex="-1">
      <div class="drawer__head"><span class="drawer__grab" aria-hidden="true"></span><h2>Your cart <span id="cartN"></span></h2><button class="icon-btn" id="drawerClose" type="button" aria-label="Close cart">${ICON.close}</button></div>
      <ul class="drawer__list" id="cartList"></ul>
      <div class="drawer__foot" id="cartFoot"></div>
    </aside>
    <div class="toasts" id="toasts" role="status" aria-live="polite"></div>

    <nav class="bnav" id="bnav" aria-label="Mobile navigation">
      <a href="index.html" class="bnav__i" data-b="home">${MI.home}<span>Home</span></a>
      <button type="button" class="bnav__i" data-b="menu" aria-haspopup="dialog">${MI.grid}<span>Categories</span></button>
      <button type="button" class="bnav__i" data-b="search">${MI.search}<span>Search</span></button>
      <a href="${getUser() ? 'account.html' : 'login.html'}" class="bnav__i" data-b="account">${MI.user}<span>Account</span></a>
      <button type="button" class="bnav__i" data-b="cart">${MI.cart}<span>Cart</span><em class="bnav__n" id="bnavCount" hidden></em></button>
    </nav>
    <div class="msheet" id="msheet" hidden>
      <div class="msheet__bg" data-close></div>
      <div class="msheet__panel" role="dialog" aria-modal="true" aria-labelledby="msT" tabindex="-1">
        <div class="msheet__grab" aria-hidden="true"></div>
        <div class="msheet__head"><h2 id="msT">Menu</h2><button class="icon-btn" type="button" data-close aria-label="Close menu">${ICON.close}</button></div>
        <div class="msheet__body">
          <a class="msheet__me" href="${getUser() ? 'account.html' : 'login.html'}">
            <span class="av" aria-hidden="true">${getUser() ? esc(getUser().name.trim()[0].toUpperCase()) : MI.user}</span>
            <span class="msheet__who"><b>${getUser() ? 'Hello, ' + esc(getUser().name.split(' ')[0]) : 'Sign in'}</b><small>${getUser() ? 'Your account, orders and wish list' : 'Orders, wish list and faster checkout'}</small></span>${ICON.right}
          </a>
          ${window.NEEDS ? `<h3>Shop by need</h3><div class="msheet__chips">${Object.entries(window.NEEDS).map(([k, n]) => `<a class="mchip" href="need.html?need=${k}">${esc(n.label)}${ICON.right}</a>`).join('')}</div>` : ''}
          <h3>Departments</h3>
          <ul class="msheet__list">${NAV.map(([k, l]) => `<li><a href="${catHref(k)}">${l}${ICON.right}</a></li>`).join('')}</ul>
          <h3>Your account &amp; help</h3>
          <ul class="msheet__list">
            <li><a href="account.html#orders">Your orders${ICON.right}</a></li>
            <li><a href="account.html#wishlist">Wish list${ICON.right}</a></li>
            <li><a href="account.html#addresses">Addresses${ICON.right}</a></li>
            <li><a href="help.html">Help centre — talk to a person${ICON.right}</a></li>
            <li><a href="help.html#returns">Returns centre${ICON.right}</a></li>
          </ul>
          <button class="msheet__about" type="button" data-about>${ICON.spark}About this redesign</button>
        </div>
      </div>
    </div>

    <button class="about-fab" id="aboutBtn" type="button">${ICON.spark}<span>About this redesign</span></button>
    <dialog class="about" id="about" aria-labelledby="aboutT">
      <form method="dialog"><button class="icon-btn about__x" aria-label="Close">${ICON.close}</button></form>
      <header class="about__head">
        <span class="eyebrow">UX case study</span>
        <h2 id="aboutT">Amazon.in, decluttered</h2>
        <p class="about__lead">A research-led redesign by <b>Ganesh Gaikwad</b> — from frustrated shoppers to a tested prototype.</p>
      </header>
      <div class="about__body" id="caseBody"><p class="cs__loading">Loading case study…</p></div>
      <footer class="about__links">
        <a class="btn btn--primary" href="https://www.behance.net/ganeshgaikwad50" target="_blank" rel="noopener">View my Behance</a>
        <a class="btn btn--outline" href="https://www.linkedin.com/in/ganesh-sanjay-gaikwad-342321417" target="_blank" rel="noopener">Connect on LinkedIn</a>
      </footer>
    </dialog>`;
  }

  /* ---------- toast ---------- */
  function toast(html, ms = 2600, action) {
    const box = $('#toasts');
    while (box.children.length >= 3) box.firstElementChild.remove();       // never stack more than three
    const t = document.createElement('div');
    t.className = 'toast' + (action ? ' toast--act' : '');
    t.setAttribute('role', 'status');
    t.innerHTML = `<span class="toast__ic">${ICON.check}</span><span class="toast__tx">${html}</span>${action ? `<button type="button" class="toast__act">${action.label}</button>` : ''}`;
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    let gone = false;
    const bye = () => { if (gone) return; gone = true; t.classList.remove('in'); setTimeout(() => t.remove(), 450); };
    if (action) { ms = Math.max(ms, 5200); t.querySelector('.toast__act').addEventListener('click', () => { action.fn(); bye(); }); }
    setTimeout(bye, ms);
  }

  /* ==========================================================
     3. SEARCH  (live suggestions, keyboard friendly)
     ========================================================== */
  function initSearch() {
    const form = $('#searchForm'), input = $('#q'), sel = $('#qcat'), list = $('#suggest');
    let items = [], idx = -1;
    const close = () => { list.hidden = true; idx = -1; input.setAttribute('aria-expanded', 'false'); };
    const find = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) return [];
      return P.filter(p => (sel.value === 'all' || p.cat === sel.value) &&
        `${p.brand} ${p.name} ${p.title} ${CATS[p.cat]}`.toLowerCase().includes(q)).slice(0, 6);
    };
    const mark = () => $$('li[role="option"]', list).forEach((li, i) => li.classList.toggle('is-active', i === idx));
    const render = () => {
      if (!input.value.trim()) return close();
      items = find(); idx = -1;
      list.innerHTML = items.length
        ? items.map((p, i) => `<li role="option" id="sg${i}"><a href="product.html?id=${p.id}">${img(p, 0, 120, 'width="48" height="48"')}<span class="suggest__t"><b>${p.brand}</b> ${p.name}<small>${CATS[p.cat]}</small></span><em>${inr(p.price)}</em></a></li>`).join('')
        : `<li class="suggest__empty">No products match “${esc(input.value.trim())}”. Try “Sony”, “laptop” or “shoes”.</li>`;
      list.hidden = false; input.setAttribute('aria-expanded', 'true');
    };
    input.addEventListener('input', render);
    sel.addEventListener('change', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!items.length) return;
        e.preventDefault();
        idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        mark(); input.setAttribute('aria-activedescendant', 'sg' + idx);
      } else if (e.key === 'Escape') { close(); input.blur(); }
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      items = find();
      if (!input.value.trim()) return input.focus();
      const target = items[idx >= 0 ? idx : 0];
      if (target) location.href = `product.html?id=${target.id}`;
      else toast('No matching products in this concept. Try “Sony” or “laptop”.');
    });
    document.addEventListener('click', e => { if (!form.contains(e.target)) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  /* ==========================================================
     4. CART  (drawer, quantity, savings, fly-to-cart)
     ========================================================== */
  let cart = store.get('cart', {});
  let sizes = store.get('sizes', {});                                  // footwear: chosen size per product, e.g. { 'bata-hawaii-flip-flops-m': '8' }
  const sizeLbl = id => { const z = sizes[id]; if (!z) return ''; const q = byId[id]; return q && q.cl ? z : 'UK ' + z; };
  const wish = new Set(store.get('wish', []));
  const saveCart = () => { store.set('cart', cart); renderCart(); };

  let lastKey = '', lastIds = new Set();
  const qtyBtn = n => n <= 1
    ? `<button type="button" data-dec class="is-trash" aria-label="Remove from cart">${ICON.trash}</button>`
    : '<button type="button" data-dec aria-label="Decrease quantity">−</button>';
  function renderCart() {
    const ids = Object.keys(cart).filter(id => byId[id]);
    const count = ids.reduce((n, id) => n + cart[id], 0);
    const total = ids.reduce((s, id) => s + byId[id].price * cart[id], 0);
    const saved = ids.reduce((s, id) => s + (byId[id].mrp - byId[id].price) * cart[id], 0);
    $('#cartCount').textContent = count;
    $('#cartN').textContent = count ? `(${count})` : '';
    const key = ids.join('|');
    const list = $('#cartList');
    if (ids.length && key === lastKey) {                                  // same items: patch numbers in place, no flash
      ids.forEach(id => {
        const li = list.querySelector(`.citem[data-id="${id}"]`); if (!li) return;
        const sp = li.querySelector('.qty span'); if (sp.textContent !== String(cart[id])) { sp.textContent = cart[id]; sp.classList.remove('tick'); void sp.offsetWidth; sp.classList.add('tick'); }
        li.querySelector('.citem__r strong').textContent = inr(byId[id].price * cart[id]);
        const d = li.querySelector('[data-dec]'), trash = d.classList.contains('is-trash');
        if (trash !== (cart[id] <= 1)) d.outerHTML = qtyBtn(cart[id]);
      });
    } else {
      list.innerHTML = ids.length ? ids.map(id => {
        const p = byId[id];
        return `<li class="citem${lastKey && !lastIds.has(id) ? ' is-new' : ''}" data-id="${id}">
        <a href="product.html?id=${id}" class="citem__img">${img(p, 0, 200, 'width="80" height="80"')}</a>
        <div class="citem__main"><span class="card__brand">${p.brand}</span>
          <a href="product.html?id=${id}" class="citem__t">${p.name}</a>
          ${sizeLbl(id) ? `<small class="citem__v">Size: ${sizeLbl(id)}</small>` : ''}
          <div class="qty">${qtyBtn(cart[id])}<span aria-live="polite">${cart[id]}</span><button type="button" data-inc aria-label="Increase quantity">+</button></div></div>
        <div class="citem__r"><strong>${inr(p.price * cart[id])}</strong><button type="button" data-rm class="citem__rm" aria-label="Remove ${esc(p.brand)} ${esc(p.name)} from cart">${ICON.trash}<span>Remove</span></button></div>
      </li>`;
      }).join('') : `<li class="cart-empty"><div class="cart-empty__art">${ICON.cart}</div><h3>Your cart is empty</h3><p>Great deals are waiting — add something you love.</p><a class="btn btn--primary" href="index.html#deals" data-close>Browse deals</a></li>`;
    }
    lastKey = key; lastIds = new Set(ids);
    $('#cartFoot').innerHTML = ids.length ? `
      ${saved ? `<p class="drawer__save">You're saving <b>${inr(saved)}</b> on this order</p>` : ''}
      <div class="drawer__row"><span>Subtotal</span><strong>${inr(total)}</strong></div>
      <p class="drawer__note"><b>FREE delivery</b> on this order · Inclusive of all taxes</p>
      <button class="btn btn--primary btn--block" type="button" id="checkout">Proceed to checkout ${ICON.arrow}</button>
      <a class="drawer__view" href="cart.html">View full cart</a>` : '';
  }
  /* remove with a collapse animation and a 5-second Undo */
  function removeFromCart(id, li) {
    const qty = cart[id], p = byId[id]; if (!qty || !p) return;
    const finish = () => {
      delete cart[id]; saveCart();
      toast(`<b>${esc(p.brand)} ${esc(p.name)}</b> removed`, 5200, { label: 'Undo', fn: () => { cart[id] = qty; saveCart(); } });
    };
    if (li && !reduceMotion) {
      li.style.height = li.offsetHeight + 'px'; void li.offsetHeight; li.classList.add('is-leaving');
      setTimeout(finish, 330);
    } else finish();
  }
  function addToCart(id, qty = 1, srcEl) {
    if (!byId[id]) return;
    cart[id] = Math.min((cart[id] || 0) + qty, 10);
    saveCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    fly(srcEl);
    toast(`<b>${esc(byId[id].brand)} ${esc(byId[id].name)}</b> added to cart`);
  }
  function fly(el) {
    if (reduceMotion || !el) return;
    const a = el.getBoundingClientRect(), b = $('#cartBtn').getBoundingClientRect();
    if (!a.width) return;
    const g = el.cloneNode(true);
    Object.assign(g.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', margin: 0, zIndex: 400, pointerEvents: 'none', borderRadius: '18px', objectFit: 'cover', transformOrigin: 'center', viewTransitionName: 'none' });
    document.body.appendChild(g);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    g.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .55}px,${dy * .35 - 60}px) scale(.45)`, opacity: .95, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: .15 }
    ], { duration: 850, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.then(() => g.remove()).catch(() => g.remove());
  }
  let lastFocus = null;
  function openDrawer() { lastFocus = document.activeElement; $('#drawer').classList.add('open'); $('#overlay').classList.add('show'); document.body.classList.add('no-scroll'); $('#drawer').focus({ preventScroll: true }); }
  function closeDrawer() { $('#drawer').classList.remove('open'); $('#overlay').classList.remove('show'); document.body.classList.remove('no-scroll'); if (lastFocus) lastFocus.focus({ preventScroll: true }); }

  function initDrawerSwipe() {
    const dr = $('#drawer'), head = dr.querySelector('.drawer__head'); let y0 = null, dy = 0;
    const phone = () => matchMedia('(max-width: 760px)').matches;
    head.addEventListener('touchstart', e => { if (!phone()) return; y0 = e.touches[0].clientY; dy = 0; dr.style.transition = 'none'; }, { passive: true });
    head.addEventListener('touchmove', e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); dr.style.transform = `translateY(${dy}px)`; }, { passive: true });
    const end = () => { if (y0 === null) return; y0 = null; dr.style.transition = ''; dr.style.transform = ''; if (dy > 90) closeDrawer(); };
    head.addEventListener('touchend', end); head.addEventListener('touchcancel', end);
  }

  function initCart() {
    $('#cartBtn').addEventListener('click', openDrawer);
    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#overlay').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#drawer').classList.contains('open')) closeDrawer(); });
    $('#drawer').addEventListener('click', e => {
      if (e.target.closest('[data-close]')) return closeDrawer();
      if (e.target.closest('#checkout')) { location.href = 'checkout.html'; return; }
      const li = e.target.closest('.citem'); if (!li) return;
      const id = li.dataset.id;
      if (e.target.closest('[data-inc]')) cart[id] = Math.min(cart[id] + 1, 10);
      else if (e.target.closest('[data-dec]')) { if (cart[id] <= 1) return removeFromCart(id, li); cart[id] -= 1; }
      else if (e.target.closest('[data-rm]')) return removeFromCart(id, li);
      else return;
      saveCart();
    });
    initDrawerSwipe();
    renderCart();
  }

  /* ---------- wishlist ---------- */
  const wishBtn = (id, cls = '') => `<button class="wish ${cls}" type="button" data-wish="${id}" aria-pressed="${wish.has(id)}" aria-label="Save to wishlist">${ICON.heart}</button>`;

  /* ==========================================================
     5. PRODUCT CARD  (one component used everywhere)
     ========================================================== */
  function cardHTML(p, i = 0) {
    const badge = badgeCls(p);
    const low = p.stock <= 10;
    return `
    <article class="card reveal" data-id="${p.id}" data-cat="${p.cat}" data-brand="${esc(p.brand)}" style="--i:${i % 4};--d:${i * 55}ms">
      <div class="card__media">
        <a href="product.html?id=${p.id}" class="card__img" tabindex="-1" aria-hidden="true">
          <span class="badge badge--${badge}">${p.badge}</span>
          ${img(p, 0, 640, 'loading="lazy" width="640" height="640"')}
        </a>
        ${wishBtn(p.id)}
        <button class="card__add" type="button" data-add="${p.id}">Add to cart</button>
      </div>
      <div class="card__body">
        <span class="card__brand">${p.brand}</span>
        <a href="product.html?id=${p.id}" class="card__title">${p.title}</a>
        <div class="rating">${stars(p.rating)}<span>${p.rating}</span><span class="rating__n">(${p.reviews.toLocaleString('en-IN')})</span></div>
        <p class="proof${low ? ' proof--urgent' : ''}">${low ? `Only ${p.stock} left in stock` : `${p.bought} bought in past month`}</p>
        <div class="price"><span class="price__now"><sup>₹</sup>${p.price.toLocaleString('en-IN')}</span>${hasOff(p) ? `<span class="price__mrp">${inr(p.mrp)}</span><span class="price__off">${off(p)}% off</span>` : ''}</div>
        <div class="delivery"><b>FREE delivery</b> by ${eta(2)}</div>
      </div>
    </article>`;
  }

  /* ==========================================================
     6. HOME PAGE
     ========================================================== */
  const homeP = P.filter(p => p.home !== false);
  const CIRCLES = [
    ['Mobiles', 'mobiles', 'apple-iphone-17-pro-max'], ['Laptops', 'laptops', 'apple-macbook-air-m3'],
    ['Headphones', 'audio', 'sony-wh-1000xm5'], ['Earbuds', 'audio', 'apple-airpods-pro-2'],
    ['Smartwatches', 'wearables', 'apple-watch-se'], ['Speakers', 'audio', 'jbl-flip-6'],
    ['Footwear', 'fashion', 'nike-revolution-7'], ['Clothing', 'clothing', 'van-heusen-slim-fit-formal-shirt-shirt-m'], ['Kitchen', 'home', 'philips-3200-espresso'],
    ['Storage', 'computers', 'samsung-t7-ssd'], ['Mice', 'computers', 'logitech-g102-lightsync'], ['Bags', 'bags', 'american-tourister-backpack']
  ];
  const ALLCATS = {
    'Electronics': ['Mobiles & Accessories', 'Laptops & Tablets', 'Headphones & Earbuds', 'Smartwatches', 'Televisions', 'Cameras', 'Gaming', 'Speakers'],
    'Fashion': ['Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Fashion', 'Footwear', 'Watches', 'Jewellery', 'Bags & Luggage', 'Sunglasses'],
    'Home & Living': ['Furniture', 'Kitchen & Dining', 'Home Décor', 'Large Appliances', 'Small Appliances', 'Bedding & Bath', 'Lighting', 'Garden & Outdoors'],
    'Beauty & Health': ['Makeup', 'Skincare', 'Haircare', 'Fragrances', 'Grooming', 'Personal Care', 'Health & Wellness', 'Vitamins & Supplements'],
    'Lifestyle & More': ['Grocery & Gourmet', 'Sports & Fitness', 'Books', 'Toys & Games', 'Pet Supplies', 'Car & Bike', 'Stationery', 'Gift Cards']
  };
  /* the entries that have a real store page behind them */
  const ALLCAT_LINKS = { 'Mobiles & Accessories': 'category.html?cat=mobiles', 'Laptops & Tablets': 'laptops.html', 'Headphones & Earbuds': 'category.html?cat=audio', 'Smartwatches': 'category.html?cat=wearables', 'Speakers': 'category.html?cat=audio', 'Men\'s Clothing': 'clothing.html?for=men', 'Women\'s Clothing': 'clothing.html?for=women', 'Kids\' Fashion': 'clothing.html?for=kids', 'Footwear': 'footwear.html', 'Bags & Luggage': 'bags.html', 'Kitchen & Dining': 'category.html?cat=home', 'Small Appliances': 'category.html?cat=home' };
  const TILES = [
    { t: 'Work & study setup', s: 'Laptops, storage, monitors', need: 'work', id: 'apple-macbook-air-m3', photo: 1 },
    { t: 'Sound that moves you', s: 'Speakers, earbuds, soundbars', need: 'sound', id: 'sony-wh-1000xm5', photo: 1 },
    { t: 'Fitness & wearables', s: 'Watches, bands, shoes', need: 'fitness', id: 'apple-watch-se', photo: 0 },
    { t: 'Smart home & kitchen', s: 'Appliances, coffee, cleaning', need: 'kitchen', id: 'philips-3200-espresso', photo: 1 }
  ];

  function renderHero() {
    const heroes = P.filter(p => p.hero), dotd = byId['jbl-flip-6'];
    $('#hero').innerHTML = `
    <div class="carousel" id="carousel" role="region" aria-roledescription="carousel" aria-label="Featured products">
      ${heroes.map((p, i) => `
      <article class="slide" aria-roledescription="slide" aria-label="${i + 1} of ${heroes.length}">
        <div class="slide__copy">
          <span class="eyebrow">${p.hero.kicker}</span>
          <h2>${p.hero.a} <em>${p.hero.b}</em></h2>
          <p>${p.hero.sub}</p>
          <div class="hero__cta">
            <a class="btn btn--primary" href="product.html?id=${p.id}">${p.hero.cta} ${ICON.arrow}</a>
            <a class="btn btn--ghost" href="#deals" data-cat="all">See all deals</a>
          </div>
        </div>
        <a class="slide__media" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">
          ${img(p, 0, 1100, i === 0 ? 'fetchpriority="high"' : 'loading="lazy"')}
          <span class="chip chip--price">${inr(p.price)}${hasOff(p) ? ` <s>${inr(p.mrp)}</s>` : ''}</span>
          <span class="chip chip--rate">${stars(p.rating)} ${p.rating}</span>
        </a>
      </article>`).join('')}
      <div class="carousel__ui">
        <button class="car-btn carousel__prev" type="button" aria-label="Previous slide">${ICON.left}</button>
        <div class="pills">${heroes.map((p, i) => `<button class="pill" type="button" aria-label="Go to slide ${i + 1}"><i></i></button>`).join('')}</div>
        <button class="car-btn carousel__next" type="button" aria-label="Next slide">${ICON.right}</button>
      </div>
    </div>
    <aside class="hero__side" aria-label="Deal of the day">
      <article class="dotd">
        <div class="dotd__top"><span class="eyebrow eyebrow--dark">Deal of the day</span><span class="countdown" title="Time left today"><span class="countdown__dot"></span><span data-countdown>--:--:--</span></span></div>
        <a class="dotd__img" href="product.html?id=${dotd.id}">${img(dotd, 0, 640, 'loading="lazy"')}<span class="badge badge--deal">${off(dotd)}% off</span></a>
        <div class="dotd__body">
          <span class="card__brand">${dotd.brand}</span>
          <a class="dotd__title" href="product.html?id=${dotd.id}">${dotd.name} Portable Bluetooth Speaker</a>
          <div class="price"><span class="price__now"><sup>₹</sup>${dotd.price.toLocaleString('en-IN')}</span><span class="price__mrp">${inr(dotd.mrp)}</span></div>
          <button class="btn btn--primary btn--block" type="button" data-add="${dotd.id}">Add to cart</button>
        </div>
      </article>
      <div class="perks"><span>🚚 Free delivery</span><span>↩️ Easy returns</span><span>🔒 Secure payments</span></div>
    </aside>`;
    initCarousel();
  }

  function initCarousel() {
    const c = $('#carousel'), slides = $$('.slide', c), pills = $$('.pill', c);
    let cur = 0;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { const a = i === cur; s.classList.toggle('is-active', a); s.inert = !a; s.setAttribute('aria-hidden', String(!a)); });
      pills.forEach((p, i) => {
        p.classList.toggle('is-active', i === cur); p.setAttribute('aria-current', String(i === cur));
        const bar = $('i', p); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      });
    };
    let busy = false;
    const goL = (n, dir) => {                                                  // slide changes you trigger get the liquid sweep; autoplay stays quiet
      if (busy) return; if (!window.Liquid || reduceMotion) return go(n);
      busy = true; Liquid.run(c, { dir, dur: 900, color: '#ff9900', accent: '#ffd814', mid: () => go(n), done: () => { busy = false; } });
    };
    pills.forEach((p, i) => p.addEventListener('click', () => { if (i !== cur) goL(i, i > cur ? 1 : -1); }));
    $('.carousel__prev', c).addEventListener('click', () => goL(cur - 1, -1));
    $('.carousel__next', c).addEventListener('click', () => goL(cur + 1, 1));
    c.addEventListener('animationend', e => { if (e.target.matches('.pill.is-active i')) go(cur + 1); });  // the progress pill drives autoplay
    let x0 = null;
    c.addEventListener('pointerdown', e => { x0 = e.clientX; });
    c.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60) goL(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
    c.addEventListener('pointermove', e => {
      if (reduceMotion || e.pointerType === 'touch') return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    c.addEventListener('keydown', e => { if (e.key === 'ArrowRight') goL(cur + 1, 1); if (e.key === 'ArrowLeft') goL(cur - 1, -1); });
    go(0);
  }

  let activeCat = 'all';
  function moveInd() {
    const t = $('.tab[aria-selected="true"]'), ind = $('.tabs__ind');
    if (!t || !ind) return;
    ind.style.width = t.offsetWidth + 'px';
    ind.style.transform = `translateX(${t.offsetLeft}px)`;
  }
  function applyFilter(cat, scroll) {
    cat = (cat === 'all' || CATS[cat]) ? cat : 'all';
    activeCat = cat;
    $$('.tab').forEach(t => { const a = t.dataset.cat === cat; t.setAttribute('aria-selected', String(a)); t.tabIndex = a ? 0 : -1; });
    moveInd();
    const tab = $(`.tab[data-cat="${cat}"]`); if (tab) centerTab(tab);
    let n = 0; const replay = [];
    $$('#dealGrid .card').forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !show;
      if (show) { card.style.setProperty('--d', (n++ * 60) + 'ms'); card.classList.add('in'); card.classList.remove('pop'); replay.push(card); }
    });
    flushPop(replay);
    $('#navHome').classList.toggle('is-active', cat === 'all');
    const sa = $('#seeAll'); if (sa) { sa.hidden = cat === 'all'; if (cat !== 'all') { sa.href = catHref(cat); sa.innerHTML = `Browse all ${CATS[cat]} by brand ${ICON.arrow}`; } }
    if (scroll) $('#deals').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function renderHome() {
    renderHero();
    $('#cats').innerHTML = CIRCLES.map(([label, cat, id], i) => `
      <a href="${catHref(cat)}" class="cat reveal" style="--i:${i}">
        <span class="cat__icon">${img(byId[id], 0, 240, 'loading="lazy" width="112" height="112"')}</span>${label}</a>`).join('');
    $('#allcatsGrid').innerHTML = Object.entries(ALLCATS).map(([g, items], i) =>
      `<div class="allcats__group" style="--g:${i}"><h3>${g}</h3><ul>${items.map(x => `<li><a href="${esc(ALLCAT_LINKS[x] || '#')}">${esc(x)}</a></li>`).join('')}</ul></div>`).join('');
    $('#dealGrid').innerHTML = homeP.map(cardHTML).join('');
    const tabs = [['all', 'All'], ...Object.entries(CATS)];
    $('#tabs').innerHTML = '<span class="tabs__ind" aria-hidden="true"></span>' + tabs.map(([k, l]) =>
      `<button type="button" role="tab" class="tab" data-cat="${k}" aria-selected="false">${l}</button>`).join('');
    $('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) applyFilter(t.dataset.cat); });
    $('#tabs').addEventListener('keydown', e => {
      const all = $$('.tab'), i = all.indexOf(document.activeElement);
      if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
      const n = all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
      n.focus(); applyFilter(n.dataset.cat);
    });
    $('#seeAll').innerHTML = `Browse all ${CATS.mobiles} by brand ${ICON.arrow}`;
    $('#tiles').innerHTML = TILES.map((t, i) => `
      <a class="tile reveal" style="--i:${i}" href="need.html?need=${t.need}">
        ${img(byId[t.id], t.photo, 800, 'loading="lazy"')}
        <span class="tile__txt"><b>${t.t}</b><small>${t.s}</small></span><span class="tile__go">${ICON.arrow}</span>
      </a>`).join('');
    const q = new URLSearchParams(location.search).get('cat');
    applyFilter(q || 'all', false);
    if (q && location.hash === '#deals') setTimeout(() => $('#deals').scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
    addEventListener('resize', moveInd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
  }

  /* ==========================================================
     7. PRODUCT PAGE
     ========================================================== */
  const compact = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'K' : String(n);
  const dist = r => {                                     // sample star distribution from the average rating
    const w = [1, 2, 3, 4, 5].map(s => Math.exp(-Math.pow(s - (r + .35), 2) / 1.28));
    const t = w.reduce((a, b) => a + b, 0), pct = w.map(x => Math.round(x / t * 100));
    pct[4] += 100 - pct.reduce((a, b) => a + b, 0);
    return pct;
  };

  // footwear size picker: UK size chips, sold-out sizes struck through, plus a size guide
  function sizeBlock(p) {
    if (p.cl) return window.CLOTHING.sizeBlock(p);
    const F = window.FOOTWEAR, rows = F.sizeRows(p.foot.sizes, p.foot.aud);
    return `<div class="options sizeopt" id="size" role="group" aria-labelledby="sizeL">
      <p id="sizeL">Size: <b id="sizeLabel">Select a size</b></p>
      <div class="options__row sizes">${p.foot.sizes.map(z => { const out = p.foot.soldOut.includes(z); return `<button type="button" class="opt opt--size" role="radio" aria-checked="false" data-s="${z}"${out ? ' disabled' : ''} title="${out ? 'Out of stock' : (F.KID_FIT[z] ? 'Fits about ' + F.KID_FIT[z] : 'UK ' + z)}">${z}${out ? '<span class="sr-only"> — out of stock</span>' : ''}</button>`; }).join('')}</div>
      <p class="sizehint" id="sizeHint" aria-live="polite"></p>
      <details class="sizeguide"><summary>Size guide</summary>
        <table class="specs"><thead><tr><th>UK</th><th>EU</th><th>Foot length</th>${rows[0].fit ? '<th>Fits about</th>' : ''}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r.uk}</th><td>${r.eu}</td><td>${r.cm} cm</td>${r.fit ? `<td>${r.fit}</td>` : ''}</tr>`).join('')}</tbody></table>
        <p class="sample-note">Approximate. Measure heel to longest toe; for kids add about 1 cm.</p>
      </details>
    </div>`;
  }

  function renderProduct() {
    const mount = $('#pdp'), id = new URLSearchParams(location.search).get('id'), p = byId[id];
    if (!p) {
      mount.innerHTML = `<div class="notfound"><h1>We couldn’t find that product</h1><p>It may not exist in this concept.</p><a class="btn btn--primary" href="index.html#deals">Back to deals</a></div>`;
      return;
    }
    document.title = `${p.brand} ${p.name} — Amazon.in Redesign Concept`;
    const emi = p.price >= 5000 ? `<p class="emi"><b>No-cost EMI</b> from ${inr(Math.round(p.price / 6))}/month on select cards</p>` : '';
    const low = p.stock <= 10;
    const bars = dist(p.rating).map((v, i) => [5 - i, dist(p.rating)[4 - i]]);
    const rel = x => x.id !== p.id, related = [...new Map([...(p.foot ? P.filter(x => rel(x) && x.foot && x.foot.type === p.foot.type && x.foot.aud.some(a => p.foot.aud.includes(a))) : p.cl ? P.filter(x => rel(x) && x.cl && x.cl.type === p.cl.type && x.cl.who[0] === p.cl.who[0]) : p.shop ? P.filter(x => rel(x) && x.shop && x.cat === p.cat && x.shop.type === p.shop.type) : []), ...P.filter(x => rel(x) && x.brand === p.brand), ...P.filter(x => rel(x) && x.cat === p.cat), ...P.filter(rel)].map(x => [x.id, x])).values()].slice(0, 4);

    mount.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><a href="${catHref(p.cat)}">${CATS[p.cat]}</a><span>›</span><a href="${catHref(p.cat, p.brand)}">${p.brand}</a><span>›</span><span aria-current="page">${p.brand} ${p.name}</span></nav>

    ${window.OFFERS ? OFFERS.productBar(p) : ''}
    <section class="pdp">
      <div class="gallery">
        <div class="gallery__thumbs">
          ${Array.from({ length: nPhotos(p) }, (_, i) => i).map(i => `<button class="thumb" type="button" data-i="${i}" aria-label="Show photo ${i + 1}" aria-current="${i === 0}">${img(p, i, 160, 'width="72" height="72"')}</button>`).join('')}
        </div>
        <div class="gallery__main" id="zoom">
          <span class="badge badge--${badgeCls(p)}">${p.badge}</span>
          ${wishBtn(p.id, 'wish--lg')}
          ${img(p, 0, 1200, 'id="mainImg" fetchpriority="high"')}
          <span class="zoom__hint">Hover to zoom</span>
        </div>
        ${localList(p) ? '<p class="photo-credit">Photos via Wikimedia Commons — credits in images/products/CREDITS.md</p>' : ''}
      </div>

      <div class="pinfo">
        <p class="pinfo__brand">${p.brand}</p>
        <h1>${p.title}</h1>
        <div class="rating rating--lg">${stars(p.rating)}<b>${p.rating}</b><a href="#reviews" data-tab="reviews">${p.reviews.toLocaleString('en-IN')} ratings</a></div>
        <p class="proof">${p.bought} bought in past month</p>
        <hr>
        <div class="pprice">
          ${hasOff(p) ? `<span class="deal-chip">−${off(p)}%</span>` : ''}
          <span class="price__now price__now--lg"><sup>₹</sup>${p.price.toLocaleString('en-IN')}</span>
          <p class="pprice__mrp">${hasOff(p) ? `M.R.P.: <s>${inr(p.mrp)}</s> · ` : ''}Inclusive of all taxes</p>
        </div>
        ${emi}
        <div class="mini-offers">
          ${window.OFFERS && OFFERS.buyLine(p) || '<div><b>Bank offer</b><span>5% instant discount on select cards</span></div>'}
          <div><b>Free delivery</b><span>by ${eta(2)}</span></div>
          <div><b>Easy returns</b><span>10-day replacement</span></div>
        </div>
        <div class="options">
          <p>Colour: <b id="colorLabel">${p.colors[0]}</b></p>
          <div class="options__row" role="radiogroup" aria-label="Colour">${p.colors.map((c, i) => `<button type="button" class="opt" role="radio" aria-checked="${i === 0}" data-c="${esc(c)}">${c}</button>`).join('')}</div>
        </div>
        ${p.foot || p.cl ? sizeBlock(p) : ''}
        <h2 class="h3">About this item</h2>
        <ul class="bullets">${p.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
        <p class="seespecs"><a href="#specs" data-tab="specs">See full specifications ›</a></p>
      </div>

      <aside class="buy" id="buybox" aria-label="Buy box">
        <div class="price"><span class="price__now price__now--lg"><sup>₹</sup>${p.price.toLocaleString('en-IN')}</span></div>
        <p class="delivery"><b>FREE delivery</b> by <b>${eta(2)}</b></p>
        <form class="pin" id="pin"><label for="pinInput">Check delivery to your PIN code</label>
          <div class="pin__row"><input id="pinInput" inputmode="numeric" maxlength="6" placeholder="560001" autocomplete="postal-code"><button class="btn btn--outline btn--sm" type="submit">Check</button></div>
          <p class="pin__msg" id="pinMsg" aria-live="polite"></p></form>
        <p class="stock ${low ? 'stock--low' : ''}">${low ? `Only ${p.stock} left in stock — order soon` : 'In stock'}</p>
        <label class="qtyrow" for="qty">Quantity <select id="qty">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option>${n}</option>`).join('')}</select></label>
        <button class="btn btn--primary btn--block" type="button" id="addBtn">Add to cart</button>
        <button class="btn btn--orange btn--block" type="button" id="buyBtn">Buy now</button>
        <ul class="secure"><li>🔒 Secure transaction</li><li>🚚 Ships from Amazon</li><li>↩️ 10-day returns</li></ul>
      </aside>
    </section>

    <section class="pblock ptabs reveal" id="details" aria-label="Product details">
      <div class="ptabs__bar" role="tablist" aria-label="Product information">
        <span class="ptabs__ind" aria-hidden="true"></span>
        ${[['description', 'Description'], ['specs', 'Specifications'], ...(window.OFFERS ? [['offers', 'Offers']] : []), ['reviews', 'Reviews']].map(([k, t], i) => `<button type="button" role="tab" class="ptabs__tab" id="tab-${k}" data-t="${k}" aria-controls="panel-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t}${k === 'reviews' ? `<small>${compact(p.reviews)}</small>` : k === 'offers' ? `<small>${OFFERS.forProduct(p).length}</small>` : ''}</button>`).join('')}
      </div>

      <div class="ptabs__panel is-active" role="tabpanel" id="panel-description" aria-labelledby="tab-description">
        <div class="desc">
          <div class="desc__text">
            <h2>About ${esc(p.brand)} ${esc(p.name)}</h2>
            ${(p.desc || []).map(t => `<p>${t}</p>`).join('')}
            ${p.who ? `<p class="desc__who"><b>Who it’s for</b>${p.who}</p>` : ''}
          </div>
          <div class="desc__feat">
            <h3>Key features</h3>
            <ul class="feat">${p.highlights.map(h => `<li><span aria-hidden="true">✓</span>${h}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      <div class="ptabs__panel" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs" hidden>
        <h2>Technical specifications</h2>
        <div class="sgroups">${Object.entries(p.specGroups || { Details: p.specs }).map(([g, rows]) => `
          <div class="sgroup"><h3>${g}</h3>
            <table class="specs"><tbody>${Object.entries(rows).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
          </div>`).join('')}</div>
        <p class="sample-note">Specifications are the published headline specs. Prices, ratings and counts in this concept are sample content.</p>
      </div>

      ${window.OFFERS ? `<div class="ptabs__panel" role="tabpanel" id="panel-offers" aria-labelledby="tab-offers" hidden>${OFFERS.panelHTML(p)}</div>` : ''}

      <div class="ptabs__panel" role="tabpanel" id="panel-reviews" aria-labelledby="tab-reviews" hidden>
        <h2>Customer reviews</h2>
        <div class="rsum">
          <div class="rsum__big"><b>${p.rating}</b>${stars(p.rating)}<span>${p.reviews.toLocaleString('en-IN')} global ratings</span></div>
          <div class="bars">${bars.map(([st, v]) => `<div class="bar"><span>${st} star</span><div class="bar__track"><div class="bar__fill" style="--w:${v}%"></div></div><span>${v}%</span></div>`).join('')}</div>
        </div>
        <p class="sample-note">Rating summary is sample data for this design concept.</p>

        <div class="rv">
          <form class="rform" id="rForm" novalidate>
            <h3>Review this product</h3>
            <p class="rform__sub">Share what you think. Reviews you write are saved in this browser only.</p>
            <div class="field">
              <label id="rStarsL">Your rating</label>
              <div class="rstars" id="rStars" role="radiogroup" aria-labelledby="rStarsL">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}" data-v="${n}">★</button>`).join('')}<span id="rStarsT" class="rstars__t" aria-live="polite"></span></div>
              <p class="field__err" id="rStars-err" role="alert"></p>
            </div>
            <div class="field"><label for="rTitle">Headline</label><input id="rTitle" maxlength="80" placeholder="What’s most important to know?" autocomplete="off"><p class="field__err" id="rTitle-err" role="alert"></p></div>
            <div class="field"><label for="rText">Your review</label><textarea id="rText" rows="4" maxlength="1000" placeholder="What did you like or dislike? How did you use it?"></textarea><p class="field__err" id="rText-err" role="alert"></p></div>
            <button class="btn btn--primary" type="submit">Submit review</button>
          </form>
          <div class="rlist" id="rList" aria-live="polite"></div>
        </div>
      </div>
    </section>

    <section class="pblock" aria-labelledby="relH">
      <h2 id="relH">You may also like</h2>
      <div class="grid grid--4">${related.map(cardHTML).join('')}</div>
    </section>

    <div class="buybar" aria-hidden="false">
      <div><span class="buybar__p">${inr(p.price)}</span>${hasOff(p) ? `<s>${inr(p.mrp)}</s>` : ''}</div>
      <button class="btn btn--primary" type="button" id="addBtn2">Add to cart</button>
    </div>`;

    // gallery: thumbs + zoom
    const main = $('#mainImg'), z = $('#zoom');
    $$('.thumb').forEach(b => b.addEventListener('click', () => {
      $$('.thumb').forEach(x => x.setAttribute('aria-current', String(x === b)));
      main.classList.add('is-swap');
      setTimeout(() => { setSrc(main, p, +b.dataset.i, 1200); main.classList.remove('is-swap'); }, 180);
    }));
    if (matchMedia('(hover:hover)').matches && !reduceMotion) {
      z.addEventListener('pointermove', e => { const r = z.getBoundingClientRect(); main.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; z.classList.add('is-zoom'); });
      z.addEventListener('pointerleave', () => z.classList.remove('is-zoom'));
    }
    // colour pills
    $$('.opt[data-c]').forEach(b => b.addEventListener('click', () => {
      $$('.opt[data-c]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
      $('#colorLabel').textContent = b.dataset.c;
    }));
    // delivery check
    $('#pin').addEventListener('submit', e => {
      e.preventDefault();
      const v = $('#pinInput').value.trim(), m = $('#pinMsg');
      if (!/^[1-9]\d{5}$/.test(v)) { m.className = 'pin__msg is-err'; m.textContent = 'Enter a valid 6-digit PIN code.'; return; }
      m.className = 'pin__msg is-ok'; m.innerHTML = `<b>FREE delivery</b> to ${v} by <b>${eta(2)}</b>.`;
    });
    // tabs: Description / Specifications / Reviews (arrow keys, #hash, sliding indicator)
    const tabsEl = $('#details'), tabBtns = $$('.ptabs__tab'), ind = $('.ptabs__ind');
    const moveInd = () => { const b = tabBtns.find(x => x.getAttribute('aria-selected') === 'true'); if (b && ind) { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; } };
    const showTab = (k, focus) => {
      tabBtns.forEach(b => { const on = b.dataset.t === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      $$('.ptabs__panel').forEach(pn => {
        const on = pn.id === 'panel-' + k;
        if (on) { pn.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => pn.classList.add('is-active'))); }
        else { pn.hidden = true; pn.classList.remove('is-active'); }
      });
      moveInd();
    };
    tabBtns.forEach((b, i) => {
      b.addEventListener('click', () => { showTab(b.dataset.t); history.replaceState(null, '', '#' + b.dataset.t); });
      b.addEventListener('keydown', e => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d === undefined && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault(); const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabBtns.length - 1 : (i + d + tabBtns.length) % tabBtns.length;
        showTab(tabBtns[n].dataset.t, true);
      });
    });
    $$('[data-tab]').forEach(a => a.addEventListener('click', e => {      // "See full specifications", "N ratings"
      e.preventDefault(); showTab(a.dataset.tab); history.replaceState(null, '', '#' + a.dataset.tab);
      tabsEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }));
    const fromHash = () => { const h = location.hash.slice(1); const k = h === 'ratings' ? 'reviews' : h; if (['description', 'specs', 'offers', 'reviews'].includes(k)) { showTab(k); setTimeout(() => tabsEl.scrollIntoView({ block: 'start' }), 60); } };
    moveInd(); addEventListener('resize', moveInd); (document.fonts ? document.fonts.ready : Promise.resolve()).then(moveInd); fromHash();

    // reviews: write + list (saved in this browser only)
    const RKEY = 'reviews', allRev = () => store.get(RKEY, {}), mine = () => allRev()[p.id] || [];
    let rating = 0; const LBL = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
    const rStars = $$('#rStars button'), setRating = v => {
      rating = v; rStars.forEach(b => { const n = +b.dataset.v; b.classList.toggle('is-on', n <= v); b.setAttribute('aria-checked', String(n === v)); });
      $('#rStarsT').textContent = v ? LBL[v] : ''; if (v) $('#rStars-err').textContent = '';
    };
    rStars.forEach(b => {
      b.addEventListener('click', () => setRating(+b.dataset.v));
      b.addEventListener('mouseenter', () => rStars.forEach(x => x.classList.toggle('is-hot', +x.dataset.v <= +b.dataset.v)));
      b.addEventListener('mouseleave', () => rStars.forEach(x => x.classList.remove('is-hot')));
    });
    const drawReviews = () => {
      const L = mine(), box = $('#rList');
      box.innerHTML = L.length
        ? `<h3>Your reviews <span>(${L.length})</span></h3>` + L.map((r, i) => `<article class="rev"><div class="rev__top">${stars(r.stars)}<b>${esc(r.title)}</b></div><p class="rev__meta">Reviewed in India on ${esc(r.date)} · saved on this device</p><p class="rev__text">${esc(r.text).replace(/\n/g, '<br>')}</p><button type="button" class="linkbtn" data-del="${i}">Delete</button></article>`).join('')
        : `<div class="rempty"><span aria-hidden="true">✍️</span><h3>No written reviews yet</h3><p>Be the first to review this ${esc(p.name)}. Your review appears here straight away.</p></div>`;
    };
    $('#rList').addEventListener('click', e => {
      const d = e.target.closest('[data-del]'); if (!d) return;
      const all = allRev(); all[p.id] = mine().filter((_, i) => i !== +d.dataset.del); store.set(RKEY, all); drawReviews(); toast('Review deleted');
    });
    $('#rForm').addEventListener('submit', e => {
      e.preventDefault();
      const t = $('#rTitle').value.trim(), x = $('#rText').value.trim(); let bad = false;
      const err = (id, m) => { $('#' + id + '-err').textContent = m; bad = bad || !!m; };
      err('rStars', rating ? '' : 'Please choose a star rating.');
      err('rTitle', t.length >= 3 ? '' : 'Add a short headline (3+ characters).');
      err('rText', x.length >= 10 ? '' : 'Write at least 10 characters.');
      $('#rTitle').setAttribute('aria-invalid', String(t.length < 3)); $('#rText').setAttribute('aria-invalid', String(x.length < 10));
      if (bad) return;
      const all = allRev(); (all[p.id] = all[p.id] || []).unshift({ stars: rating, title: t, text: x, date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) });
      store.set(RKEY, all); e.target.reset(); setRating(0); drawReviews(); toast('Thanks — your review was added');
    });
    drawReviews();

    // footwear: size picker (a size is needed before anything goes in the cart)
    const needSize = () => {
      if (!(p.foot || p.cl) || sizes[p.id]) return false;
      const box = $('#size'); box.classList.remove('is-shake'); void box.offsetWidth; box.classList.add('is-shake');
      $('#sizeLabel').textContent = 'Please select a size'; box.classList.add('is-need');
      box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      toast('Please select a size first');
      return true;
    };
    if (p.foot || p.cl) {
      const SZ = p.foot || p.cl;
      const setSize = z => {
        if (z) sizes[p.id] = z; else delete sizes[p.id];
        store.set('sizes', sizes);
        $$('.opt--size').forEach(x => x.setAttribute('aria-checked', String(x.dataset.s === z)));
        $('#sizeLabel').textContent = z ? (p.cl ? z : 'UK ' + z) : 'Select a size'; $('#size').classList.remove('is-need');
        if (p.cl) { $('#sizeHint').textContent = z ? window.CLOTHING.hint(z, p) : ''; return; }
        const fit = z && window.FOOTWEAR && window.FOOTWEAR.KID_FIT[z]; $('#sizeHint').textContent = fit ? `UK ${z} fits about ${fit}. Kids’ feet grow fast — leave about 1 cm at the toe.` : (z ? `UK ${z} — true to size. If you are between sizes, go up one.` : '');
      };
      if (!SZ.sizes.includes(sizes[p.id]) || SZ.soldOut.includes(sizes[p.id])) delete sizes[p.id];
      setSize(sizes[p.id] || '');
      $('#size').addEventListener('click', e => { const b = e.target.closest('.opt--size'); if (b && !b.disabled) setSize(sizes[p.id] === b.dataset.s ? '' : b.dataset.s); });
      if (location.hash === '#size') setTimeout(() => { $('#size').scrollIntoView({ block: 'center' }); needSize(); }, 350);
    }

    // buy
    const add = () => { if (needSize()) return; addToCart(p.id, +$('#qty').value, main); };
    $('#addBtn').addEventListener('click', add);
    $('#addBtn2').addEventListener('click', add);
    $('#buyBtn').addEventListener('click', () => { if (needSize()) return; addToCart(p.id, +$('#qty').value); openDrawer(); });
    main.style.viewTransitionName = 'pimg';
  }

  /* ==========================================================
     7b. CATEGORY PAGE  (brands → 2 models each: flagship + best seller)
     ========================================================== */
  function renderCategory() {
    const mount = $('#catPage'), qs = new URLSearchParams(location.search);
    let cat = qs.get('cat'); if (!CATS[cat]) cat = 'mobiles';
    if (STORE_PAGE[cat]) { location.replace(STORE_PAGE[cat] + (qs.get('brand') ? '?brand=' + encodeURIComponent(qs.get('brand')) : '')); return; }
    document.title = `${CATS[cat]} — Amazon.in Redesign Concept`;
    $$('#catbar a[data-nav]').forEach(a => a.classList.toggle('is-active', a.dataset.nav === cat));
    /* optional filters the shopping assistant (or a shared link) can pass: ?min=&max=&sub= */
    const pmin = +qs.get('min') || 0, pmax = +qs.get('max') || Infinity, sub = qs.get('sub') || '';
    const subLbl = sub && Object.values(window.NEEDS || {}).flatMap(n => n.subs).find(x => x.k === sub);
    const items = P.filter(p => p.cat === cat && p.price >= pmin && p.price < pmax && (!sub || p.sub === sub)), order = window.BRAND_ORDER || [];
    const keep = drop => { const q = new URLSearchParams(); q.set('cat', cat); if (qs.get('brand') && drop !== 'brand') q.set('brand', qs.get('brand')); if (sub && drop !== 'sub') q.set('sub', sub); if (drop !== 'price') { if (pmin) q.set('min', pmin); if (isFinite(pmax)) q.set('max', pmax); } return 'category.html?' + q; };
    const priceTxt = pmax !== Infinity && pmin ? `${inr(pmin)} – ${inr(pmax)}` : pmax !== Infinity ? `Under ${inr(pmax)}` : pmin ? `${inr(pmin)} & above` : '';
    const chips = [subLbl && ['sub', subLbl.t], priceTxt && ['price', priceTxt]].filter(Boolean);
    const brands = [...new Set(items.map(p => p.brand))].sort((a, b) => ((order.indexOf(a) + 1) || 99) - ((order.indexOf(b) + 1) || 99));
    let active = brands.find(b => b.toLowerCase() === (qs.get('brand') || '').toLowerCase()) || 'all';
    const lead = chips.length ? `${items.length} ${items.length === 1 ? 'match' : 'matches'} from ${brands.length} ${brands.length === 1 ? 'brand' : 'brands'}.`
      : cat === 'mobiles'
      ? `${items.length} phones from ${brands.length} brands — the flagship and the best seller from each.`
      : `${items.length} top picks from ${brands.length} brands.`;

    mount.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><span aria-current="page">${CATS[cat]}</span></nav>
    <header class="cathead">
      <h1>${CATS[cat]}</h1>
      <p>${lead}</p>
    </header>
    ${chips.length ? `<div class="afilt" aria-label="Applied filters">${chips.map(([k, t]) => `<a class="afilt__c" href="${keep(k)}" aria-label="Remove filter ${esc(t)}">${esc(t)}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></a>`).join('')}<a class="afilt__clear" href="category.html?cat=${cat}">Clear all</a></div>` : ''}
    ${items.length ? '' : `<div class="fwempty"><h3>Nothing matches these filters</h3><p>Try a wider budget or remove a filter.</p><a class="btn btn--primary" href="category.html?cat=${cat}">Show everything in ${CATS[cat]}</a></div>`}
    <div class="tabs brandtabs" id="brandTabs" role="tablist" aria-label="Filter by brand"${items.length ? '' : ' hidden'}>
      <span class="tabs__ind" aria-hidden="true"></span>
      ${['all', ...brands].map(b => `<button type="button" role="tab" class="tab" data-brand="${esc(b)}" aria-selected="false">${b === 'all' ? 'All brands' : esc(b)}</button>`).join('')}
    </div>
    <div class="grid" id="brandGrid">${items.map((p, i) => cardHTML(p, i)).join('')}</div>
    <p class="sample-note">Prices, ratings and specs are indicative sample content for this design concept — check the brand’s site before buying.</p>`;

    const cards = $$('#brandGrid .card');
    function setBrand(b, scroll) {
      active = b;
      $$('.tab').forEach(t => { const on = t.dataset.brand === b; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      moveInd();
      const tab = $(`.tab[data-brand="${CSS.escape(b)}"]`); if (tab) centerTab(tab);
      let n = 0; const replay = [];
      cards.forEach(c => {
        const show = b === 'all' || c.dataset.brand === b;
        c.hidden = !show;
        if (show) { c.style.setProperty('--d', (n++ * 55) + 'ms'); c.classList.add('in'); c.classList.remove('pop'); replay.push(c); }
      });
      flushPop(replay);
      try { history.replaceState(null, '', b === 'all' ? keep('brand') : keep('brand') + '&brand=' + encodeURIComponent(b)); } catch (e) { /* file:// */ }
      if (scroll) $('#brandTabs').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
    const tabs = $('#brandTabs');
    tabs.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setBrand(t.dataset.brand); });
    tabs.addEventListener('keydown', e => {
      const all = $$('.tab'), i = all.indexOf(document.activeElement);
      if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
      const nx = all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length]; nx.focus(); setBrand(nx.dataset.brand);
    });
    setBrand(active, false);
    addEventListener('resize', moveInd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
    if (active !== 'all') setTimeout(() => $('#brandTabs').scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
  }

  /* ==========================================================
     7c. SIGN IN + ACCOUNT  (front-end concept only — no real accounts)
     Nothing here talks to a server. The password is checked for
     shape and then thrown away; only a display name is kept.
     ========================================================== */
  const getUser = () => store.get('user', null);
  const safeNext = n => /^[a-z0-9_-]+\.html([?#][^\s]*)?$/i.test(n || '') ? n : 'account.html';
  const nameFrom = id => {
    if (!id.includes('@')) return 'Shopper';
    const w = id.split('@')[0].replace(/[0-9]+/g, ' ').split(/[._\-\s]+/).filter(Boolean).slice(0, 2);
    return w.length ? w.map(x => x[0].toUpperCase() + x.slice(1).toLowerCase()).join(' ') : 'Shopper';
  };
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const isMobile = v => /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''));
  const initials = n => (n.trim().split(/\s+/).map(x => x[0]).join('').slice(0, 2) || 'U').toUpperCase();
  function refreshHeader() {
    const u = getUser(), a = $('#acctLink'); if (!a) return;
    a.href = u ? 'account.html' : 'login.html';
    a.innerHTML = `Hello, ${u ? esc(u.name.split(' ')[0]) : 'sign in'}<strong>Account</strong>`;
  }
  const field = (id, label, attrs = '', extra = '') =>
    `<div class="field"><label for="${id}">${label}</label><div class="field__row"><input id="${id}" ${attrs} aria-describedby="${id}-err">${extra}</div><p class="field__err" id="${id}-err" role="alert"></p></div>`;
  const pwToggle = id => `<button type="button" class="pw-toggle" data-pw="${id}" aria-label="Show password">Show</button>`;
  function setErr(id, msg) {
    const i = $('#' + id), e = $('#' + id + '-err'); if (!i || !e) return !msg;
    e.textContent = msg || ''; if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    return !msg;
  }

  function renderLogin() {
    const mount = $('#authPage'), qs = new URLSearchParams(location.search), next = safeNext(qs.get('next'));
    if (getUser()) { location.replace(next); return; }
    let mode = qs.get('mode') === 'create' ? 'create' : 'signin', ident = '';
    document.title = 'Sign in — Amazon.in Redesign Concept';
    mount.innerHTML = `
    <div class="auth">
     <div class="auth__stage" id="authStage">
      <div class="auth__side auth__art">
        <i class="orb orb--a" aria-hidden="true"></i><i class="orb orb--b" aria-hidden="true"></i><i class="orb orb--c" aria-hidden="true"></i>
        <div class="auth__copy">
          <p class="eyebrow">Design concept</p>
          <h1 id="authH1">Welcome back to a calmer way to shop.</h1>
          <p class="auth__sub" id="authSub">Your orders, returns and wish list are right where you left them.</p>
          <ul class="auth__perks">
            <li>${ICON.check}<span>Track orders and returns in one place</span></li>
            <li>${ICON.check}<span>Save products to your wish list</span></li>
            <li>${ICON.check}<span>Check out faster with saved addresses</span></li>
          </ul>
        </div>
      </div>
      <section class="auth__card" aria-labelledby="auth-h">
        <p class="auth__demo"><strong>Design concept.</strong> This is not Amazon and has no real accounts. Any details work, nothing is sent anywhere and passwords are never saved — please don’t enter your real Amazon password.</p>
        <h2 id="auth-h" class="sr-only">Sign in or create an account</h2>
        <div class="tabs auth__tabs" role="tablist" aria-label="Account">
          <span class="tabs__ind" aria-hidden="true"></span>
          <button type="button" role="tab" class="tab" data-mode="signin" aria-selected="false">Sign in</button>
          <button type="button" role="tab" class="tab" data-mode="create" aria-selected="false">Create account</button>
        </div>

        <form id="siForm" novalidate>
          <div id="siStep1">
            ${field('siId', 'Email or mobile number', 'type="text" autocomplete="username" placeholder="you@example.com or 98765 43210"')}
            <button class="btn btn--primary btn--block" type="submit">Continue</button>
          </div>
          <div id="siStep2" hidden>
            <p class="auth__who"><span id="siWho"></span><button type="button" class="link-btn" id="siChange">Change</button></p>
            ${field('siPw', 'Password', 'type="password" autocomplete="current-password"', pwToggle('siPw'))}
            <button class="btn btn--primary btn--block" type="submit" id="siGo">Sign in</button>
            <button type="button" class="link-btn" id="siForgot">Forgot your password?</button>
          </div>
        </form>

        <form id="crForm" novalidate hidden>
          ${field('crName', 'Your name', 'type="text" autocomplete="name"')}
          ${field('crId', 'Mobile number or email', 'type="text" autocomplete="username"')}
          ${field('crPw', 'Password', 'type="password" autocomplete="new-password" placeholder="At least 8 characters"', pwToggle('crPw'))}
          <div class="meter" id="crMeter" data-s="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <p class="meter__txt" id="crMeterTxt">Use 8+ characters with a mix of letters, numbers and symbols.</p>
          <button class="btn btn--primary btn--block" type="submit" id="crGo">Create your account</button>
        </form>
        <p class="auth__fine">By continuing you agree to the Conditions of Use and Privacy Notice (placeholders in this concept).</p>
      </section>
     </div>
    </div>`;

    const si = $('#siForm'), cr = $('#crForm');
    const stage = $('#authStage');
    const COPY = { signin: ['Welcome back to a calmer way to shop.', 'Your orders, returns and wish list are right where you left them.'], create: ['Hello, friend. Let’s set up your account.', 'It takes a minute — and your first order gets a welcome offer.'] };
    function setMode(m, focus = true, animate = false) {
      if (animate && m === mode) return;
      const apply = () => {
        mode = m;
        $$('.auth__tabs .tab').forEach(t => { const on = t.dataset.mode === m; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
        si.hidden = m !== 'signin'; cr.hidden = m !== 'create';
        stage.classList.toggle('is-create', m === 'create');
        $('#authH1').textContent = COPY[m][0]; $('#authSub').textContent = COPY[m][1];
        moveInd();
        try { history.replaceState(null, '', m === 'create' ? `login.html?mode=create${qs.get('next') ? '&next=' + encodeURIComponent(qs.get('next')) : ''}` : `login.html${qs.get('next') ? '?next=' + encodeURIComponent(qs.get('next')) : ''}`); } catch (e) { /* file:// */ }
        if (focus) setTimeout(() => ($(m === 'create' ? '#crName' : ($('#siStep2').hidden ? '#siId' : '#siPw')) || {}).focus?.(), animate ? 40 : 30);
      };
      if (animate && window.Liquid && !reduceMotion) { if (setMode.busy) return; setMode.busy = true; Liquid.run(stage, { dir: m === 'create' ? 1 : -1, dur: 1000, color: '#131921', accent: '#ff9900', mid: apply, done: () => { setMode.busy = false; } }); }
      else apply();
    }
    $('.auth__tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setMode(t.dataset.mode, true, true); });
    setMode(mode, false);
    addEventListener('resize', moveInd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

    mount.addEventListener('click', e => {                              // show / hide password
      const b = e.target.closest('.pw-toggle'); if (!b) return;
      const i = $('#' + b.dataset.pw), show = i.type === 'password';
      i.type = show ? 'text' : 'password'; b.textContent = show ? 'Hide' : 'Show'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
    $('#siChange').addEventListener('click', () => { $('#siStep2').hidden = true; $('#siStep1').hidden = false; $('#siPw').value = ''; $('#siId').focus(); });
    $('#siForgot').addEventListener('click', () => toast('Demo only — no reset email is sent.'));

    function enter(name, id, btn) {
      store.set('user', { name, id, since: Date.now() });                // the password is never stored
      try { sessionStorage.setItem('agent:greet', '1'); } catch (e) { /* private mode */ }   // the shopping assistant opens on the next page
      btn.disabled = true; btn.innerHTML = `${ICON.check} Signed in`;
      setTimeout(() => { location.href = next; }, reduceMotion ? 50 : 650);
    }
    si.addEventListener('submit', e => {
      e.preventDefault();
      if (!$('#siStep1').hidden) {
        const v = $('#siId').value.trim();
        if (!setErr('siId', isEmail(v) || isMobile(v) ? '' : 'Enter a valid email address or 10-digit mobile number.')) return;
        ident = v; $('#siWho').textContent = v; $('#siStep1').hidden = true; $('#siStep2').hidden = false; $('#siPw').focus();
        return;
      }
      if (!setErr('siPw', $('#siPw').value.length >= 6 ? '' : 'Password must be at least 6 characters.')) return;
      enter(nameFrom(ident), ident, $('#siGo'));
    });
    const score = v => (v.length >= 8) + (/[a-z]/.test(v) && /[A-Z]/.test(v)) + /\d/.test(v) + /[^A-Za-z0-9]/.test(v);
    $('#crPw').addEventListener('input', e => {
      const s = score(e.target.value); $('#crMeter').dataset.s = e.target.value ? s : 0;
      $('#crMeterTxt').textContent = !e.target.value ? 'Use 8+ characters with a mix of letters, numbers and symbols.' : ['Too weak', 'Weak', 'Okay', 'Good', 'Strong'][s];
    });
    cr.addEventListener('submit', e => {
      e.preventDefault();
      const n = $('#crName').value.trim(), id = $('#crId').value.trim(), pw = $('#crPw').value;
      const ok = [setErr('crName', n.length >= 2 ? '' : 'Enter your name.'),
        setErr('crId', isEmail(id) || isMobile(id) ? '' : 'Enter a valid email address or 10-digit mobile number.'),
        setErr('crPw', pw.length >= 8 ? '' : 'Use at least 8 characters.')];
      if (ok.every(Boolean)) enter(n, id, $('#crGo'));
    });
  }

  /* ---------- Account (profile) ---------- */
  function renderAccount() {
    const mount = $('#acctPage'); let u = getUser();
    if (!u) { location.replace('login.html?next=' + encodeURIComponent('account.html' + location.hash)); return; }
    document.title = 'Your account — Amazon.in Redesign Concept';
    const SECS = [['overview', 'Overview'], ['orders', 'Your orders'], ['wishlist', 'Wish list'], ['addresses', 'Addresses'], ['security', 'Login & security'], ['payments', 'Payment options']];
    const PAY = [['upi', 'UPI', 'Pay with any UPI app'], ['card', 'Credit & debit cards', 'Visa, Mastercard, RuPay'], ['nb', 'Net banking', 'All major banks'], ['emi', 'EMI', 'No-cost EMI on select cards'], ['cod', 'Cash on delivery', 'Pay when it arrives']];
    const ago = d => new Date(Date.now() - d * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    mount.innerHTML = `
    <div class="acct">
      <aside class="acct__side">
        <div class="acct__me"><span class="avatar" aria-hidden="true">${esc(initials(u.name))}</span><div><strong id="meName">${esc(u.name)}</strong><small>${esc(u.id || '')}</small></div></div>
        <nav class="acct__nav" aria-label="Account sections">${SECS.map(([k, l]) => `<a href="#${k}" data-sec="${k}">${l}</a>`).join('')}</nav>
        <button class="btn btn--outline btn--block" id="signOut" type="button">Sign out</button>
      </aside>
      <section class="acct__main" id="acctMain" tabindex="-1"></section>
    </div>`;
    let main = $('#acctMain');
    const head = (t, sub) => `<header class="acct__head"><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</header>`;
    const sampleOrders = () => {
      const ids = ['sony-wh-1000xm5', 'apple-airpods-pro-2', 'anker-65w-gan-charger'].filter(id => byId[id]);
      const pool = ids.length === 3 ? ids : P.slice(0, 3).map(p => p.id);
      return pool.map((id, i) => ({ p: byId[id], date: ago([1, 8, 21][i]), step: i === 0 ? 2 : 3, no: `SAMPLE-000${i + 1}` }));
    };

    const panels = {
      overview() {
        const cards = [['orders', '📦', 'Your orders', 'Track, return or buy things again'], ['wishlist', '❤️', 'Wish list', 'Everything you’ve saved'],
          ['addresses', '📍', 'Addresses', 'Edit where your orders go'], ['security', '🔒', 'Login & security', 'Name, password and sign-in'],
          ['payments', '💳', 'Payment options', 'UPI, cards, EMI and more'], ['help', '🎧', 'Customer service', 'Talk to a person about orders and returns']];
        const picks = P.filter(p => !wish.has(p.id) && p.home !== false).slice(0, 4);
        return `<header class="acct__hello"><span class="avatar avatar--lg" aria-hidden="true">${esc(initials(u.name))}</span><div><h1>Hello, ${esc(u.name.split(' ')[0])}</h1><p>Member since ${new Date(u.since || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })} · manage your orders, addresses and sign-in details.</p></div></header>
          <div class="acards">${cards.map(([k, ic, t, d]) => `<a class="acard" href="${k === 'help' ? 'help.html' : '#' + k}"><span class="acard__ic" aria-hidden="true">${ic}</span><div><h3>${t}</h3><p>${d}</p></div></a>`).join('')}</div>
          <h2 class="acct__h">Picked for you</h2><div class="grid">${picks.map(cardHTML).join('')}</div>`;
      },
      orders() {
        return head('Your orders', 'Track, cancel or return — and talk to a person whenever you need to.') + (window.OrdersUI ? window.OrdersUI.listHTML(A) : '<p>Orders could not be loaded.</p>');
      },
      wishlist() {
        const items = P.filter(p => wish.has(p.id));
        return head('Your wish list', items.length ? `${items.length} saved ${items.length === 1 ? 'item' : 'items'}` : '') +
          (items.length ? `<div class="grid">${items.map(cardHTML).join('')}</div>` :
            `<div class="empty"><p>Nothing saved yet. Tap the heart on any product to keep it here.</p><a class="btn btn--primary" href="index.html#deals">Browse today’s deals</a></div>`);
      },
      addresses() {
        const list = store.get('addr', []);
        return head('Your addresses', 'Saved only in this browser — nothing is sent anywhere.') + `
          <div class="addrs">
            ${list.map(a => `<article class="addr${a.def ? ' is-default' : ''}"><div class="addr__top"><b>${esc(a.name)}</b>${a.def ? '<span class="tag">Default</span>' : ''}<span class="tag tag--soft">${esc(a.type)}</span></div>
              <p>${esc(a.line)}<br>${esc(a.city)} ${esc(a.pin)}<br>Phone: ${esc(a.phone)}</p>
              <div class="addr__acts">${a.def ? '' : `<button class="link-btn" type="button" data-def="${a.id}">Set as default</button>`}<button class="link-btn link-btn--danger" type="button" data-del="${a.id}">Remove</button></div></article>`).join('')}
            <button class="addr addr--add" type="button" id="addAddr" aria-expanded="false"><span>＋</span>Add address</button>
          </div>
          <form class="aform" id="addrForm" novalidate hidden>
            <h2>New address</h2>
            <div class="aform__grid">
              ${field('adName', 'Full name', `type="text" autocomplete="name" value="${esc(u.name)}"`)}
              ${field('adPhone', 'Mobile number', 'type="tel" autocomplete="tel" inputmode="numeric" placeholder="10-digit number"')}
              ${field('adPin', 'Pincode', 'type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6 digits"')}
              ${field('adCity', 'Town / city', 'type="text" autocomplete="address-level2"')}
            </div>
            ${field('adLine', 'Flat, house no., street, area', 'type="text" autocomplete="street-address"')}
            <fieldset class="seg"><legend class="sr-only">Address type</legend>
              <label><input type="radio" name="adType" value="Home" checked><span>Home</span></label><label><input type="radio" name="adType" value="Work"><span>Work</span></label>
            </fieldset>
            <div class="aform__acts"><button class="btn btn--primary" type="submit">Save address</button><button class="btn btn--outline" type="button" id="cancelAddr">Cancel</button></div>
          </form>`;
      },
      security() {
        return head('Login & security') + `
          <div class="sec">
            <div class="sec__row"><div><small>Name</small><b id="secName">${esc(u.name)}</b></div><button class="btn btn--outline btn--sm" type="button" id="editName">Edit</button></div>
            <form class="sec__edit" id="nameForm" novalidate hidden>${field('snName', 'Your name', `type="text" autocomplete="name" value="${esc(u.name)}"`)}<div class="aform__acts"><button class="btn btn--primary btn--sm" type="submit">Save</button><button class="btn btn--outline btn--sm" type="button" id="cancelName">Cancel</button></div></form>
            <div class="sec__row"><div><small>Email or mobile</small><b>${esc(u.id || '—')}</b></div><span class="muted">Fixed in this concept</span></div>
            <div class="sec__row"><div><small>Password</small><b>••••••••</b></div><button class="btn btn--outline btn--sm" type="button" data-demo="Demo only — passwords aren’t stored in this concept.">Edit</button></div>
            <div class="sec__row sec__row--danger"><div><small>Demo data</small><b>Remove everything saved in this browser</b></div><button class="btn btn--outline btn--sm" type="button" id="wipe">Delete &amp; sign out</button></div>
          </div>`;
      },
      payments() {
        const pay = store.get('pay', { upi: true, card: true, nb: true, emi: true, cod: true });
        return head('Payment options', 'Choose what you’d like to see at checkout. No card numbers or bank details are collected in this concept.') + `
          <ul class="paylist">${PAY.map(([k, t, d]) => `<li><div><b>${t}</b><small>${d}</small></div><button class="tswitch tswitch--sm" type="button" role="switch" data-pay="${k}" aria-checked="${!!pay[k]}" aria-label="${t}"><span class="tswitch__thumb"></span></button></li>`).join('')}</ul>`;
      }
    };

    const bind = {
      addresses() {
        const form = $('#addrForm', main), open = v => { form.hidden = !v; $('#addAddr', main).setAttribute('aria-expanded', String(v)); if (v) $('#adName').focus(); };
        $('#addAddr', main).addEventListener('click', () => open(form.hidden));
        $('#cancelAddr', main).addEventListener('click', () => open(false));
        form.addEventListener('submit', e => {
          e.preventDefault();
          const v = id => $('#' + id).value.trim();
          const ok = [setErr('adName', v('adName').length >= 2 ? '' : 'Enter the full name.'),
            setErr('adPhone', /^[6-9]\d{9}$/.test(v('adPhone').replace(/\s/g, '')) ? '' : 'Enter a valid 10-digit mobile number.'),
            setErr('adPin', /^[1-9]\d{5}$/.test(v('adPin')) ? '' : 'Enter a valid 6-digit pincode.'),
            setErr('adCity', v('adCity') ? '' : 'Enter the town or city.'),
            setErr('adLine', v('adLine').length >= 5 ? '' : 'Enter the street address.')];
          if (!ok.every(Boolean)) return;
          const list = store.get('addr', []);
          list.push({ id: 'a' + Date.now(), name: v('adName'), phone: v('adPhone'), pin: v('adPin'), city: v('adCity'), line: v('adLine'), type: $('input[name="adType"]:checked', form).value, def: !list.length });
          store.set('addr', list); toast('Address saved'); show();
        });
        main.addEventListener('click', e => {
          const d = e.target.closest('[data-del]'), f = e.target.closest('[data-def]'); if (!d && !f) return;
          let list = store.get('addr', []);
          if (d) { list = list.filter(a => a.id !== d.dataset.del); if (list.length && !list.some(a => a.def)) list[0].def = true; }
          if (f) list.forEach(a => { a.def = a.id === f.dataset.def; });
          store.set('addr', list); show();
        });
      },
      security() {
        const form = $('#nameForm', main);
        $('#editName', main).addEventListener('click', () => { form.hidden = !form.hidden; if (!form.hidden) $('#snName').focus(); });
        $('#cancelName', main).addEventListener('click', () => { form.hidden = true; });
        form.addEventListener('submit', e => {
          e.preventDefault(); const n = $('#snName').value.trim();
          if (!setErr('snName', n.length >= 2 ? '' : 'Enter your name.')) return;
          u = { ...u, name: n }; store.set('user', u);
          $('#secName').textContent = n; $('#meName').textContent = n; $('.avatar', mount).textContent = initials(n);
          refreshHeader(); form.hidden = true; toast('Name updated');
        });
        $('#wipe', main).addEventListener('click', () => { ['user', 'addr', 'pay'].forEach(k => store.set(k, null)); location.href = 'index.html'; });
      },
      payments() {
        main.addEventListener('click', e => {
          const b = e.target.closest('[data-pay]'); if (!b) return;
          const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(on));
          const pay = store.get('pay', { upi: true, card: true, nb: true, emi: true, cod: true }); pay[b.dataset.pay] = on; store.set('pay', pay);
        });
      }
    };

    function show() {
      const sec = SECS.some(s => s[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
      $$('.acct__nav a').forEach(a => { const on = a.dataset.sec === sec; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
      const fresh = main.cloneNode(false); main.replaceWith(fresh); // drops listeners bound to the previous panel
      fresh.id = 'acctMain';
      fresh.innerHTML = `<div class="acct__panel">${panels[sec]()}</div>`;
      $$('.reveal', fresh).forEach(el => el.classList.add('in'));
      main = fresh; if (bind[sec]) bind[sec]();
    }
    mount.addEventListener('click', e => { const d = e.target.closest('[data-demo]'); if (d) toast(d.dataset.demo); });
    addEventListener('hashchange', () => { show(); main.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' }); });
    $('#signOut').addEventListener('click', () => { store.set('user', null); location.href = 'index.html'; });
    show();
  }

  /* ==========================================================
     8. GLOBAL BEHAVIOUR
     ========================================================== */
  function initReveal() {
    const els = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
    const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => io.observe(e));
  }
  function initPause() {                                    // stop looping animations while they are off-screen
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(en => en.forEach(x => x.target.classList.toggle('is-paused', !x.isIntersecting)), { rootMargin: '80px' });
    $$('.carousel, .needhero, .cart-empty__art, .flowempty__art').forEach(e => io.observe(e));
    document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('is-paused', document.hidden));
  }
  function startCountdown() {
    const els = $$('[data-countdown]'); if (!els.length) return;
    const tick = () => {
      const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0);
      const s = Math.max(0, Math.floor((end - n) / 1000)), f = v => String(v).padStart(2, '0');
      els.forEach(e => { e.textContent = `${f(Math.floor(s / 3600))}:${f(Math.floor(s % 3600 / 60))}:${f(s % 60)}`; });
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---- mobile: bottom bar + menu sheet ---- */
  function initMobileNav() {
    const sheet = $('#msheet'), panel = $('.msheet__panel', sheet); let last = null;
    const open = () => { last = document.activeElement; sheet.hidden = false; document.body.classList.add('is-locked'); requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add('is-open'); panel.focus({ preventScroll: true }); })); };
    const close = () => { sheet.classList.remove('is-open'); document.body.classList.remove('is-locked'); setTimeout(() => { sheet.hidden = true; }, reduceMotion ? 0 : 340); if (last && last.focus) last.focus({ preventScroll: true }); };
    $('#bnav [data-b="menu"]').addEventListener('click', open);
    sheet.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); else if (e.target.closest('[data-about]')) { close(); openAbout(); } });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) close(); });
    $('#bnav [data-b="search"]').addEventListener('click', () => { scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); setTimeout(() => $('#q').focus({ preventScroll: true }), reduceMotion ? 0 : 280); });
    $('#bnav [data-b="cart"]').addEventListener('click', () => $('#cartBtn').click());
    const cnt = $('#cartCount'), n = $('#bnavCount');
    const sync = () => { const v = parseInt(cnt.textContent, 10) || 0; n.textContent = v > 9 ? '9+' : v; n.hidden = !v; };
    new MutationObserver(sync).observe(cnt, { childList: true, characterData: true, subtree: true }); sync();
    const cur = { home: 'home', account: 'account', login: 'account', cart: 'cart' }[PAGE];
    if (cur) { const el = $(`#bnav [data-b="${cur}"]`); el.classList.add('is-active'); el.setAttribute('aria-current', 'page'); }
  }

  /* case study loads on first open, so it costs nothing at page load */
  let csLoad;
  function openAbout() {
    const dlg = $('#about'); dlg.showModal();
    const body = $('#caseBody');
    if (window.CaseStudy) return window.CaseStudy.mount(body);
    csLoad = csLoad || new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'casestudy.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
    csLoad.then(() => window.CaseStudy.mount(body)).catch(() => { csLoad = null; body.innerHTML = '<p class="cs__loading">Couldn’t load the case study. Please try again.</p>'; });
  }

  function initGlobal() {
    // theme switch
    applyTheme(root.dataset.theme || 'light');
    $('#themeToggle').addEventListener('click', e => {
      const r = e.currentTarget.getBoundingClientRect();
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', r.left + r.width / 2, r.top + r.height / 2);
    });
    // sticky header shadow
    const h = $('#header'); const onScroll = () => h.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // about dialog
    const dlg = $('#about');
    $('#aboutBtn').addEventListener('click', openAbout);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

    document.addEventListener('click', e => {
      // add to cart (any button with data-add)
      const add = e.target.closest('[data-add]');
      if (add) {
        const fid = add.dataset.add;
        if (byId[fid] && (byId[fid].foot || byId[fid].cl) && !sizes[fid]) {                   // footwear: a size is needed first
          toast('Pick a size to add this to your cart');
          setTimeout(() => { location.href = `product.html?id=${fid}#size`; }, 450);
          return;
        }
        const src = add.closest('.card, .dotd')?.querySelector('img');
        addToCart(add.dataset.add, 1, src);
        const t = add.textContent; add.textContent = 'Added ✓'; add.classList.add('is-added');
        setTimeout(() => { add.textContent = t; add.classList.remove('is-added'); }, 1400);
        return;
      }
      // wishlist heart
      const w = e.target.closest('[data-wish]');
      if (w) {
        const id = w.dataset.wish, on = !wish.has(id);
        on ? wish.add(id) : wish.delete(id);
        store.set('wish', [...wish]);
        $$(`[data-wish="${id}"]`).forEach(b => b.setAttribute('aria-pressed', String(on)));
        toast(on ? 'Saved to your wishlist' : 'Removed from wishlist');
        return;
      }
      const a = e.target.closest('a'); if (!a) return;
      // placeholder links in this concept
      if (a.getAttribute('href') === '#') { e.preventDefault(); toast('This page isn’t part of the concept yet.'); return; }
      // home link on the home page
      if (a.hasAttribute('data-top') && PAGE === 'home') { e.preventDefault(); applyFilter('all'); scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
      // category / filter links on the home page
      if (a.dataset.cat && PAGE === 'home') {
        e.preventDefault(); applyFilter(a.dataset.cat, true);
        try { history.replaceState(null, '', a.dataset.cat === 'all' ? 'index.html#deals' : `index.html?cat=${a.dataset.cat}#deals`); } catch (err) { /* file:// */ }
        return;
      }
      // shared-element page transition: the clicked photo morphs into the product page
      if (/product\.html/.test(a.getAttribute('href') || '')) {
        const m = $('#mainImg'); if (m) m.style.viewTransitionName = 'none';
        const im = a.closest('.card, .dotd, .slide')?.querySelector('img'); if (im) im.style.viewTransitionName = 'pimg';
      }
    });
  }

  /* ==========================================================
     INIT
     ========================================================== */
  // helpers shared with orders.js (cart, checkout, tracking, cancellation, help centre)
  const A = {
    centerTab, flushPop, P, img, cardHTML, toast, wish, reduceMotion, getUser,
    getCart: () => cart,
    ICON,
    sizeOf: sizeLbl,
    setCart: c => { cart = c; saveCart(); }
  };
  window.SiteAPI = A;                                                   // used by agent.js

  mountLayout();
  initSearch();
  initCart();
  initGlobal();
  initMobileNav();
  if (PAGE === 'home') renderHome();
  if (PAGE === 'product') renderProduct();
  if (PAGE === 'category') renderCategory();
  if (PAGE === 'login') renderLogin();
  if (PAGE === 'account') renderAccount();
  if (window.PAGES && window.PAGES[PAGE]) window.PAGES[PAGE](A);
  if (window.OFFERS && PAGE !== 'product' && PAGE !== 'offers') window.OFFERS.mount(PAGE);
  startCountdown();
  initReveal();
  initPause();
})();