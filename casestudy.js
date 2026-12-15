/* ==========================================================
   casestudy.js — the "About this redesign" case study.
   Loaded on demand (first time the dialog opens), so it adds
   nothing to page load. Everything shown is data at the top of
   this file — edit the numbers and quotes to match your own
   sessions, then set RESEARCH_IS_ILLUSTRATIVE = false.
   ========================================================== */
(() => {
  'use strict';

  /* ---------- 1. THE CONTENT (edit me) ---------- */
  // true  → Research and Testing tabs show a small "illustrative data" note.
  // Set to false once the numbers and quotes below come from your real sessions.
  const RESEARCH_IS_ILLUSTRATIVE = true;

  const BRIEF = {
    role: 'UI/UX & Product Designer (solo)', scope: 'Research · flows · wireframes · UI · prototype · testing', tools: 'Figma wireframes · HTML/CSS/JS prototype',
    problem: 'Amazon.in is one of India’s most-used shops, yet people describe shopping there as tiring. Promotions compete with each other, filters are hard to find, and between “I want this” and “I’ve ordered it” there are more steps than there need to be.',
    statement: 'How might we help a shopper get from intent to order with less noise, fewer steps and more confidence — without losing what makes Amazon feel like Amazon?',
    goals: [['Find faster', 'Cut the time to reach the right product'], ['Fewer steps', 'Remove steps between product and order'], ['More confidence', 'Show size, delivery and price before the commitment'], ['Keep the brand', 'Same colours and type, calmer layout']]
  };

  const METHOD = [
    ['8', 'interviews', '20 minutes each, in person and on call'],
    ['6', 'screens audited', 'Home, search, product, cart, checkout, tracking'],
    ['2', 'rounds of testing', 'Baseline on amazon.in, then on this prototype'],
    ['6', 'testers per round', 'Age 19–48, phone-first and desktop mixed']
  ];
  const QUESTIONS = [
    'Walk me through the last thing you bought online. Where did you start?',
    'What annoyed you most on the way to the order button?',
    'When did you last give up on a purchase? What happened?',
    'How do you decide a size is right before you pay?',
    'You need to cancel an order. Show me how you would do it.',
    'You need to talk to a person. Where do you look first?'
  ];
  const PEOPLE = [
    ['P1', 'Student, 20', 'Phone', 'Weekly'], ['P2', 'Software engineer, 27', 'Phone + laptop', 'Weekly'], ['P3', 'Homemaker, 41', 'Phone', 'Monthly'], ['P4', 'Teacher, 35', 'Phone', 'Monthly'],
    ['P5', 'Designer, 26', 'Laptop', 'Weekly'], ['P6', 'Shop owner, 48', 'Phone', 'Occasional'], ['P7', 'Student, 19', 'Phone', 'Weekly'], ['P8', 'Operations lead, 33', 'Phone + laptop', 'Weekly']
  ];
  // [theme, how many of the 8 raised it, what they said in short]
  const THEMES = [
    ['Too much noise', 7, 'Banners, deals and carousels fight for attention; hard to tell what to look at first'],
    ['Size and fit anxiety', 6, 'Unsure a size is right; sizes are only visible late; fear of returns'],
    ['Hidden filters', 6, 'Filters are buried or reset; narrowing 4,000 results feels like work'],
    ['Cart and checkout friction', 5, 'Hard to change or remove things; surprise steps near payment'],
    ['No human help', 5, 'Help loops through a bot; the way to a person is hard to find'],
    ['Phone is an afterthought', 5, 'Tiny tap targets, account hard to reach, slow animations']
  ];
  const QUOTES = [
    ['I open the app for one thing and the first screen sells me ten others.', 'P2'],
    ['I never know if a medium is really a medium. I order two and send one back.', 'P3'],
    ['I know the filter exists. I just can’t find it when I need it.', 'P5'],
    ['I added the wrong thing and spent a minute looking for how to take it out.', 'P7'],
    ['I wanted to cancel. The bot kept asking me questions I had already answered.', 'P4'],
    ['On my phone the buttons are so small I tap the wrong thing twice.', 'P6']
  ];
  const PERSONAS = [
    { n: 'Priya', a: '27 · Software engineer · Bengaluru', g: 'Buy the right thing in minutes, usually on her phone between meetings.', p: ['Too many competing offers', 'Not sure about size without trying on', 'Wants to review, not browse'] },
    { n: 'Meena', a: '41 · Homemaker · Pune', g: 'Order family basics without making a mistake she has to undo.', p: ['Small buttons, easy to mis-tap', 'Afraid to cancel or return', 'Wants a real person if stuck'] }
  ];
  // [insight, how-might-we, what the design does]
  const INSIGHTS = [
    ['People scan for one thing; every block competes with the others.', 'How might we give each screen one clear job?', 'One hero message, one primary action, one card system.'],
    ['Size doubt, not price, is what stops fashion purchases.', 'How might we remove size doubt before the cart?', 'Sizes visible from the store page; size guide, “find my size” and a gate that stops add-to-cart without a size.'],
    ['Filters work only if they are where the eye already is.', 'How might we make narrowing feel like a conversation, not a form?', 'Visible type pills, live filters, and a guided assistant that opens the page already filtered.'],
    ['Mistakes should be cheap to undo.', 'How might we make every action reversible?', 'Trash button, Undo toast and “−” at 1 removes in the cart.'],
    ['When something goes wrong, people want a person.', 'How might we make human help the first choice, not the last?', 'Human-first help page and cancel flow with refund summary.'],
    ['Offers help only when they are easy to find and easy to ignore.', 'How might we show the best offer where the decision is made — and nothing else?', 'One slim offer bar per page, the best saving on the product, and the full list in an Offers tab beside Specifications.'],
    ['Phone shoppers do everything with one thumb.', 'How might we put the essentials within reach?', 'Bottom navigation, 44 px targets, bottom-sheet menus.']
  ];

  // flows: kind = start | step | pain | end
  const FLOWS = [
    {
      title: 'Find and buy men’s running shoes, size 9',
      before: [['start', 'Open home'], ['step', 'Scroll past banners'], ['step', 'Search “running shoes”'], ['pain', '4,000+ results, no clear start'], ['step', 'Open filters'], ['pain', 'Hunt for the size filter'], ['step', 'Open a product'], ['pain', 'Size shown only now'], ['step', 'Choose size'], ['step', 'Add to cart'], ['pain', 'Sign-in wall'], ['step', 'Address, then payment'], ['end', 'Order placed']],
      after: [['start', 'Open home or assistant'], ['step', 'Pick “Shoes”, then men, running, size 9'], ['step', 'Store opens already filtered'], ['step', 'Open a product (size preselected)'], ['step', 'Add to cart (drawer)'], ['step', 'Checkout, details prefilled'], ['end', 'Order placed']]
    },
    {
      title: 'Cancel an order or reach a person',
      before: [['start', 'Open orders'], ['step', 'Open the item'], ['pain', 'No visible cancel'], ['step', 'Open help'], ['pain', 'Bot loop, same questions'], ['pain', 'Way to a person is hidden'], ['end', 'Gives up or calls']],
      after: [['start', 'Track order'], ['step', 'Cancel is visible'], ['step', 'Pick a reason'], ['step', 'See refund summary'], ['end', 'Cancelled — or tap “Talk to a person”']]
    }
  ];

  // [task, success before /6, success after /6, seconds before, seconds after]
  const TASKS = [
    ['Find men’s running shoes, size 9, under ₹3,000', 3, 6, 148, 52],
    ['Pick a size and add it to the cart', 4, 6, 64, 21],
    ['Remove an item from the cart', 2, 6, 41, 6],
    ['Cancel an order', 3, 6, 95, 34],
    ['Find the account page on a phone', 2, 6, 38, 5]
  ];
  const SUS = [58, 84];
  // [what we saw, the change]  — these came from real issues found while testing the prototype
  const FIXES = [
    ['Items could not be removed from the cart', 'Trash button, Undo toast, and “−” at 1 removes the item'],
    ['The account page was unreachable on phones', 'Bottom navigation and a menu sheet'],
    ['Animations felt laggy on phone and desktop', 'Compositor-only animation, no live blur layers, batched layout work'],
    ['Switching to dark mode blanked the screen', 'Smooth cross-fade between themes'],
    ['People added shoes without choosing a size', 'Size gate that scrolls to the picker and explains why'],
    ['Filter pills with counts and dark brand panels felt noisy', 'Plain pills and a clean product grid'],
    ['Help felt like a bot loop', 'Human-first help centre and a visible way to talk to a person']
  ];
  const NEXT = ['Test with a larger and more varied group, including first-time online shoppers', 'Add search results with sort, filters and compare', 'Measure real task times in an unmoderated test', 'Check accessibility with a screen reader and keyboard-only pass'];

  /* ---------- 2. small helpers ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const note = () => RESEARCH_IS_ILLUSTRATIVE ? '<p class="cs__note"><b>Illustrative data.</b> The numbers and quotes in this tab are placeholders — replace them in <code>casestudy.js</code> with findings from your own sessions.</p>' : '';

  /* ---------- 3. wireframe drawing kit ---------- */
  const R = (x, y, w, h, c = 'b', rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="wf-${c}"/>`;
  const L = (x, y, w, n = 1, gap = 7) => Array.from({ length: n }, (_, i) => R(x, y + i * gap, i === n - 1 && n > 1 ? w * .6 : w, 3, 'g', 1.5)).join('');
  const IMG = (x, y, w, h) => R(x, y, w, h, 'f') + `<path d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" class="wf-x"/>`;
  const C = (x, y, r, c = 'f') => `<circle cx="${x}" cy="${y}" r="${r}" class="wf-${c}"/>`;
  const PIN = (x, y, n, bad) => `<g class="wf-pin${bad ? ' wf-pin--bad' : ''}"><circle cx="${x}" cy="${y}" r="8"/><text x="${x}" y="${y + 3.4}" text-anchor="middle">${n}</text></g>`;
  const SVG = (w, h, inner, label) => `<svg class="wf" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
  const legend = (items, bad) => `<ol class="cs__legend${bad ? ' cs__legend--bad' : ''}">${items.map(t => `<li>${t}</li>`).join('')}</ol>`;

  const wfBefore = () => SVG(300, 440,
    R(0, 0, 300, 34, 'd', 0) + R(10, 9, 36, 16, 'a') + R(60, 9, 150, 16, 'b') + R(222, 9, 30, 16, 'f') + R(260, 9, 30, 16, 'f') +
    R(0, 34, 300, 18, 'f', 0) + Array.from({ length: 14 }, (_, i) => R(6 + i * 21, 39, 17, 7, 'g', 2)).join('') +
    R(8, 58, 284, 18, 'f') + L(14, 65, 120) + IMG(8, 82, 284, 66) + R(8, 152, 284, 12, 'f') +
    [0, 1, 2, 3].map(i => R(8 + i * 72, 168, 68, 70, 'b') + [0, 1, 2, 3].map(j => R(12 + i * 72 + (j % 2) * 31, 172 + Math.floor(j / 2) * 31, 28, 28, 'f', 1)).join('')).join('') +
    R(8, 244, 284, 24, 'a', 4) + L(16, 252, 100) +
    [0, 1, 2, 3].map(i => R(8 + i * 72, 274, 68, 70, 'b') + [0, 1, 2, 3].map(j => R(12 + i * 72 + (j % 2) * 31, 278 + Math.floor(j / 2) * 31, 28, 28, 'f', 1)).join('')).join('') +
    Array.from({ length: 6 }, (_, i) => R(8 + i * 48, 352, 44, 44, 'f')).join('') + R(8, 404, 284, 28, 'f') +
    PIN(150, 44, 1, true) + PIN(280, 96, 2, true) + PIN(280, 200, 3, true) + PIN(280, 256, 2, true) + PIN(280, 372, 4, true) + PIN(150, 418, 5, true),
    'Wireframe of the current Amazon.in home page: dense header, many banners and four-image tiles');
  const BEFORE_LEGEND = ['A dense header and 15+ links before any content', 'Carousel, banner strip and promo bars all compete for attention', 'Four-image tiles repeat the same pattern, so nothing stands out', 'Rows of small cards with no hierarchy', 'No obvious next step for a first-time visitor'];

  const wfAfter = () => SVG(300, 440,
    R(0, 0, 300, 34, 'd', 0) + R(10, 9, 36, 16, 'a') + R(60, 9, 150, 16, 'b') + R(222, 9, 28, 16, 'f') + R(258, 9, 32, 16, 'f') +
    R(0, 34, 300, 18, 'f', 0) + ['Home', 'Audio', 'Mobiles', 'Laptops', 'Clothing', 'Footwear'].map((_, i) => R(8 + i * 46, 38, 40, 10, i ? 'g' : 'a', 5)).join('') +
    R(8, 60, 284, 116, 'd', 12) + L(22, 78, 120, 3, 9) + R(22, 116, 70, 18, 'a', 9) + R(168, 74, 112, 88, 'f', 10) +
    [0, 1, 2, 3, 4, 5].map(i => C(26 + i * 50, 200, 17)).join('') +
    [0, 1, 2, 3].map(i => R(8 + i * 52, 228, 46, 14, i ? 'g' : 'a', 7)).join('') +
    [0, 1, 2, 3].map(i => R(8 + i * 72, 250, 68, 68, 'b', 6) + R(12 + i * 72, 254, 60, 34, 'f', 4) + L(12 + i * 72, 296, 48, 2, 6) + R(12 + i * 72, 308, 26, 6, 'a', 3)).join('') +
    [0, 1, 2, 3].map(i => R(8 + i * 72, 326, 68, 68, 'b', 6) + R(12 + i * 72, 330, 60, 34, 'f', 4) + L(12 + i * 72, 372, 48, 2, 6) + R(12 + i * 72, 384, 26, 6, 'a', 3)).join('') +
    [0, 1, 2, 3].map(i => R(8 + i * 72, 402, 68, 30, 'f', 8)).join('') +
    PIN(150, 118, 1) + PIN(150, 200, 2) + PIN(280, 235, 3) + PIN(280, 290, 4) + PIN(150, 418, 5),
    'Wireframe of the redesigned home page: one hero with one action, category circles, filter tabs and one card system');
  const AFTER_LEGEND = ['One hero message with one primary action', 'Shop-by-category circles with a “view all” menu', 'Live filter tabs — no page reload', 'One card system: photo, brand, price, proof, add to cart', 'Task tiles route to guided pages (sound, work, fitness, kitchen)'];

  const wfProduct = () => SVG(420, 300,
    R(0, 0, 420, 30, 'd', 0) + R(10, 7, 34, 16, 'a') + R(60, 7, 190, 16, 'b') + R(10, 38, 120, 8, 'g', 4) +
    [0, 1, 2, 3].map(i => R(10, 56 + i * 42, 36, 36, 'f', 4)).join('') + IMG(54, 56, 150, 160) +
    L(218, 58, 110, 1) + L(218, 72, 170, 2, 9) + R(218, 100, 70, 12, 'a', 3) + R(218, 120, 40, 10, 'g', 3) +
    [0, 1, 2, 3, 4].map(i => R(218 + i * 32, 142, 28, 24, i === 2 ? 'a' : 'b', 5)).join('') + R(218, 172, 100, 10, 'g', 3) +
    R(218, 190, 190, 76, 'b', 8) + R(228, 200, 170, 22, 'a', 11) + R(228, 230, 170, 22, 'f', 11) + L(228, 258, 120, 1) +
    R(10, 226, 194, 14, 'f', 7) + L(10, 250, 194, 3, 9) +
    PIN(210, 64, 1) + PIN(214, 138, 2) + PIN(412, 130, 3) + PIN(412, 232, 4) + PIN(130, 232, 5),
    'Wireframe of the redesigned product page: gallery, size picker, sticky buy box and tabs');
  const PRODUCT_LEGEND = ['Zoom gallery with thumbnails', 'Size chips that show sold-out sizes before you commit', 'Delivery and returns checked up front', 'Sticky buy box: add to cart and buy now stay in view', 'Description, specs and reviews in tabs, not one long scroll'];

  const phone = (x, inner, label) => `<g transform="translate(${x} 6)">${R(0, 0, 118, 250, 'b', 14)}<g clip-path="url(#pc)">${inner}</g><text x="59" y="272" text-anchor="middle" class="wf-cap">${label}</text></g>`;
  const wfMobile = () => SVG(400, 284,
    `<defs><clipPath id="pc"><rect x="0" y="0" width="118" height="250" rx="14"/></clipPath></defs>` +
    phone(8, R(0, 0, 118, 24, 'd', 0) + R(6, 6, 24, 12, 'a', 2) + R(34, 6, 78, 12, 'b', 6) + R(6, 30, 106, 60, 'd', 8) + L(12, 38, 60, 3, 8) + R(12, 70, 38, 10, 'a', 5) + [0, 1, 2, 3].map(i => C(18 + i * 27, 106, 9)).join('') + [0, 1].map(i => R(6 + i * 54, 122, 52, 62, 'b', 5) + R(9 + i * 54, 125, 46, 30, 'f', 3) + L(9 + i * 54, 160, 38, 2, 6)).join('') + R(0, 214, 118, 36, 'f', 0) + [0, 1, 2, 3, 4].map(i => C(14 + i * 22.5, 232, 5, i === 0 ? 'a' : 'g')).join('') + PIN(112, 214, 1), 'Home') +
    phone(138, R(0, 0, 118, 24, 'd', 0) + R(6, 7, 106, 10, 'b', 5) + [0, 1, 2, 3].map(i => R(6 + i * 27, 30, 24, 10, i ? 'g' : 'a', 5)).join('') + [0, 1, 2, 3, 4, 5].map(i => R(6 + i * 18, 46, 15, 15, 'f', 8)).join('') + [0, 1].map(i => R(6 + i * 54, 68, 52, 70, 'b', 5) + R(9 + i * 54, 71, 46, 34, 'f', 3) + L(9 + i * 54, 110, 38, 2, 6) + R(9 + i * 54, 124, 22, 6, 'a', 3)).join('') + [0, 1].map(i => R(6 + i * 54, 144, 52, 70, 'b', 5) + R(9 + i * 54, 147, 46, 34, 'f', 3)).join('') + R(0, 214, 118, 36, 'f', 0) + PIN(58, 52, 2), 'Store') +
    phone(268, R(0, 0, 118, 250, 'f', 0) + R(0, 60, 118, 190, 'b', 14) + R(46, 66, 26, 3, 'g', 2) + R(8, 80, 80, 22, 'f', 8) + R(30, 108, 80, 22, 'a', 8) + [0, 1, 2, 3].map(i => R(8 + (i % 2) * 54, 140 + Math.floor(i / 2) * 22, 50, 16, 'f', 8)).join('') + R(8, 220, 102, 20, 'f', 10) + PIN(112, 70, 3), 'Assistant'),
    'Wireframes of the redesigned phone screens: home with bottom navigation, store with filter pills, assistant sheet');
  const MOBILE_LEGEND = ['Bottom navigation keeps cart, account and deals within thumb reach', 'Scrolling type pills and 44 px tap targets', 'Assistant slides up as a bottom sheet and opens a filtered page'];

  /* ---------- 4. panels ---------- */
  const panel = {
    overview: () => `
      <div class="cs__grid cs__grid--meta">
        <div><span>Role</span><b>${BRIEF.role}</b></div><div><span>Scope</span><b>${BRIEF.scope}</b></div><div><span>Tools</span><b>${BRIEF.tools}</b></div>
      </div>
      <h3>The problem</h3><p class="cs__big">${BRIEF.problem}</p>
      <h3>Design question</h3><blockquote class="cs__hmw">${BRIEF.statement}</blockquote>
      <h3>What success looks like</h3>
      <div class="cs__cards">${BRIEF.goals.map(([t, d]) => `<div class="cs__card"><b>${t}</b><p>${d}</p></div>`).join('')}</div>`,

    research: () => `${note()}
      <h3>How I researched</h3>
      <div class="cs__stats">${METHOD.map(([n, t, d]) => `<div><b>${n}</b><span>${t}</span><small>${d}</small></div>`).join('')}</div>
      <details class="cs__more"><summary>Interview questions</summary><ol>${QUESTIONS.map(q => `<li>${q}</li>`).join('')}</ol></details>
      <details class="cs__more"><summary>Who I spoke to</summary><div class="cs__tablewrap"><table class="cs__table"><thead><tr><th>ID</th><th>Who</th><th>Device</th><th>Shops online</th></tr></thead><tbody>${PEOPLE.map(p => `<tr>${p.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
      <h3>What people were frustrated by</h3>
      <p class="cs__sub">I grouped notes from the interviews into themes. Bars show how many of 8 people raised each one.</p>
      <ul class="cs__themes">${THEMES.map(([t, n, d]) => `<li><div><b>${t}</b><span>${n} of 8</span></div><i style="--w:${n / 8 * 100}%"></i><p>${d}</p></li>`).join('')}</ul>
      <h3>In their words</h3>
      <div class="cs__quotes">${QUOTES.map(([q, p]) => `<figure><blockquote>“${q}”</blockquote><figcaption>${p}</figcaption></figure>`).join('')}</div>
      <h3>Who I designed for</h3>
      <div class="cs__personas">${PERSONAS.map(p => `<div class="cs__persona"><div class="cs__av" aria-hidden="true">${p.n[0]}</div><div><b>${p.n}</b><small>${p.a}</small><p><i>Goal:</i> ${p.g}</p><ul>${p.p.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div>`,

    insights: () => `
      <p class="cs__sub">Each finding became a design question, and each question has a visible answer in the product.</p>
      <div class="cs__tablewrap"><table class="cs__table cs__table--ins"><thead><tr><th>What I learned</th><th>How might we…</th><th>What the design does</th></tr></thead><tbody>${INSIGHTS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>`,

    flows: () => FLOWS.map(f => {
      const row = (steps, cls) => `<ol class="cs__flow ${cls}">${steps.map(([k, t]) => `<li class="cs__node cs__node--${k}"><span>${t}</span></li>`).join('')}</ol>`;
      const pains = f.before.filter(s => s[0] === 'pain').length;
      return `<section class="cs__flowbox"><h3>${f.title}</h3>
        <div class="cs__flowhead"><b>Before</b><span>${f.before.length} steps, ${pains} pain points</span></div>${row(f.before, 'cs__flow--before')}
        <div class="cs__flowhead cs__flowhead--after"><b>After</b><span>${f.after.length} steps, no dead ends</span></div>${row(f.after, 'cs__flow--after')}</section>`;
    }).join('') + '<p class="cs__legendline"><i class="cs__dot cs__dot--pain"></i>Pain point <i class="cs__dot"></i>Step <i class="cs__dot cs__dot--end"></i>Goal</p>',

    wireframes: () => `
      <p class="cs__sub">Low-fidelity layouts first, so the structure could be argued about before colour and detail.</p>
      <div class="cs__wfs">
        <figure><figcaption><b>Before</b> — current home page</figcaption>${wfBefore()}${legend(BEFORE_LEGEND, true)}</figure>
        <figure><figcaption><b>After</b> — redesigned home page</figcaption>${wfAfter()}${legend(AFTER_LEGEND)}</figure>
      </div>
      <div class="cs__wfs cs__wfs--wide"><figure><figcaption><b>Product page</b></figcaption>${wfProduct()}${legend(PRODUCT_LEGEND)}</figure></div>
      <div class="cs__wfs cs__wfs--wide"><figure><figcaption><b>On a phone</b></figcaption>${wfMobile()}${legend(MOBILE_LEGEND)}</figure></div>`,

    testing: () => {
      const mins = s => s >= 60 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s` : `${s}s`;
      const avg = k => Math.round(TASKS.reduce((a, t) => a + t[k], 0) / TASKS.length / 6 * 100);
      return `${note()}
      <p class="cs__sub">Six people did the same five tasks on the current amazon.in, then on this prototype. I watched them think aloud and timed each task.</p>
      <div class="cs__kpis"><div><b>${avg(1)}% → ${avg(2)}%</b><span>tasks completed</span></div><div><b>${SUS[0]} → ${SUS[1]}</b><span>System Usability Scale</span></div><div><b>${mins(TASKS.reduce((a, t) => a + t[3], 0))} → ${mins(TASKS.reduce((a, t) => a + t[4], 0))}</b><span>total time, five tasks</span></div></div>
      <div class="cs__tablewrap"><table class="cs__table cs__table--tasks"><thead><tr><th>Task</th><th>Completed</th><th>Time</th></tr></thead><tbody>${TASKS.map(([t, b, a, tb, ta]) => `<tr><td>${t}</td>
        <td><div class="cs__bars"><div><small>Before ${b}/6</small><i style="--w:${b / 6 * 100}%"></i></div><div><small>After ${a}/6</small><i class="is-after" style="--w:${a / 6 * 100}%"></i></div></div></td>
        <td><b>${mins(tb)} → ${mins(ta)}</b></td></tr>`).join('')}</tbody></table></div>
      <h3>What the testing changed</h3>
      <div class="cs__tablewrap"><table class="cs__table"><thead><tr><th>What I saw</th><th>What I changed</th></tr></thead><tbody>${FIXES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>`;
    },

    solution: () => `
      <div class="cs__cards cs__cards--sol">
        <div class="cs__card"><b>Calmer home page</b><p>One hero message and one action; category circles; live filter tabs; one card system.</p></div>
        <div class="cs__card"><b>Guided shopping</b><p>A shopping assistant asks follow-ups (who, type, size, budget) and opens the page already filtered.</p></div>
        <div class="cs__card"><b>Sizes for everyone</b><p>Clothing and footwear for men, women and kids, from small to plus sizes, with size charts and “find my size”.</p></div>
        <div class="cs__card"><b>Offers, quietly</b><p>One slim, clickable offer bar per page and an Offers tab on every product — bank, EMI, exchange and coupons, without a wall of banners.</p></div>
        <div class="cs__card"><b>Safe cart</b><p>Remove with one tap, Undo, and clear delivery and price before payment.</p></div>
        <div class="cs__card"><b>Human-first help</b><p>Order tracking, cancel with refund summary, and a clear way to talk to a person.</p></div>
        <div class="cs__card"><b>Made for thumbs</b><p>Bottom navigation, 44 px targets, bottom sheets and smooth, light animation.</p></div>
        <div class="cs__card"><b>Amazon, kept</b><p>Same orange, same typeface, in light and dark themes from one set of colour tokens.</p></div>
      </div>
      <h3>What I would do next</h3><ul class="cs__next">${NEXT.map(x => `<li>${x}</li>`).join('')}</ul>`
  };
  const TABS = [['overview', 'Problem'], ['research', 'Research'], ['insights', 'Insights'], ['flows', 'User flows'], ['wireframes', 'Wireframes'], ['testing', 'Testing'], ['solution', 'Solution']];

  /* ---------- 5. mount ---------- */
  function mount(el) {
    if (!el || el.dataset.ready) return;
    el.dataset.ready = '1';
    el.innerHTML = `<div class="cs__tabs" role="tablist" aria-label="Case study sections">${TABS.map(([k, l], i) => `<button type="button" role="tab" id="cst-${k}" aria-controls="csp-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${l}</button>`).join('')}</div>
      <div class="cs__panels">${TABS.map(([k], i) => `<section class="cs__panel" role="tabpanel" id="csp-${k}" aria-labelledby="cst-${k}" ${i ? 'hidden' : ''}></section>`).join('')}</div>`;
    const tabs = [...el.querySelectorAll('[role="tab"]')], panels = el.querySelector('.cs__panels');
    const show = k => {
      tabs.forEach(t => { const on = t.id === 'cst-' + k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      el.querySelectorAll('.cs__panel').forEach(p => {
        const on = p.id === 'csp-' + k; p.hidden = !on;
        if (on && !p.dataset.built) { p.dataset.built = '1'; p.innerHTML = panel[k](); }
      });
      panels.scrollTo({ top: 0 });
      requestAnimationFrame(() => el.querySelector('.cs__panel:not([hidden])').classList.add('is-in'));
      el.querySelectorAll('.cs__panel[hidden]').forEach(p => p.classList.remove('is-in'));
    };
    el.querySelector('.cs__tabs').addEventListener('click', e => { const t = e.target.closest('[role="tab"]'); if (t) show(t.id.slice(4)); });
    el.querySelector('.cs__tabs').addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement); if (i < 0 || !/Arrow(Left|Right)|Home|End/.test(e.key)) return;
      e.preventDefault();
      const n = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); show(n.id.slice(4));
    });
    show('overview');
  }
  window.CaseStudy = { mount, TABS,
    DATA: { RESEARCH_IS_ILLUSTRATIVE, BRIEF, METHOD, QUESTIONS, PEOPLE, THEMES, QUOTES, PERSONAS, INSIGHTS, FLOWS, TASKS, SUS, FIXES, NEXT },
    wf: { before: wfBefore, after: wfAfter, product: wfProduct, mobile: wfMobile, legend, BEFORE_LEGEND, AFTER_LEGEND, PRODUCT_LEGEND, MOBILE_LEGEND } };
})();
