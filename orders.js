/* ==========================================================
   orders.js — cart page, checkout, orders, tracking,
   cancellation / returns and the help centre.

   Front-end CONCEPT only: nothing is sent anywhere, no real
   payments, no real customer-care agents. Orders live in this
   browser's localStorage. Sample orders are labelled "Sample".
   Page functions are registered on window.PAGES and called by
   app.js with its helpers.
   ========================================================== */
(() => {
  'use strict';
  const PG = window.PAGES = window.PAGES || {};
  let A = null;                                            // helpers handed over by app.js
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DAY = 864e5, HR = 36e5, MIN = 6e4;
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NF = new Intl.NumberFormat('en-IN'), DF = {};   // formatters are built once — toLocale*String is slow
  const dfmt = o => { const k = JSON.stringify(o); return DF[k] || (DF[k] = new Intl.DateTimeFormat('en-IN', o)); };
  const inr = n => '₹' + NF.format(Math.round(n));
  const prod = id => (window.PRODUCTS || []).find(p => p.id === id);
  const fmtD = (ts, o) => dfmt(o || { day: 'numeric', month: 'short' }).format(new Date(ts));
  const fmtDW = ts => dfmt({ weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(ts));
  const fmtT = ts => dfmt({ hour: 'numeric', minute: '2-digit' }).format(new Date(ts));
  const fmtDT = ts => `${fmtD(ts)}, ${fmtT(ts)}`;
  const qs = k => new URLSearchParams(location.search).get(k);
  const uid = (pre, n = 4) => pre + Math.floor(Math.random() * 10 ** n).toString().padStart(n, '0');
  const hashN = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const ICO = {
    trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    phone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    box: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3.3 7.5L12 12.5l8.7-5M12 22V12.5"/></svg>'
  };

  /* ---------- order model ---------- */
  const STAGES = [['confirmed', 'Order confirmed'], ['packed', 'Packed'], ['shipped', 'Shipped'], ['out', 'Out for delivery'], ['delivered', 'Delivered']];
  const STAGE_TEXT = {
    confirmed: 'We’ve received your order and confirmed it.',
    packed: 'Packed and quality-checked at the fulfilment centre.',
    shipped: 'Handed over to the delivery partner.',
    out: 'Out for delivery — your partner is on the way.',
    delivered: 'Delivered.'
  };
  const SLOTS = ['9 am – 1 pm', '2 pm – 6 pm', '6 pm – 9 pm'];
  const OKEY = 'orders';

  function seed() {
    if (ls.get('orders_seeded', false) || !(window.PRODUCTS || []).length) return;
    const now = Date.now(), addr = { name: 'Sample User', line: '12, MG Road', city: 'Bengaluru', pin: '560001', phone: '9876543210', type: 'Home' };
    const mk = (id, ago, ids, times, pay) => {
      const items = ids.filter(prod).map(i => ({ id: i, qty: 1, price: prod(i).price, mrp: prod(i).mrp, state: 'active' }));
      if (!items.length) return null;
      return { id, sample: true, placed: now - ago, items, address: addr, pay, fee: 0, delivery: { type: 'Standard', slot: SLOTS[1] },
        times: Object.fromEntries(Object.entries(times).map(([k, v]) => [k, now - v])), eta: now - ago + 3 * DAY, log: [], refunds: [], returns: [] };
    };
    const list = [
      mk('SAMPLE-0001', 5 * HR, ['sony-wh-1000xm5', 'jbl-flip-6'], { confirmed: 5 * HR }, 'UPI'),
      mk('SAMPLE-0002', 26 * HR, ['apple-airpods-pro-2'], { confirmed: 26 * HR, packed: 22 * HR, shipped: 12 * HR, out: 1 * HR }, 'Card'),
      mk('SAMPLE-0003', 7 * DAY, ['apple-watch-se'], { confirmed: 7 * DAY, packed: 6.8 * DAY, shipped: 6 * DAY, out: 4.2 * DAY, delivered: 4 * DAY }, 'UPI'),
      mk('SAMPLE-0004', 21 * DAY, ['anker-65w-gan-charger'], { confirmed: 21 * DAY, packed: 20.8 * DAY, shipped: 20 * DAY, out: 18.2 * DAY, delivered: 18 * DAY }, 'COD')
    ].filter(Boolean);
    ls.set(OKEY, list.concat(ls.get(OKEY, []))); ls.set('orders_seeded', true);
  }
  const loadOrders = () => { seed(); return ls.get(OKEY, []).sort((a, b) => b.placed - a.placed); };
  const getOrder = id => loadOrders().find(o => o.id === id);
  const putOrder = o => { const all = ls.get(OKEY, []), i = all.findIndex(x => x.id === o.id); if (i < 0) all.unshift(o); else all[i] = o; ls.set(OKEY, all); };
  const stageIdx = o => { let n = 0; STAGES.forEach(([k], i) => { if (o.times[k]) n = i; }); return n; };
  const stageKey = o => STAGES[stageIdx(o)][0];
  const active = o => o.items.filter(i => i.state === 'active');
  const subtotal = (o, list) => (list || o.items).reduce((s, i) => s + i.price * i.qty, 0);
  const total = o => subtotal(o) + (o.fee || 0);
  const allGone = o => o.items.every(i => i.state === 'cancelled');
  const canCancel = o => ['confirmed', 'packed'].includes(stageKey(o)) && active(o).length > 0;
  const returnBy = o => (o.times.delivered || 0) + 10 * DAY;
  const canReturn = o => stageKey(o) === 'delivered' && Date.now() < returnBy(o) && o.items.some(i => i.state === 'active');
  const status = o => {
    if (allGone(o)) return { key: 'cancelled', label: 'Cancelled', tone: 'bad' };
    if (o.items.every(i => i.state !== 'active')) return { key: 'return', label: 'Return in progress', tone: 'info' };
    const k = stageKey(o);
    return { key: k, tone: k === 'delivered' ? 'done' : k === 'out' ? 'live' : 'info',
      label: { confirmed: 'Order confirmed', packed: 'Packed', shipped: 'Shipped', out: 'Out for delivery today', delivered: 'Delivered' }[k] };
  };
  const etaText = o => {
    const k = stageKey(o);
    if (k === 'delivered') return `Delivered ${fmtDW(o.times.delivered)}`;
    if (k === 'out') return `Arriving today, ${o.delivery.slot || SLOTS[1]}`;
    const when = o.delivery.type === 'Express' ? 'by 9 pm' : (o.delivery.slot || SLOTS[1]);
    return `Arriving ${fmtDW(o.eta)}, ${when}`;
  };
  const code = o => String(1000 + hashN(o.id) % 9000);
  const log = (o, text) => { (o.log = o.log || []).push({ ts: Date.now(), text }); };
  const events = o => {
    const ev = STAGES.filter(([k]) => o.times[k]).map(([k, l]) => ({ ts: o.times[k], title: l, text: STAGE_TEXT[k], stage: true }));
    return ev.concat((o.log || []).map(l => ({ ts: l.ts, title: l.text, note: true }))).sort((a, b) => b.ts - a.ts);
  };
  const refundEta = (dest, now = Date.now()) => dest === 'wallet' ? 'Instantly' : `By ${fmtDW(now + 3 * DAY)}`;

  /* ---------- small UI helpers ---------- */
  const thumb = (p, n = 72) => A.img(p, 0, 240, `width="${n}" height="${n}" loading="lazy"`);
  const chip = s => `<span class="stchip stchip--${s.tone}">${s.label}</span>`;
  const gate = () => { if (A.getUser()) return true; location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)); return false; };
  const fld = (id, label, attrs = '', hint = '') => `<div class="field"><label for="${id}">${label}</label><div class="field__row"><input id="${id}" ${attrs}></div>${hint ? `<small class="field__hint">${hint}</small>` : ''}<p class="field__err" id="${id}-err" role="alert"></p></div>`;
  const setErr = (id, m) => { const e = $('#' + id + '-err'), i = $('#' + id); if (e) e.textContent = m || ''; if (i) i.setAttribute('aria-invalid', String(!!m)); return !m; };
  const backLink = (href, t) => `<a class="backlink" href="${href}">${ICO.back}${t}</a>`;
  const talkBtn = (o, cls = 'btn btn--primary btn--block') => `<a class="${cls}" href="help.html?${o ? 'order=' + encodeURIComponent(o.id) + '&' : ''}chat=1">${ICO.chat}Talk to a person</a>`;

  /* ---------- exposed for the account page ---------- */
  window.OrdersUI = {
    listHTML(a) {
      A = a;
      const all = loadOrders();
      if (!all.length) return `<div class="empty"><p>No orders yet.</p><a class="btn btn--primary" href="index.html#deals">Start shopping</a></div>`;
      return all.map(o => {
        const st = status(o), first = prod(o.items[0].id);
        return `<article class="order">
          <div class="order__head">
            <div><small>Order placed</small><b>${fmtD(o.placed, { day: 'numeric', month: 'long', year: 'numeric' })}</b></div>
            <div><small>Total</small><b>${inr(total(o))}</b></div>
            <div><small>Order #</small><b>${esc(o.id)}</b></div>
            ${o.sample ? '<span class="tag-sample">Sample</span>' : ''}
          </div>
          <div class="order__body">
            <a class="order__img" href="track.html?order=${encodeURIComponent(o.id)}">${A.img(first, 0, 300)}</a>
            <div class="order__info">
              <h3 class="${st.tone === 'done' ? 'is-done' : st.tone === 'live' ? 'is-live' : st.tone === 'bad' ? 'is-bad' : ''}">${st.label}</h3>
              <p class="order__eta">${st.key === 'cancelled' ? 'Refund details are on the order page' : etaText(o)}</p>
              <ul class="order__items">${o.items.map(i => { const p = prod(i.id); return p ? `<li><a href="product.html?id=${p.id}">${esc(p.brand)} ${esc(p.name)}</a>${i.size ? ` · ${esc(i.size)}` : ''}${i.qty > 1 ? ` × ${i.qty}` : ''}${i.state !== 'active' ? ` <em>· ${i.state === 'cancelled' ? 'Cancelled' : 'Return requested'}</em>` : ''}</li>` : ''; }).join('')}</ul>
              <div class="order__acts">
                <a class="btn btn--primary btn--sm" href="track.html?order=${encodeURIComponent(o.id)}">${st.key === 'delivered' || st.key === 'cancelled' ? 'View order' : 'Track order'}</a>
                ${canCancel(o) ? `<a class="btn btn--outline btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=cancel">Cancel items</a>` : ''}
                ${canReturn(o) ? `<a class="btn btn--outline btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return">Return or replace</a>` : ''}
                <a class="btn btn--outline btn--sm" href="help.html?order=${encodeURIComponent(o.id)}">Get help</a>
              </div>
            </div>
          </div>
        </article>`;
      }).join('');
    }
  };

  /* ==========================================================
     CART PAGE
     ========================================================== */
  const cartLines = cart => Object.keys(cart).filter(prod).map(id => ({ p: prod(id), qty: cart[id] }));
  const cartSum = lines => ({
    n: lines.reduce((s, l) => s + l.qty, 0),
    mrp: lines.reduce((s, l) => s + l.p.mrp * l.qty, 0),
    sub: lines.reduce((s, l) => s + l.p.price * l.qty, 0)
  });

  PG.cart = a => {
    A = a; const mount = $('#flowPage'); document.title = 'Your cart — Amazon.in Redesign Concept';
    const draw = () => {
      const cart = A.getCart(), lines = cartLines(cart), s = cartSum(lines);
      if (!lines.length) {
        mount.innerHTML = `<div class="flowempty"><div class="flowempty__art">${ICO.box}</div><h1>Your cart is empty</h1><p>Add something you love and it will wait for you here.</p><a class="btn btn--primary" href="index.html#deals">Browse today’s deals</a></div>`;
        return;
      }
      const recs = A.P.filter(p => !cart[p.id] && p.home !== false).slice(0, 4);
      mount.innerHTML = `
      <div class="flow">
        <header class="flow__head"><h1>Shopping cart <span>${s.n} ${s.n === 1 ? 'item' : 'items'}</span></h1></header>
        <div class="cartp">
          <ul class="cartp__list">${lines.map(({ p, qty }) => `
            <li class="crow" data-id="${p.id}">
              <a class="crow__img" href="product.html?id=${p.id}">${thumb(p, 120)}</a>
              <div class="crow__main">
                <span class="card__brand">${esc(p.brand)}</span>
                <a class="crow__t" href="product.html?id=${p.id}">${esc(p.title)}</a>
                ${A.sizeOf(p.id) ? `<p class="crow__var"><b>Size:</b> ${A.sizeOf(p.id)}</p>` : ''}
                <p class="crow__meta">${p.stock <= 10 ? `<b class="low">Only ${p.stock} left</b> · ` : '<b class="ok">In stock</b> · '}FREE delivery by ${fmtDW(Date.now() + 3 * DAY)}</p>
                <div class="crow__acts">
                  <div class="qty">${qty <= 1 ? `<button type="button" data-dec class="is-trash" aria-label="Remove from cart">${ICO.trash}</button>` : '<button type="button" data-dec aria-label="Decrease quantity">−</button>'}<span aria-live="polite">${qty}</span><button type="button" data-inc aria-label="Increase quantity">+</button></div>
                  <button type="button" class="crow__act crow__act--del" data-rm>${ICO.trash}<span>Delete</span></button>
                  <button type="button" class="crow__act" data-save>Save for later</button>
                </div>
              </div>
              <div class="crow__price"><strong>${inr(p.price * qty)}</strong>${qty > 1 ? `<small>${inr(p.price)} each</small>` : ''}${p.mrp > p.price ? `<s>${inr(p.mrp * qty)}</s>` : ''}</div>
            </li>`).join('')}
          </ul>
          <aside class="cartp__sum" aria-label="Order summary">
            <h2>Order summary</h2>
            <dl class="sum">
              <div><dt>Items (${s.n})</dt><dd>${inr(s.mrp)}</dd></div>
              ${s.mrp > s.sub ? `<div class="sum--save"><dt>Discount</dt><dd>−${inr(s.mrp - s.sub)}</dd></div>` : ''}
              <div><dt>Delivery</dt><dd class="free">FREE</dd></div>
              <div class="sum__total"><dt>Order total</dt><dd>${inr(s.sub)}</dd></div>
            </dl>
            ${s.mrp > s.sub ? `<p class="sum__save">You’re saving <b>${inr(s.mrp - s.sub)}</b> on this order</p>` : ''}
            <a class="btn btn--primary btn--block" href="checkout.html">Proceed to checkout</a>
            <ul class="assure"><li>${ICO.check}Free cancellation until your order is packed</li><li>${ICO.check}10-day returns on most items</li><li>${ICO.check}A real person is one tap away — <a href="help.html">Help centre</a></li></ul>
          </aside>
        </div>
        ${recs.length ? `<section class="pblock"><h2>Customers also add</h2><div class="grid grid--4">${recs.map(A.cardHTML).join('')}</div></section>` : ''}
      </div>`;
    };
    const leave = (row, fn) => {                                      // collapse the row, then re-draw
      if (!row || matchMedia('(prefers-reduced-motion: reduce)').matches) return fn();
      row.style.height = row.offsetHeight + 'px'; void row.offsetHeight; row.classList.add('is-leaving'); setTimeout(fn, 330);
    };
    const nameOf = id => { const p = prod(id); return p ? `<b>${esc(p.brand)} ${esc(p.name)}</b>` : 'Item'; };
    mount.addEventListener('click', e => {
      const row = e.target.closest('.crow'); if (!row) return;
      const id = row.dataset.id, cart = { ...A.getCart() }, qty = cart[id] || 1;
      const remove = (label, after) => leave(row, () => {
        delete cart[id]; A.setCart(cart); draw();
        A.toast(`${nameOf(id)} ${label}`, 5200, { label: 'Undo', fn: () => { const c = { ...A.getCart() }; c[id] = qty; A.setCart(c); after && after(); draw(); } });
      });
      if (e.target.closest('[data-inc]')) cart[id] = Math.min(qty + 1, 10);
      else if (e.target.closest('[data-dec]')) { if (qty <= 1) return remove('removed'); cart[id] = qty - 1; }
      else if (e.target.closest('[data-rm]')) return remove('removed');
      else if (e.target.closest('[data-save]')) {
        const had = A.wish.has(id); A.wish.add(id); ls.set('wish', [...A.wish]);
        return remove('saved for later', () => { if (!had) { A.wish.delete(id); ls.set('wish', [...A.wish]); } });
      }
      else return;
      A.setCart(cart); draw();
    });
    draw();
  };

  /* ==========================================================
     CHECKOUT  (address → delivery → payment → review → placed)
     ========================================================== */
  PG.checkout = a => {
    A = a; const mount = $('#flowPage'); document.title = 'Checkout — Amazon.in Redesign Concept';
    if (!gate()) return;
    const u = A.getUser();
    const st = { step: 1, addrId: null, newAddr: false, dType: 'Standard', dDay: 0, dSlot: SLOTS[1], pay: null, payLabel: '', placed: null };
    const addrs = () => ls.get('addr', []);
    const pre = addrs().find(x => x.def) || addrs()[0]; if (pre) st.addrId = pre.id; else st.newAddr = true;
    const fee = () => st.dType === 'Express' ? 79 : 0;
    const dayList = () => [2, 3, 4, 5, 6].map(d => Date.now() + d * DAY);
    const etaTs = () => st.dType === 'Express' ? Date.now() + DAY : st.dType === 'Scheduled' ? dayList()[st.dDay] : Date.now() + 3 * DAY;
    const etaLbl = () => st.dType === 'Express' ? `${fmtDW(etaTs())}, by 9 pm` : st.dType === 'Scheduled' ? `${fmtDW(etaTs())}, ${st.dSlot}` : `${fmtDW(etaTs())}, ${SLOTS[1]}`;
    const payOpts = [['upi', 'UPI', 'Pay with any UPI app'], ['card', 'Credit or debit card', 'Demo only — please don’t enter real card details'], ['nb', 'Net banking', 'All major banks'], ['emi', 'No-cost EMI', 'On orders of ₹5,000 and above'], ['cod', 'Cash on delivery', 'Pay when it arrives (up to ₹50,000)']];

    const draw = () => {
      if (st.placed) return drawDone();
      const lines = cartLines(A.getCart());
      if (!lines.length) { mount.innerHTML = `<div class="flowempty"><div class="flowempty__art">${ICO.box}</div><h1>Nothing to check out</h1><p>Your cart is empty.</p><a class="btn btn--primary" href="index.html#deals">Browse today’s deals</a></div>`; return; }
      const s = cartSum(lines), a1 = addrs().find(x => x.id === st.addrId);
      const sec = (n, title, summary, body) => `
        <section class="co__sec ${st.step === n ? 'is-open' : st.step > n ? 'is-done' : 'is-todo'}" aria-labelledby="cs${n}">
          <header><span class="co__n">${st.step > n ? ICO.check : n}</span><h2 id="cs${n}">${title}</h2>${st.step > n ? `<button class="link-btn" type="button" data-edit="${n}">Change</button>` : ''}</header>
          ${st.step > n ? `<div class="co__sum">${summary}</div>` : st.step === n ? `<div class="co__body">${body}</div>` : ''}
        </section>`;
      mount.innerHTML = `
      <div class="flow flow--co">
        <header class="flow__head"><h1>Checkout <span>${s.n} ${s.n === 1 ? 'item' : 'items'}</span></h1><p class="flow__sub">${ICO.check} Secure checkout · Free cancellation until your order is packed</p></header>
        <div class="co">
          <div class="co__steps">
            ${sec(1, 'Delivery address', a1 ? `<b>${esc(a1.name)}</b><br>${esc(a1.line)}, ${esc(a1.city)} ${esc(a1.pin)}` : '', addressBody())}
            ${sec(2, 'Delivery options', `<b>${st.dType}</b> · ${etaLbl()}${fee() ? ` · ${inr(fee())}` : ' · FREE'}`, deliveryBody())}
            ${sec(3, 'Payment method', `<b>${esc(st.payLabel)}</b>`, paymentBody(s))}
            ${sec(4, 'Review and place order', '', reviewBody(lines, a1))}
          </div>
          <aside class="co__side" aria-label="Order summary">${sideSum(lines, s)}</aside>
        </div>
      </div>`;
    };
    const sideSum = (lines, s) => `
      <h2>Order summary</h2>
      <ul class="mini">${lines.map(({ p, qty }) => `<li>${thumb(p, 48)}<span>${esc(p.brand)} ${esc(p.name)}${A.sizeOf(p.id) ? ` · ${A.sizeOf(p.id)}` : ''}${qty > 1 ? ` × ${qty}` : ''}</span><b>${inr(p.price * qty)}</b></li>`).join('')}</ul>
      <dl class="sum">
        <div><dt>Items (${s.n})</dt><dd>${inr(s.mrp)}</dd></div>
        ${s.mrp > s.sub ? `<div class="sum--save"><dt>Discount</dt><dd>−${inr(s.mrp - s.sub)}</dd></div>` : ''}
        <div><dt>Delivery</dt><dd class="${fee() ? '' : 'free'}">${fee() ? inr(fee()) : 'FREE'}</dd></div>
        <div class="sum__total"><dt>Order total</dt><dd>${inr(s.sub + fee())}</dd></div>
      </dl>`;

    /* 1 — address */
    function addressBody() {
      const list = addrs();
      return `${list.length ? `<div class="radios" role="radiogroup" aria-label="Saved addresses">${list.map(x => `
          <label class="radio ${x.id === st.addrId && !st.newAddr ? 'is-on' : ''}"><input type="radio" name="addr" value="${x.id}" ${x.id === st.addrId && !st.newAddr ? 'checked' : ''}>
            <span><b>${esc(x.name)}</b> <em class="tag tag--soft">${esc(x.type)}</em>${x.def ? ' <em class="tag">Default</em>' : ''}<br>${esc(x.line)}, ${esc(x.city)} ${esc(x.pin)}<br>Phone: ${esc(x.phone)}</span></label>`).join('')}
        </div>` : ''}
        ${list.length && !st.newAddr ? `<button class="link-btn" type="button" id="newAddrBtn">+ Add a new address</button><div class="co__acts"><button class="btn btn--primary" type="button" id="useAddr">Deliver to this address</button></div>` : `
        <form id="addrForm" class="aform aform--co" novalidate>
          <div class="aform__grid">
            ${fld('cName', 'Full name', `type="text" autocomplete="name" value="${esc(u.name)}"`)}
            ${fld('cPhone', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit number"')}
            ${fld('cPin', 'Pincode', 'type="text" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="6 digits"')}
            ${fld('cCity', 'Town / city', 'type="text" autocomplete="address-level2"')}
            <div class="field aform__wide"><label for="cLine">Flat, house no., street, area</label><div class="field__row"><input id="cLine" type="text" autocomplete="street-address"></div><p class="field__err" id="cLine-err" role="alert"></p></div>
          </div>
          <div class="seg" role="radiogroup" aria-label="Address type"><label><input type="radio" name="cType" value="Home" checked><span>Home</span></label><label><input type="radio" name="cType" value="Work"><span>Work</span></label></div>
          <div class="co__acts"><button class="btn btn--primary" type="submit">Save and deliver here</button>${list.length ? '<button class="btn btn--outline" type="button" id="cancelAddr">Cancel</button>' : ''}</div>
        </form>`}`;
    }
    /* 2 — delivery */
    function deliveryBody() {
      return `<div class="radios" role="radiogroup" aria-label="Delivery speed">
        <label class="radio ${st.dType === 'Standard' ? 'is-on' : ''}"><input type="radio" name="dt" value="Standard" ${st.dType === 'Standard' ? 'checked' : ''}><span><b>Standard — FREE</b><br>Arrives ${fmtDW(Date.now() + 3 * DAY)}</span></label>
        <label class="radio ${st.dType === 'Express' ? 'is-on' : ''}"><input type="radio" name="dt" value="Express" ${st.dType === 'Express' ? 'checked' : ''}><span><b>Express — ₹79</b><br>Arrives ${fmtDW(Date.now() + DAY)}, by 9 pm</span></label>
        <label class="radio ${st.dType === 'Scheduled' ? 'is-on' : ''}"><input type="radio" name="dt" value="Scheduled" ${st.dType === 'Scheduled' ? 'checked' : ''}><span><b>Choose a day and time — FREE</b><br>Pick the day and window that suit you</span></label>
      </div>
      ${st.dType === 'Scheduled' ? `<div class="sched"><div class="chips" role="radiogroup" aria-label="Delivery day">${dayList().map((t, i) => `<button type="button" class="pillbtn ${i === st.dDay ? 'is-on' : ''}" data-day="${i}" role="radio" aria-checked="${i === st.dDay}">${fmtDW(t)}</button>`).join('')}</div>
        <div class="chips" role="radiogroup" aria-label="Delivery window">${SLOTS.map(sl => `<button type="button" class="pillbtn ${sl === st.dSlot ? 'is-on' : ''}" data-slot="${sl}" role="radio" aria-checked="${sl === st.dSlot}">${sl}</button>`).join('')}</div></div>` : ''}
      <div class="co__acts"><button class="btn btn--primary" type="button" id="useDel">Continue</button></div>`;
    }
    /* 3 — payment */
    function paymentBody(s) {
      const tot = s.sub + fee();
      return `<div class="radios" role="radiogroup" aria-label="Payment method">${payOpts.map(([k, l, d]) => {
        const off = (k === 'emi' && tot < 5000) || (k === 'cod' && tot > 50000);
        return `<label class="radio ${st.pay === k ? 'is-on' : ''} ${off ? 'is-off' : ''}"><input type="radio" name="pay" value="${k}" ${st.pay === k ? 'checked' : ''} ${off ? 'disabled' : ''}><span><b>${l}</b><br>${off ? (k === 'emi' ? 'Available on orders of ₹5,000 and above' : 'Not available above ₹50,000') : d}</span></label>
        ${st.pay === k ? `<div class="payform">${payFields(k, tot)}</div>` : ''}`;
      }).join('')}</div>
      <p class="demo-note">This is a design concept. Nothing you type here is sent or saved, and no payment is taken.</p>
      <div class="co__acts"><button class="btn btn--primary" type="button" id="usePay" ${st.pay ? '' : 'disabled'}>Use this payment method</button></div>`;
    }
    const payFields = (k, tot) => ({
      upi: fld('pUpi', 'UPI ID', 'type="text" autocomplete="off" placeholder="name@bank"', 'For example, ganesh@okbank'),
      card: `<div class="aform__grid">${fld('pCard', 'Card number', 'type="text" inputmode="numeric" autocomplete="off" maxlength="23" placeholder="0000 0000 0000 0000"')}${fld('pExp', 'Expiry (MM/YY)', 'type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="MM/YY"')}${fld('pCvv', 'CVV', 'type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="•••"')}</div>`,
      nb: `<div class="field"><label for="pBank">Choose your bank</label><div class="field__row"><select id="pBank"><option value="">Select a bank</option><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option><option>Kotak Mahindra Bank</option><option>Canara Bank</option></select></div><p class="field__err" id="pBank-err" role="alert"></p></div>`,
      emi: `<div class="field"><label for="pEmi">Tenure</label><div class="field__row"><select id="pEmi">${[3, 6, 9].map(m => `<option value="${m}">${m} months — ${inr(Math.round(tot / m))}/month, no extra interest</option>`).join('')}</select></div></div>`,
      cod: `<p class="payform__t">Pay in cash or by UPI to the delivery partner. Keep ${inr(tot)} ready.</p>`
    }[k]);
    /* 4 — review */
    function reviewBody(lines, a1) {
      return `<ul class="mini mini--lg">${lines.map(({ p, qty }) => `<li>${thumb(p, 64)}<span><b>${esc(p.brand)} ${esc(p.name)}</b>${qty > 1 ? ` × ${qty}` : ''}<br><small>${A.sizeOf(p.id) ? `${A.sizeOf(p.id)} · ` : ''}Arrives ${etaLbl()}</small></span><b>${inr(p.price * qty)}</b></li>`).join('')}</ul>
      <div class="rv3"><div><small>Deliver to</small><p>${a1 ? `${esc(a1.name)}, ${esc(a1.line)}, ${esc(a1.city)} ${esc(a1.pin)}` : ''}</p></div><div><small>Delivery</small><p>${st.dType}${fee() ? ` · ${inr(fee())}` : ' · FREE'}</p></div><div><small>Payment</small><p>${esc(st.payLabel)}</p></div></div>
      <p class="terms">By placing your order you agree to the (concept) conditions of use. <b>You can cancel free of charge until your order is packed</b>, or return most items within 10 days.</p>
      <div class="co__acts"><button class="btn btn--orange" type="button" id="place">Place your order</button></div>`;
    }
    /* placed */
    function drawDone() {
      const o = st.placed;
      mount.innerHTML = `<div class="flow done">
        <div class="done__badge" aria-hidden="true"><svg viewBox="0 0 52 52" width="64" height="64"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 27l8 8 14-17" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <h1>Order placed — thank you, ${esc(u.name.split(' ')[0])}!</h1>
        <p class="done__lead">We’ve sent your order to the warehouse. <b>${etaText(o)}</b></p>
        <div class="done__card">
          <div><small>Order number</small><b>${esc(o.id)}</b></div><div><small>Total</small><b>${inr(total(o))}</b></div><div><small>Payment</small><b>${esc(o.pay)}</b></div>
        </div>
        <ol class="next"><li><b>Now</b>We confirm your order and start packing.</li><li><b>Change your mind?</b>Cancel any item for free until it’s packed — one tap, no forms.</li><li><b>Need a human?</b>Chat or ask for a call back from the order page. No bot first.</li></ol>
        <div class="done__acts"><a class="btn btn--primary" href="track.html?order=${encodeURIComponent(o.id)}">Track your order</a><a class="btn btn--outline" href="index.html">Continue shopping</a></div>
      </div>`;
      scrollTo({ top: 0 });
    }

    /* events */
    const fieldVal = id => ($('#' + id) || {}).value || '';
    mount.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('[data-edit]')) { st.step = +t.closest('[data-edit]').dataset.edit; draw(); return; }
      if (t.closest('#newAddrBtn')) { st.newAddr = true; draw(); return; }
      if (t.closest('#cancelAddr')) { st.newAddr = false; draw(); return; }
      if (t.closest('#useAddr')) { st.step = 2; draw(); return; }
      if (t.closest('[data-day]')) { st.dDay = +t.closest('[data-day]').dataset.day; draw(); return; }
      if (t.closest('[data-slot]')) { st.dSlot = t.closest('[data-slot]').dataset.slot; draw(); return; }
      if (t.closest('#useDel')) { st.step = 3; draw(); return; }
      if (t.closest('#usePay')) return usePay();
      if (t.closest('#place')) return place();
    });
    mount.addEventListener('change', e => {
      const n = e.target.name;
      if (n === 'addr') { st.addrId = e.target.value; st.newAddr = false; $$('.radio', mount).forEach(r => r.classList.toggle('is-on', r.contains(e.target))); }
      if (n === 'dt') { st.dType = e.target.value; draw(); }
      if (n === 'pay') { st.pay = e.target.value; draw(); }
    });
    mount.addEventListener('input', e => {
      if (e.target.id === 'pCard') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
      if (e.target.id === 'pExp') { let v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); e.target.value = v; }
      if (e.target.id === 'pCvv') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
    });
    mount.addEventListener('submit', e => {
      if (e.target.id !== 'addrForm') return; e.preventDefault();
      const v = { name: fieldVal('cName').trim(), phone: fieldVal('cPhone').replace(/[\s-]/g, ''), pin: fieldVal('cPin').trim(), city: fieldVal('cCity').trim(), line: fieldVal('cLine').trim() };
      let ok = true;
      ok = setErr('cName', v.name.length >= 2 ? '' : 'Enter your full name.') && ok;
      ok = setErr('cPhone', /^(\+?91)?[6-9]\d{9}$/.test(v.phone) ? '' : 'Enter a valid 10-digit mobile number.') && ok;
      ok = setErr('cPin', /^[1-9]\d{5}$/.test(v.pin) ? '' : 'Enter a valid 6-digit pincode.') && ok;
      ok = setErr('cCity', v.city.length >= 2 ? '' : 'Enter your town or city.') && ok;
      ok = setErr('cLine', v.line.length >= 5 ? '' : 'Enter your flat, street and area.') && ok;
      if (!ok) return;
      const list = addrs(), n = { id: 'a' + Date.now(), name: v.name, phone: v.phone.slice(-10), pin: v.pin, city: v.city, line: v.line, type: ($('input[name=cType]:checked') || {}).value || 'Home', def: !list.length };
      list.push(n); ls.set('addr', list); st.addrId = n.id; st.newAddr = false; st.step = 2; draw();
    });
    function usePay() {
      let ok = true;
      if (st.pay === 'upi') { const v = fieldVal('pUpi').trim(); ok = setErr('pUpi', /^[\w.\-]{2,}@[a-z]{2,}$/i.test(v) ? '' : 'Enter a valid UPI ID, like name@bank.'); st.payLabel = 'UPI'; }
      else if (st.pay === 'card') {
        const n = fieldVal('pCard').replace(/\s/g, ''), ex = fieldVal('pExp'), cv = fieldVal('pCvv'), m = /^(\d\d)\/(\d\d)$/.exec(ex);
        ok = setErr('pCard', /^\d{13,19}$/.test(n) ? '' : 'Enter a valid card number.') && ok;
        ok = setErr('pExp', m && +m[1] >= 1 && +m[1] <= 12 && (2000 + +m[2]) * 12 + +m[1] >= new Date().getFullYear() * 12 + new Date().getMonth() + 1 ? '' : 'Enter a valid, future expiry date.') && ok;
        ok = setErr('pCvv', /^\d{3,4}$/.test(cv) ? '' : 'Enter the 3 or 4 digit CVV.') && ok;
        st.payLabel = 'Card';
      }
      else if (st.pay === 'nb') { const b = fieldVal('pBank'); ok = setErr('pBank', b ? '' : 'Choose your bank.'); st.payLabel = b ? `Net banking · ${b}` : ''; }
      else if (st.pay === 'emi') { st.payLabel = `No-cost EMI · ${fieldVal('pEmi')} months`; }
      else if (st.pay === 'cod') { st.payLabel = 'Cash on delivery'; }
      if (!ok) return;
      st.step = 4; draw();
    }
    function place() {
      const lines = cartLines(A.getCart()); if (!lines.length) return;
      const a1 = addrs().find(x => x.id === st.addrId), now = Date.now(), d = new Date(now);
      const o = {
        id: `OD-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${uid('', 4)}`,
        placed: now, items: lines.map(({ p, qty }) => ({ id: p.id, qty, price: p.price, mrp: p.mrp, state: 'active', size: A.sizeOf(p.id) || undefined })),
        address: { name: a1.name, line: a1.line, city: a1.city, pin: a1.pin, phone: a1.phone, type: a1.type },
        pay: st.payLabel, fee: fee(), delivery: { type: st.dType, slot: st.dType === 'Scheduled' ? st.dSlot : SLOTS[1] },
        times: { confirmed: now }, eta: etaTs(), log: [], refunds: [], returns: []
      };
      seed(); putOrder(o); A.setCart({}); st.placed = o; draw();
    }
    draw();
  };

  /* ==========================================================
     TICKETS (help requests) — shared by help + track pages
     ========================================================== */
  const tickets = () => ls.get('tickets', []);
  const addTicket = t => { const all = tickets(), n = { id: 'CASE-' + (1040 + all.length * 7 + Math.floor(Math.random() * 6)), created: Date.now(), ...t }; all.unshift(n); ls.set('tickets', all); return n; };
  const ticketSteps = t => {
    const c = t.created, cb = t.channel === 'callback';
    return [['Request received', c], [cb ? 'Call scheduled' : 'Assigned to a person', c + 2 * MIN], [cb ? 'We call you' : 'In progress — you’ll get updates here', t.slotTs || c + 25 * MIN]]
      .map(([l, ts]) => ({ l, ts, done: Date.now() >= ts }));
  };
  const ticketHTML = t => {
    const steps = ticketSteps(t);
    return `<article class="tkt"><div class="tkt__top"><b>${esc(t.id)}</b><span class="stchip stchip--info">${t.channel === 'callback' ? 'Call back' : t.channel === 'chat' ? 'Chat' : 'Request'}</span><small>${fmtDT(t.created)}</small></div>
      <p>${esc(t.topic)}${t.orderId ? ` · Order ${esc(t.orderId)}` : ''}${t.slot ? ` · ${esc(t.slot)}` : ''}</p>
      <ol class="tkt__steps">${steps.map(s => `<li class="${s.done ? 'on' : ''}"><span></span>${esc(s.l)}</li>`).join('')}</ol></article>`;
  };

  /* ==========================================================
     TRACK ORDER
     ========================================================== */
  PG.track = a => {
    A = a; if (!gate()) return; seed();
    const mount = $('#flowPage'); document.title = 'Track order — Amazon.in Redesign Concept';
    let o = qs('order') ? getOrder(qs('order')) : loadOrders()[0];
    if (!o) { mount.innerHTML = `<div class="flowempty"><div class="flowempty__art">${ICO.box}</div><h1>We couldn’t find that order</h1><p>Check the order number, or see all your orders.</p><a class="btn btn--primary" href="account.html#orders">Your orders</a></div>`; return; }
    const oid = o.id; let panel = '';
    const draw = () => {
      o = getOrder(oid); const st = status(o), k = stageKey(o), idx = stageIdx(o), gone = allGone(o);
      const cancellable = canCancel(o), returnable = canReturn(o), onWay = ['shipped', 'out'].includes(k) && active(o).length > 0;
      const myTickets = tickets().filter(t => t.orderId === o.id);
      const refunded = o.refunds.reduce((s, r) => s + r.amount, 0);
      mount.innerHTML = `
      ${backLink('account.html#orders', 'Your orders')}
      <div class="trk">
        <div class="trk__main">
          <section class="trk__hero ${gone ? 'is-cancelled' : ''}">
            <div class="trk__top"><div><small>Order ${esc(o.id)} ${o.sample ? '<span class="tag-sample">Sample</span>' : ''}</small><h1>${gone ? 'This order was cancelled' : etaText(o)}</h1></div>${chip(st)}</div>
            ${gone ? `<p class="trk__lead">Nothing is on its way. ${refunded ? `We’ve started a refund of <b>${inr(refunded)}</b>.` : 'No payment was taken, so there’s nothing to refund.'}</p>` : `
            <ol class="prog" style="--n:${idx}" aria-label="Order progress">${STAGES.map(([sk, l], i) => `<li class="${i <= idx ? 'on' : ''}${i === idx && idx < 4 ? ' now' : ''}"><span class="prog__dot">${i <= idx ? ICO.check : ''}</span><b>${l}</b><small>${o.times[sk] ? fmtDT(o.times[sk]) : 'Pending'}</small></li>`).join('')}</ol>`}
            ${!gone && ['shipped', 'out'].includes(k) ? `
            <div class="trk__partner"><div class="avatar" aria-hidden="true">RK</div><div><b>Ramesh K. <span class="tag-sample">Sample</span></b><small>Your delivery partner · ★ 4.8</small></div>
              <button class="btn btn--outline btn--sm" type="button" data-demo="Masked calling is a concept — in production this connects without sharing numbers.">Call partner</button></div>
            ${k === 'out' ? `<div class="trk__code"><small>Delivery code</small><b aria-label="Delivery code ${code(o).split('').join(' ')}">${code(o)}</b><p>Share this only when your package is in your hand. If you don’t want the package, you can refuse it — <a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=refuse">refuse delivery</a>.</p></div>` : ''}` : ''}
          </section>

          <section class="trk__card" aria-labelledby="itH">
            <h2 id="itH">Items in this order</h2>
            <ul class="titems">${o.items.map(i => { const p = prod(i.id); if (!p) return ''; return `
              <li class="${i.state !== 'active' ? 'is-off' : ''}">
                <a href="product.html?id=${p.id}">${thumb(p, 72)}</a>
                <div><a class="titems__t" href="product.html?id=${p.id}">${esc(p.brand)} ${esc(p.name)}</a><small>${i.size ? `${esc(i.size)} · ` : ''}Qty ${i.qty} · ${inr(i.price * i.qty)}</small>
                  ${i.state !== 'active' ? `<em class="stchip stchip--${i.state === 'cancelled' ? 'bad' : 'info'}">${i.state === 'cancelled' ? 'Cancelled' : 'Return requested'}</em>` : ''}</div>
                <div class="titems__acts">
                  ${i.state === 'active' && cancellable ? `<a class="btn btn--outline btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=cancel&item=${i.id}">Cancel item</a>` : ''}
                  ${i.state === 'active' && returnable ? `<a class="btn btn--outline btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return&item=${i.id}">Return or replace</a>` : ''}
                  ${k === 'delivered' && i.state === 'active' ? `<a class="btn btn--outline btn--sm" href="product.html?id=${p.id}#reviews">Write a review</a>` : ''}
                  <button class="btn btn--outline btn--sm" type="button" data-add="${p.id}">Buy again</button>
                </div>
              </li>`; }).join('')}</ul>
          </section>

          ${o.refunds.length || o.returns.length ? `<section class="trk__card" aria-labelledby="rfH"><h2 id="rfH">Refunds and returns</h2>
            ${o.refunds.map(r => `<div class="refund"><div><b>${inr(r.amount)}</b> <span class="stchip stchip--${r.status === 'credited' ? 'done' : 'info'}">${{ credited: 'Refunded', initiated: 'Refund initiated', awaiting_pickup: 'Refund after pickup' }[r.status] || r.status}</span><small>${r.dest === 'wallet' ? 'To Amazon Pay balance' : `To original payment (${esc(o.pay)})`} · ${esc(r.eta)}</small></div>
              <ol class="mini-steps"><li class="on">Requested</li><li class="${r.status !== 'awaiting_pickup' ? 'on' : ''}">${r.kind === 'return' ? 'Item picked up' : 'Approved'}</li><li class="${r.status === 'credited' ? 'on' : ''}">Money sent</li></ol></div>`).join('')}
            ${o.returns.map(r => `<div class="refund"><div><b>Return ${esc(r.id)}</b> <span class="stchip stchip--info">${r.mode === 'refuse' ? 'Refuse on delivery' : 'Pickup booked'}</span><small>${r.mode === 'refuse' ? 'Hand the package back to the delivery partner without opening it.' : `Pickup ${fmtDW(r.pickup.ts)}, ${esc(r.pickup.slot)}`}${r.resolution === 'replace' ? ' · Replacement requested' : ''}</small></div></div>`).join('')}
          </section>` : ''}

          <section class="trk__card" aria-labelledby="adH" id="address">
            <h2 id="adH">Delivery details</h2>
            <div class="dgrid"><div><small>Deliver to</small><p><b>${esc(o.address.name)}</b><br>${esc(o.address.line)}, ${esc(o.address.city)} ${esc(o.address.pin)}<br>Phone: ${esc(o.address.phone)}</p></div>
              <div><small>Delivery</small><p>${esc(o.delivery.type)}${o.fee ? ` · ${inr(o.fee)}` : ' · FREE'}<br>${gone ? 'Cancelled — nothing will be delivered' : etaText(o)}</p></div>
              <div><small>Payment</small><p>${esc(o.pay)}<br>Order total ${inr(total(o))}${refunded ? `<br>Refunded ${inr(refunded)}` : ''}</p></div></div>
            ${cancellable && !gone ? `<div class="dgrid__acts"><button class="btn btn--outline btn--sm" type="button" data-panel="addr">Change address</button><button class="btn btn--outline btn--sm" type="button" data-panel="time">Change delivery time</button></div>
              <div class="tpanel" ${panel === 'addr' ? '' : 'hidden'} data-p="addr"><h3>Choose where to deliver</h3><div class="radios">${[...ls.get('addr', []).map(x => ({ id: x.id, t: `${x.name}, ${x.line}, ${x.city} ${x.pin}`, x })), { id: 'cur', t: `Keep: ${o.address.name}, ${o.address.line}, ${o.address.city} ${o.address.pin}`, x: null }].map((r, i) => `<label class="radio ${r.id === 'cur' ? 'is-on' : ''}"><input type="radio" name="newaddr" value="${r.id}" ${r.id === 'cur' ? 'checked' : ''}><span>${esc(r.t)}</span></label>`).join('')}</div><p class="field__hint">Need a new address? <a href="account.html#addresses">Add one in your account</a>.</p><button class="btn btn--primary btn--sm" type="button" id="saveAddr">Update address</button></div>
              <div class="tpanel" ${panel === 'time' ? '' : 'hidden'} data-p="time"><h3>Pick a new delivery time</h3><div class="chips" role="radiogroup" aria-label="Day">${[2, 3, 4, 5, 6].map((d, i) => `<button type="button" class="pillbtn ${i === 1 ? 'is-on' : ''}" data-nday="${Date.now() + d * DAY}" role="radio" aria-checked="${i === 1}">${fmtDW(Date.now() + d * DAY)}</button>`).join('')}</div><div class="chips" role="radiogroup" aria-label="Window">${SLOTS.map((s, i) => `<button type="button" class="pillbtn ${i === 1 ? 'is-on' : ''}" data-nslot="${s}" role="radio" aria-checked="${i === 1}">${s}</button>`).join('')}</div><button class="btn btn--primary btn--sm" type="button" id="saveTime">Save new time</button></div>` : ''}
          </section>

          <section class="trk__card" aria-labelledby="tlH"><h2 id="tlH">Order history</h2>
            <ol class="tline">${events(o).map(e => `<li><span class="tline__dot ${e.note ? 'is-note' : ''}"></span><div><b>${esc(e.title)}</b>${e.text ? `<p>${esc(e.text)}</p>` : ''}<small>${fmtDT(e.ts)}</small></div></li>`).join('')}</ol>
          </section>

          ${k !== 'delivered' && !gone ? `<details class="demo"><summary>Demo controls</summary><p>Move this order through its stages to see every state of the design. (Not part of the real product.)</p><button class="btn btn--outline btn--sm" type="button" id="advance">Advance to next stage</button></details>` : ''}
        </div>

        <aside class="trk__side" aria-label="Help with this order">
          <div class="helpbox">
            <h2>Need help with this order?</h2>
            <p class="helpbox__sub">Talk to a real person — you won’t be sent through a bot first.</p>
            ${talkBtn(o)}
            <a class="btn btn--outline btn--block" href="help.html?order=${encodeURIComponent(o.id)}#callback">${ICO.phone}Request a call back</a>
            <ul class="helpbox__links">
              ${cancellable ? `<li><a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=cancel">Cancel items <small>Free until packed</small></a></li>` : ''}
              ${onWay ? `<li><a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=refuse">Refuse delivery <small>Send it back free</small></a></li>` : ''}
              ${returnable ? `<li><a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return">Return or replace <small>Until ${fmtD(returnBy(o))}</small></a></li>` : ''}
              ${!gone && k !== 'delivered' ? `<li><a href="help.html?order=${encodeURIComponent(o.id)}&topic=late&chat=1">Delivery is late</a></li>` : ''}
              ${k === 'delivered' ? `<li><a href="help.html?order=${encodeURIComponent(o.id)}&topic=missing&chat=1">Marked delivered, not received</a></li>` : ''}
              <li><a href="help.html?order=${encodeURIComponent(o.id)}#faq">Common questions</a></li>
            </ul>
            ${myTickets.length ? `<div class="helpbox__cases"><h3>Your requests</h3>${myTickets.slice(0, 2).map(ticketHTML).join('')}</div>` : ''}
          </div>
        </aside>
      </div>
      <div class="stickbar"><span>Questions about this order?</span>${talkBtn(o, 'btn btn--primary btn--sm')}</div>`;
    };
    mount.addEventListener('click', e => {
      const pb = e.target.closest('[data-panel]');
      if (pb) { panel = panel === pb.dataset.panel ? '' : pb.dataset.panel; $$('.tpanel', mount).forEach(x => x.hidden = x.dataset.p !== panel); return; }
      const dy = e.target.closest('[data-nday]'); if (dy) { $$('[data-nday]', mount).forEach(b => { b.classList.toggle('is-on', b === dy); b.setAttribute('aria-checked', String(b === dy)); }); return; }
      const sl = e.target.closest('[data-nslot]'); if (sl) { $$('[data-nslot]', mount).forEach(b => { b.classList.toggle('is-on', b === sl); b.setAttribute('aria-checked', String(b === sl)); }); return; }
      if (e.target.closest('#saveAddr')) {
        const v = ($('input[name=newaddr]:checked', mount) || {}).value, x = ls.get('addr', []).find(y => y.id === v);
        if (x) { const n = getOrder(oid); n.address = { name: x.name, line: x.line, city: x.city, pin: x.pin, phone: x.phone, type: x.type }; log(n, 'Delivery address updated'); putOrder(n); A.toast('Delivery address updated'); }
        panel = ''; draw(); return;
      }
      if (e.target.closest('#saveTime')) {
        const d = $('[data-nday].is-on', mount), s = $('[data-nslot].is-on', mount), n = getOrder(oid);
        if (d && s) { n.eta = +d.dataset.nday; n.delivery = { ...n.delivery, type: 'Scheduled', slot: s.dataset.nslot }; log(n, `Delivery rescheduled to ${fmtDW(n.eta)}, ${s.dataset.nslot}`); putOrder(n); A.toast('Delivery time updated'); }
        panel = ''; draw(); return;
      }
      if (e.target.closest('#advance')) {
        const n = getOrder(oid), next = STAGES.find(([sk]) => !n.times[sk]); if (next) { n.times[next[0]] = Date.now(); putOrder(n); A.toast(`Stage: ${next[1]}`); } draw(); return;
      }
      const dm = e.target.closest('[data-demo]'); if (dm) A.toast(dm.dataset.demo, 3600);
    });
    draw();
  };

  /* ==========================================================
     CANCEL / RETURN / REFUSE   (one calm, honest flow)
     ========================================================== */
  PG.cancel = a => {
    A = a; if (!gate()) return; seed();
    const mount = $('#flowPage'); document.title = 'Cancel or return — Amazon.in Redesign Concept';
    let o = getOrder(qs('order') || ''); const mode0 = qs('mode') || 'cancel';
    if (!o) { mount.innerHTML = `<div class="flowempty"><div class="flowempty__art">${ICO.box}</div><h1>We couldn’t find that order</h1><a class="btn btn--primary" href="account.html#orders">Your orders</a></div>`; return; }
    const oid = o.id, k = stageKey(o), tl = `track.html?order=${encodeURIComponent(oid)}`;
    let mode = mode0;
    if (mode0 === 'return' && ['shipped', 'out'].includes(k)) mode = 'refuse';
    const verb = { cancel: 'Cancel', return: 'Return', refuse: 'Refuse delivery of' }[mode];
    const REASONS = {
      cancel: ['I ordered it by mistake', 'I found a better price elsewhere', 'Delivery is taking too long', 'I want a different size, colour or model', 'I need to change the address or payment', 'Another reason'],
      return: ['It arrived damaged', 'Wrong item delivered', 'Not as described', 'It doesn’t suit me or fit', 'I found a better price', 'I changed my mind', 'Another reason'],
      refuse: ['I no longer need it', 'The package looks damaged', 'I ordered it by mistake', 'Another reason']
    };
    const fixable = r => /damaged|Wrong item|Not as described/.test(r);
    const st = { step: 1, sel: new Set(), reason: '', note: '', dest: 'wallet', resolution: 'refund', day: 0, slot: SLOTS[1], done: null };
    const pre = qs('item'); const act0 = o.items.filter(i => i.state === 'active');
    (pre && act0.find(i => i.id === pre) ? [pre] : act0.map(i => i.id)).forEach(id => st.sel.add(id));

    const blocked = () => {
      const gone = allGone(o);
      let h, body;
      if (gone) { h = 'This order is already cancelled'; body = `<p>Nothing else to do — your refund details are on the order page.</p><a class="btn btn--primary" href="${tl}">View order</a>`; }
      else if (mode0 === 'cancel' && ['shipped', 'out'].includes(k)) { h = 'This order has already left our warehouse'; body = `<p>It can’t be cancelled now — but you don’t have to keep it. When it arrives you can <b>refuse it at the door</b> and we’ll refund you in full, free of charge.</p>
        <div class="choice"><a class="btn btn--primary" href="cancel.html?order=${encodeURIComponent(oid)}&mode=refuse">Refuse delivery when it arrives</a>${talkBtn(o, 'btn btn--outline')}</div>`; }
      else if (k === 'delivered' && !canReturn(o)) { h = mode0 === 'cancel' ? 'This order has been delivered' : 'The return window has closed'; body = `<p>${mode0 === 'cancel' ? 'Delivered orders can’t be cancelled.' : `The 10-day return window ended on ${fmtDW(returnBy(o))}.`} If something is wrong with the item, a person can still look at it.</p><div class="choice">${talkBtn(o, 'btn btn--primary')}<a class="btn btn--outline" href="${tl}">Back to order</a></div>`; }
      else if (mode0 === 'cancel' && k === 'delivered') { h = 'This order has been delivered'; body = `<p>Delivered orders can’t be cancelled, but you can return items within 10 days.</p><div class="choice"><a class="btn btn--primary" href="cancel.html?order=${encodeURIComponent(oid)}&mode=return">Start a return</a><a class="btn btn--outline" href="${tl}">Back to order</a></div>`; }
      else if ((mode === 'return') && !['delivered'].includes(k)) { h = 'You can return this once it arrives'; body = `<p>Your order hasn’t been delivered yet. Until it’s packed you can cancel it for free; after that you can refuse it at the door.</p><a class="btn btn--primary" href="${tl}">Back to order</a>`; }
      else return false;
      mount.innerHTML = `${backLink(tl, 'Back to order')}<div class="cx cx--block"><h1>${h}</h1>${body}</div>`;
      return true;
    };
    if (blocked()) return;

    const sel = () => o.items.filter(i => st.sel.has(i.id) && i.state === 'active');
    const remaining = () => o.items.filter(i => i.state === 'active' && !st.sel.has(i.id)).length;
    const amount = () => subtotal(o, sel()) + (mode === 'cancel' && !remaining() ? (o.fee || 0) : 0);
    const noPay = () => mode !== 'return' && o.pay === 'Cash on delivery';
    const srcLbl = () => `Original payment (${o.pay})`;
    const stepper = n => `<ol class="cxsteps" aria-label="Progress">${['Choose items', 'Tell us why', 'Review'].map((l, i) => `<li class="${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}"><span>${i + 1 < n ? ICO.check : i + 1}</span>${l}</li>`).join('')}</ol>`;

    const draw = () => {
      if (st.done) return drawDone();
      o = getOrder(oid);
      const head = `${backLink(tl, 'Back to order')}<header class="cx__head"><h1>${verb} ${mode === 'cancel' ? 'items' : 'your items'}</h1><p>Order ${esc(oid)} · ${etaText(o)}</p></header>${stepper(st.step)}`;
      let body = '';
      if (st.step === 1) {
        body = `<section class="cx__card"><h2>Which items?</h2>
          ${mode === 'cancel' ? `<p class="cx__note">${ICO.check} <b>Free cancellation</b> — no fees, no forms. ${k === 'packed' ? 'It’s packed but hasn’t shipped, so we’ll stop it before it leaves.' : ''}</p>` : ''}
          ${mode === 'refuse' ? `<p class="cx__note">Hand the unopened package back to the delivery partner. We refund you in full once it reaches us — no pickup needed.</p>` : ''}
          ${mode === 'return' ? `<p class="cx__note">Free pickup from your door. Return window: until ${fmtDW(returnBy(o))}.</p>` : ''}
          <ul class="pick">${o.items.filter(i => i.state === 'active').map(i => { const p = prod(i.id); return `<li><label class="pickrow ${st.sel.has(i.id) ? 'is-on' : ''}"><input type="checkbox" value="${i.id}" ${st.sel.has(i.id) ? 'checked' : ''}>${thumb(p, 64)}<span><b>${esc(p.brand)} ${esc(p.name)}</b><small>Qty ${i.qty}</small></span><strong>${inr(i.price * i.qty)}</strong></label></li>`; }).join('')}</ul>
          ${act0.length > 1 ? `<button class="link-btn" type="button" id="selAll">${st.sel.size === act0.length ? 'Clear selection' : 'Select all items'}</button>` : ''}
          <div class="cx__acts"><button class="btn btn--primary" type="button" id="next1" ${st.sel.size ? '' : 'disabled'}>Continue</button><a class="btn btn--outline" href="${tl}">Keep my order</a></div></section>`;
      } else if (st.step === 2) {
        const rs = REASONS[mode], sug = {
          'I need to change the address or payment': `<div class="sugg"><b>You don’t need to cancel for that.</b><p>You can change the delivery address while your order is being prepared.</p><a class="btn btn--outline btn--sm" href="${tl}#address">Change address instead</a></div>`,
          'Delivery is taking too long': `<div class="sugg"><b>${etaText(o)}</b><p>Want a person to check on it? We’ll look at it right now.</p>${talkBtn(o, 'btn btn--outline btn--sm')}</div>`,
          'I want a different size, colour or model': `<div class="sugg"><b>Cancel and reorder in a few taps.</b><p>Cancel now, then pick the version you want. You won’t be charged for the cancelled one.</p></div>`
        };
        body = `<section class="cx__card"><h2>Why are you ${mode === 'cancel' ? 'cancelling' : mode === 'refuse' ? 'refusing it' : 'returning it'}?</h2>
          <p class="cx__note">Your answer helps us improve — it never changes whether you can ${mode === 'cancel' ? 'cancel' : 'return'}.</p>
          <div class="radios" role="radiogroup" aria-label="Reason">${rs.map(r => `<label class="radio ${st.reason === r ? 'is-on' : ''}"><input type="radio" name="reason" value="${esc(r)}" ${st.reason === r ? 'checked' : ''}><span>${esc(r)}</span></label>`).join('')}</div>
          <p class="field__err" id="reason-err" role="alert"></p>
          ${sug[st.reason] || ''}
          ${mode === 'return' && fixable(st.reason) ? `<div class="field"><label>What would you like?</label><div class="seg" role="radiogroup"><label><input type="radio" name="res" value="refund" ${st.resolution === 'refund' ? 'checked' : ''}><span>Refund</span></label><label><input type="radio" name="res" value="replace" ${st.resolution === 'replace' ? 'checked' : ''}><span>Free replacement</span></label></div></div>` : ''}
          ${mode === 'return' ? `<div class="field"><label>Pickup day</label><div class="chips" role="radiogroup">${[1, 2, 3].map(d => `<button type="button" class="pillbtn ${st.day === d - 1 ? 'is-on' : ''}" data-pday="${d - 1}" role="radio" aria-checked="${st.day === d - 1}">${fmtDW(Date.now() + d * DAY)}</button>`).join('')}</div><div class="chips" role="radiogroup" aria-label="Pickup window">${SLOTS.map(s => `<button type="button" class="pillbtn ${st.slot === s ? 'is-on' : ''}" data-pslot="${s}" role="radio" aria-checked="${st.slot === s}">${s}</button>`).join('')}</div><small class="field__hint">From ${esc(o.address.line)}, ${esc(o.address.city)} ${esc(o.address.pin)}</small></div>` : ''}
          <div class="field"><label for="note">Anything else we should know? <span class="opt-t">(optional)</span></label><textarea id="note" rows="3" maxlength="400">${esc(st.note)}</textarea></div>
          <div class="cx__acts"><button class="btn btn--primary" type="button" id="next2">Continue</button><button class="btn btn--outline" type="button" id="back1">Back</button></div></section>`;
      } else {
        const amt = amount(), list = sel();
        body = `<section class="cx__card"><h2>Review and confirm</h2>
          <ul class="mini mini--lg">${list.map(i => { const p = prod(i.id); return `<li>${thumb(p, 56)}<span><b>${esc(p.brand)} ${esc(p.name)}</b><br><small>Qty ${i.qty}</small></span><b>${inr(i.price * i.qty)}</b></li>`; }).join('')}</ul>
          <div class="rv3"><div><small>Reason</small><p>${esc(st.reason)}</p></div>${mode === 'return' && st.resolution === 'replace' ? '<div><small>You asked for</small><p>A free replacement</p></div>' : ''}${mode === 'return' ? `<div><small>Pickup</small><p>${fmtDW(Date.now() + (st.day + 1) * DAY)}, ${st.slot}</p></div>` : ''}</div>
          ${(noPay() || (mode === 'return' && st.resolution === 'replace')) ? `<div class="refbox"><b>${noPay() ? 'Nothing to refund' : 'No refund — we’ll send a replacement'}</b><p>${noPay() ? 'You chose cash on delivery, so no payment was taken for this order.' : 'We’ll arrange your replacement after the pickup.'}</p></div>` : `
          <div class="refbox"><div class="refbox__row"><span>Items</span><b>${inr(subtotal(o, list))}</b></div>${mode === 'cancel' && !remaining() && o.fee ? `<div class="refbox__row"><span>Delivery fee</span><b>${inr(o.fee)}</b></div>` : ''}<div class="refbox__row refbox__row--t"><span>You’ll get back</span><b>${inr(amt)}</b></div></div>
          <h3 class="h3">Where should the money go?</h3>
          <div class="radios" role="radiogroup" aria-label="Refund destination">
            <label class="radio ${st.dest === 'wallet' ? 'is-on' : ''}"><input type="radio" name="dest" value="wallet" ${st.dest === 'wallet' ? 'checked' : ''}><span><b>Amazon Pay balance — instantly</b>${mode === 'cancel' ? '<br>Ready to use right away' : '<br>Credited right after pickup'}</span></label>
            <label class="radio ${st.dest === 'source' ? 'is-on' : ''}"><input type="radio" name="dest" value="source" ${st.dest === 'source' ? 'checked' : ''}><span><b>${esc(srcLbl())}</b><br>${mode === 'cancel' ? '1–3 working days' : '3–5 working days after pickup'}</span></label>
          </div>`}
          <div class="cx__acts cx__acts--eq"><button class="btn btn--danger" type="button" id="confirm">${mode === 'cancel' ? `Cancel ${list.length > 1 ? list.length + ' items' : 'item'}` : mode === 'refuse' ? 'Confirm — I’ll refuse delivery' : 'Confirm return'}</button><a class="btn btn--outline" href="${tl}">Keep my order</a></div>
          <p class="cx__fine">${mode === 'cancel' ? 'You’ll have 30 seconds to undo this after confirming.' : 'You can talk to a person at any point — <a href="help.html?order=' + encodeURIComponent(oid) + '&chat=1">start a chat</a>.'}</p></section>`;
      }
      mount.innerHTML = `<div class="cx">${head}${body}</div>`;
    };

    function confirm() {
      const n = getOrder(oid), list = sel(), amt = amount(), now = Date.now();
      list.forEach(i => { const it = n.items.find(x => x.id === i.id); it.state = mode === 'cancel' ? 'cancelled' : 'return_requested'; });
      let refund = null;
      if (!noPay() && !(mode === 'return' && st.resolution === 'replace') && amt > 0) {
        refund = { id: uid('RF-', 5), amount: amt, dest: st.dest, kind: mode === 'cancel' ? 'cancel' : 'return', ts: now, items: list.map(i => i.id),
          status: mode === 'cancel' ? (st.dest === 'wallet' ? 'credited' : 'initiated') : 'awaiting_pickup',
          eta: mode === 'cancel' ? refundEta(st.dest, now) : (st.dest === 'wallet' ? 'Instantly after pickup' : '3–5 working days after pickup') };
        n.refunds.push(refund);
      }
      if (mode !== 'cancel') n.returns.push({ id: uid('RT-', 5), items: list.map(i => i.id), reason: st.reason, resolution: st.resolution, mode, pickup: { ts: now + (st.day + 1) * DAY, slot: st.slot } });
      log(n, mode === 'cancel' ? `Cancelled ${list.length} item${list.length > 1 ? 's' : ''} — ${st.reason}` : mode === 'refuse' ? `Delivery refused for ${list.length} item${list.length > 1 ? 's' : ''}` : `Return requested for ${list.length} item${list.length > 1 ? 's' : ''}${st.resolution === 'replace' ? ' (replacement)' : ''}`);
      if (mode === 'cancel') n.undo = { until: now + 30000, ids: list.map(i => i.id), refundId: refund && refund.id };
      putOrder(n); st.done = { refund, list, amt, now }; draw();
    }
    function drawDone() {
      const { refund, list, amt, now } = st.done, undoable = mode === 'cancel';
      mount.innerHTML = `<div class="cx cx--done">
        <div class="done__badge" aria-hidden="true"><svg viewBox="0 0 52 52" width="64" height="64"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 27l8 8 14-17" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <h1>${mode === 'cancel' ? (list.length > 1 ? 'Items cancelled' : 'Item cancelled') : mode === 'refuse' ? 'Got it — you can refuse delivery' : 'Return booked'}</h1>
        <p class="done__lead">${mode === 'cancel' ? 'It won’t be shipped, and you won’t be charged.' : mode === 'refuse' ? 'When the package arrives, hand it back unopened. We’ll take it from there.' : `We’ll pick it up ${fmtDW(Date.now() + (st.day + 1) * DAY)}, ${esc(st.slot)}.`}</p>
        ${undoable ? `<div class="undo" id="undo" role="status"><span>Changed your mind?</span><b id="undoT">30</b><button class="btn btn--outline btn--sm" type="button" id="undoBtn">Undo</button></div>` : ''}
        <div class="done__card">${refund ? `<div><small>Refund</small><b>${inr(refund.amount)}</b></div><div><small>To</small><b>${refund.dest === 'wallet' ? 'Amazon Pay balance' : 'Original payment'}</b></div><div><small>${refund.status === 'credited' ? 'Status' : 'Expected'}</small><b>${refund.status === 'credited' ? 'Refunded ✓' : esc(refund.eta)}</b></div>` : `<div><small>Refund</small><b>${noPay() ? 'Nothing to refund' : 'Replacement on its way'}</b></div>`}</div>
        <ol class="next"><li><b>Right now</b>${mode === 'cancel' ? 'We stop the order and release the items.' : 'We’ve noted your request on the order.'}</li><li><b>${refund ? 'Your money' : 'Next'}</b>${refund ? (refund.status === 'credited' ? 'It’s already in your Amazon Pay balance.' : `We’ll send it to your original payment method — ${esc(refund.eta.toLowerCase())}.`) : 'We’ll keep you posted on the order page.'}</li><li><b>Anything wrong?</b>A person is one tap away — no bot first.</li></ol>
        <div class="done__acts"><a class="btn btn--primary" href="${tl}">Back to order</a>${talkBtn(getOrder(oid), 'btn btn--outline')}</div>
      </div>`;
      scrollTo({ top: 0 });
      if (undoable) {
        const t = $('#undoT'), end = now + 30000;
        const iv = setInterval(() => { const s = Math.ceil((end - Date.now()) / 1000); if (s <= 0) { clearInterval(iv); const u = $('#undo'); if (u) u.remove(); const n = getOrder(oid); delete n.undo; putOrder(n); } else if (t) t.textContent = s; }, 250);
        $('#undoBtn').addEventListener('click', () => {
          clearInterval(iv); const n = getOrder(oid);
          if (n.undo && Date.now() < n.undo.until) {
            n.undo.ids.forEach(id => { const it = n.items.find(x => x.id === id); if (it) it.state = 'active'; });
            n.refunds = n.refunds.filter(r => r.id !== n.undo.refundId); log(n, 'Cancellation undone — order restored'); delete n.undo; putOrder(n);
            A.toast('Cancellation undone — your order is back'); setTimeout(() => location.href = tl, 700);
          } else A.toast('Sorry, the undo window has passed.');
        });
      }
    }

    mount.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('#selAll')) { st.sel = st.sel.size === act0.length ? new Set() : new Set(act0.map(i => i.id)); draw(); return; }
      if (t.closest('#next1')) { st.step = 2; draw(); return; }
      if (t.closest('#back1')) { st.note = ($('#note') || {}).value || st.note; st.step = 1; draw(); return; }
      if (t.closest('#next2')) { st.note = ($('#note') || {}).value || ''; if (!st.reason) { setErr('reason', 'Please pick the closest reason.'); return; } st.step = 3; draw(); return; }
      if (t.closest('[data-pday]')) { st.note = ($('#note') || {}).value || ''; st.day = +t.closest('[data-pday]').dataset.pday; draw(); return; }
      if (t.closest('[data-pslot]')) { st.note = ($('#note') || {}).value || ''; st.slot = t.closest('[data-pslot]').dataset.pslot; draw(); return; }
      if (t.closest('#confirm')) confirm();
    });
    mount.addEventListener('change', e => {
      const n = e.target.name;
      if (e.target.type === 'checkbox') { e.target.checked ? st.sel.add(e.target.value) : st.sel.delete(e.target.value); draw(); }
      if (n === 'reason') { st.note = ($('#note') || {}).value || ''; st.reason = e.target.value; if (!fixable(st.reason)) st.resolution = 'refund'; draw(); }
      if (n === 'res') st.resolution = e.target.value;
      if (n === 'dest') { st.dest = e.target.value; draw(); }
    });
    draw();
  };

  /* ==========================================================
     HELP CENTRE  — a person first, not a bot
     ========================================================== */
  PG.help = a => {
    A = a; seed(); const mount = $('#flowPage'); document.title = 'Help centre — Amazon.in Redesign Concept';
    const u = A.getUser(), orders = u ? loadOrders() : [];
    let selId = qs('order') || ''; if (selId && !orders.find(o => o.id === selId)) selId = '';
    const topics = [['cancel', 'Cancel or change an order'], ['late', 'My delivery is late'], ['missing', 'Marked delivered, not received'], ['return', 'Return or replace an item'], ['refund', 'Refund status'], ['other', 'Something else']];
    const topicName = k => (topics.find(t => t[0] === k) || topics[5])[1];
    const refunds = orders.flatMap(o => o.refunds.map(r => ({ o, r })));
    const retOrders = orders.filter(canReturn);
    mount.innerHTML = `
    <div class="flow help">
      <header class="help__hero"><span class="eyebrow">Help centre</span><h1>Talk to a person, not a bot.</h1><p>Pick how you’d like to reach us. Whatever you choose, your case follows you — you’ll never have to explain it twice.</p>
        <ul class="promise"><li>${ICO.check}Human first — one tap, no menus to get through</li><li>${ICO.check}One case number across chat, call and email</li><li>${ICO.check}You see exactly who has your case and what happens next</li></ul></header>

      <section class="help__ctx" aria-label="What is this about?">
        <div class="field"><label for="hOrder">Which order is this about?</label><div class="field__row"><select id="hOrder"><option value="">Not about a specific order</option>${orders.map(o => `<option value="${esc(o.id)}" ${o.id === selId ? 'selected' : ''}>${esc(o.id)} — ${esc(prod(o.items[0].id).brand + ' ' + prod(o.items[0].id).name)}${o.items.length > 1 ? ` + ${o.items.length - 1} more` : ''}</option>`).join('')}</select></div>${u ? '' : '<small class="field__hint"><a href="login.html?next=help.html">Sign in</a> to pick one of your orders.</small>'}</div>
        <div class="field"><label for="hTopic">What do you need help with?</label><div class="field__row"><select id="hTopic">${topics.map(([k, l]) => `<option value="${k}" ${k === (qs('topic') || 'other') ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
      </section>

      <section class="channels" aria-label="Ways to reach us">
        <article class="chan chan--main"><span class="chan__ic">${ICO.chat}</span><h2>Chat with a person</h2><p>A real agent, usually within a couple of minutes. Chat can’t be handed to a bot.</p><small class="chan__sub">Typical wait: about 2 minutes (concept)</small><button class="btn btn--primary" type="button" id="startChat">Start chat</button></article>
        <article class="chan"><span class="chan__ic">${ICO.phone}</span><h2>We’ll call you</h2><p>Choose a time and language. No hold music — we call you.</p><a class="btn btn--outline" href="#callback" id="goCb">Request a call back</a></article>
        <article class="chan"><span class="chan__ic">${ICO.box}</span><h2>Quick self-service</h2><p>Cancel, return or track in two taps — each screen has a person one tap away.</p><a class="btn btn--outline" href="account.html#orders">Your orders</a></article>
      </section>

      <section class="chatwrap" id="chat" hidden aria-label="Chat with a person">
        <header><div class="avatar" aria-hidden="true">PS</div><div><b>Priya · Customer care</b><small id="chatSub">Connecting you to a person…</small></div><button class="btn btn--outline btn--sm" type="button" id="endChat">End chat</button></header>
        <p class="chatwrap__note">Concept demo — the agent is a scripted persona and nothing here is sent anywhere.</p>
        <div class="chatlog" id="chatLog" role="log" aria-live="polite"></div>
        <div class="chatq" id="chatQ"></div>
        <form class="chatin" id="chatForm" autocomplete="off"><label class="sr-only" for="chatMsg">Message</label><input id="chatMsg" type="text" placeholder="Type your message…" maxlength="300"><button class="btn btn--primary" type="submit">Send</button></form>
      </section>

      <div class="help__cols">
        <section class="help__card" id="callback" aria-labelledby="cbH">
          <h2 id="cbH">Request a call back</h2>
          <form id="cbForm" novalidate>
            ${fld('cbPhone', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit number"')}
            <div class="field"><label for="cbSlot">When should we call?</label><div class="field__row"><select id="cbSlot"><option>As soon as possible (about 10 minutes)</option><option>Today, 4 pm – 6 pm</option><option>Today, 6 pm – 8 pm</option><option>Tomorrow, 10 am – 12 pm</option></select></div></div>
            <div class="field"><label for="cbLang">Language</label><div class="field__row"><select id="cbLang"><option>English</option><option>हिन्दी</option><option>मराठी</option><option>ಕನ್ನಡ</option><option>தமிழ்</option><option>తెలుగు</option></select></div></div>
            <button class="btn btn--primary" type="submit">Request call back</button>
          </form>
          <div id="cbDone"></div>
        </section>
        <section class="help__card" aria-labelledby="myH"><h2 id="myH">Your requests</h2><div id="myTickets"></div></section>
      </div>

      <section class="help__card" id="returns" aria-labelledby="rtH">
        <h2 id="rtH">Returns and refunds</h2>
        ${!u ? `<p>Sign in to see your returns and refunds. <a href="login.html?next=help.html">Sign in</a></p>` : `
        <div class="help__cols help__cols--in">
          <div><h3 class="h3">Ready to return</h3>${retOrders.length ? `<ul class="plain">${retOrders.map(o => `<li><span><b>${esc(o.id)}</b><small>Return until ${fmtD(returnBy(o))}</small></span><a class="btn btn--outline btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return">Return or replace</a></li>`).join('')}</ul>` : '<p class="muted">Nothing to return right now.</p>'}</div>
          <div><h3 class="h3">Refunds</h3>${refunds.length ? `<ul class="plain">${refunds.map(({ o, r }) => `<li><span><b>${inr(r.amount)}</b><small>${esc(o.id)} · ${esc(r.eta)}</small></span><span class="stchip stchip--${r.status === 'credited' ? 'done' : 'info'}">${r.status === 'credited' ? 'Refunded' : 'On its way'}</span></li>`).join('')}</ul>` : '<p class="muted">No refunds yet.</p>'}</div>
        </div>`}
      </section>

      <section class="help__card" id="faq" aria-labelledby="fqH"><h2 id="fqH">Common questions</h2>
        ${[['How do I cancel an order?', 'Open the order and tap “Cancel items”. Until your order is packed it’s free, instant and takes one tap. You can cancel just one item from a multi-item order, and you get 30 seconds to undo.'],
          ['What if it has already shipped?', 'It can’t be cancelled once it has left the warehouse, but you can refuse delivery at the door, or return it for free once it arrives. You’ll be refunded in full either way.'],
          ['How fast are refunds?', 'Refunds to your Amazon Pay balance are instant. Refunds to your original payment method take 1–3 working days for cancellations and 3–5 working days after pickup for returns.'],
          ['How long do I have to return something?', 'Most items can be returned within 10 days of delivery. The order page always shows the exact last day.'],
          ['Can I change the delivery address?', 'Yes — until the order ships. Open the order, then tap “Change address”.']].map(([q, an]) => `<details class="faq"><summary>${q}</summary><p>${an}</p></details>`).join('')}
      </section>
    </div>`;

    const orderSel = () => ($('#hOrder') || {}).value || '', topicSel = () => ($('#hTopic') || {}).value || 'other';
    const drawTickets = () => { const t = tickets(); $('#myTickets').innerHTML = t.length ? t.slice(0, 4).map(ticketHTML).join('') : '<p class="muted">No requests yet. When you start a chat or ask for a call, it shows up here with its progress.</p>'; };
    drawTickets();

    /* callback */
    $('#cbForm').addEventListener('submit', e => {
      e.preventDefault(); const ph = $('#cbPhone').value.replace(/[\s-]/g, '');
      if (!setErr('cbPhone', /^(\+?91)?[6-9]\d{9}$/.test(ph) ? '' : 'Enter a valid 10-digit mobile number.')) return;
      const slot = $('#cbSlot').value, t = addTicket({ topic: topicName(topicSel()), orderId: orderSel(), channel: 'callback', slot: `${slot} · ${$('#cbLang').value}`, slotTs: Date.now() + 10 * MIN });
      $('#cbDone').innerHTML = `<div class="refbox"><b>You’re booked — case ${esc(t.id)}</b><p>We’ll call <b>${esc(ph.slice(-10))}</b>: ${esc(slot.toLowerCase())}. The agent will already know what this is about.</p></div>`;
      $('#cbForm').hidden = true; drawTickets(); A.toast('Call back requested');
    });

    /* chat (scripted demo) */
    const chat = $('#chat'), logEl = $('#chatLog'); let ticket = null, typing = null;
    const say = (who, html) => { const d = document.createElement('div'); d.className = 'msg msg--' + who; d.innerHTML = html; logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight; };
    const agent = (html, delay = 900) => { typing = document.createElement('div'); typing.className = 'msg msg--agent msg--typing'; typing.innerHTML = '<span></span><span></span><span></span>'; logEl.appendChild(typing); logEl.scrollTop = logEl.scrollHeight; setTimeout(() => { if (typing) typing.remove(); say('agent', html); }, delay); };
    const curOrder = () => orders.find(o => o.id === orderSel());
    const quick = () => { $('#chatQ').innerHTML = ['Where is my order?', 'Cancel an item', 'Refund status', 'Request a call back'].map(q => `<button type="button" class="pillbtn" data-q="${q}">${q}</button>`).join(''); };
    function reply(msg) {
      const m = msg.toLowerCase(), o = curOrder();
      if (/call back|callback|call me|phone/.test(m)) return agent(`Of course. Use the form below and tell us when — I’ll make sure the agent already has your case ${ticket.id}. <a href="#callback">Go to call back</a>`);
      if (/cancel/.test(m)) return agent(!o ? 'I can help with that. Which order is it — pick one above and I’ll take a look.' : canCancel(o) ? `Order ${esc(o.id)} hasn’t shipped, so cancelling is free and instant. <a class="btn btn--primary btn--sm" href="cancel.html?order=${encodeURIComponent(o.id)}&mode=cancel">Cancel items</a>` : `Order ${esc(o.id)} is already ${esc(status(o).label.toLowerCase())}, so it can’t be cancelled. You can refuse or return it for a full refund: <a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return">start here</a>.`);
      if (/refund|money/.test(m)) return agent(o && o.refunds.length ? `Your refund of ${inr(o.refunds[0].amount)} for ${esc(o.id)}: ${esc(o.refunds[0].eta.toLowerCase())}.` : 'Refunds to Amazon Pay balance are instant. To your original payment they take 1–3 working days for cancellations and 3–5 working days after pickup for returns.');
      if (/where|late|delay|track|deliver|arriv/.test(m)) return agent(o ? `Order ${esc(o.id)}: <b>${esc(etaText(o))}</b>. I’ve flagged it to the delivery team on case ${ticket.id}. <a href="track.html?order=${encodeURIComponent(o.id)}">Open tracking</a>` : 'Pick the order above and I’ll look it up straight away.');
      if (/damag|broken|wrong|defect|not working/.test(m)) return agent(`I’m sorry about that. You can return it for a refund or a free replacement — ${o ? `<a href="cancel.html?order=${encodeURIComponent(o.id)}&mode=return">start the return</a>` : 'pick the order above and I’ll take you there'}.`);
      if (/address/.test(m)) return agent(`Until the order ships you can change the address yourself — ${o ? `<a href="track.html?order=${encodeURIComponent(o.id)}#address">change it here</a>` : 'pick the order above'}.`);
      return agent(`Thanks — I’ve added that to case ${ticket.id}. A specialist will reply within 2 hours, and you’ll see updates under “Your requests”. Anything else I can do now?`);
    }
    function openChat() {
      if (chat.hidden) {
        chat.hidden = false; logEl.innerHTML = ''; quick();
        ticket = addTicket({ topic: topicName(topicSel()), orderId: orderSel(), channel: 'chat' }); drawTickets();
        const first = u ? u.name.split(' ')[0] : 'there', o = curOrder();
        say('sys', `Case ${esc(ticket.id)} opened`);
        setTimeout(() => { $('#chatSub').textContent = 'Online · usually replies in under a minute'; agent(`Hi ${esc(first)}, I’m Priya from customer care. ${o ? `I can see order <b>${esc(o.id)}</b> — it’s <b>${esc(status(o).label.toLowerCase())}</b>. ` : ''}What can I help with?`, 700); }, 900);
      }
      chat.scrollIntoView({ behavior: A.reduceMotion ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => $('#chatMsg').focus({ preventScroll: true }), 400);
    }
    $('#startChat').addEventListener('click', openChat);
    $('#endChat').addEventListener('click', () => { chat.hidden = true; A.toast(`Chat ended — case ${ticket ? ticket.id : ''} stays open`); });
    $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatMsg').value.trim(); if (!v || !ticket) return; say('me', esc(v)); $('#chatMsg').value = ''; reply(v); });
    $('#chatQ').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b && ticket) { say('me', esc(b.dataset.q)); reply(b.dataset.q); } });
    if (qs('chat') === '1') openChat();
    if (qs('topic') && !qs('chat')) $('#hTopic').value = qs('topic');
  };
})();