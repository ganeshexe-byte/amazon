/* ==========================================================
   agent.js — the shopping assistant.

   A guided assistant that runs entirely in the browser (no
   server, no API key). It reads what you type, works out what
   you are shopping for, asks the follow-up questions that
   matter for that product (who it is for, size, budget, brand…)
   and then opens the matching store page with those filters
   already applied.

   It opens by itself right after you sign in (login sets
   sessionStorage "agent:greet"), and a round button on every
   page opens it any time.

   It only knows this concept store's catalogue. It does not
   send anything anywhere. Recent searches stay on this device.
   ========================================================== */
(() => {
  'use strict';
  const A = window.SiteAPI, P = window.PRODUCTS;
  if (!A || !P) return;
  const PAGE = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const INR = new Intl.NumberFormat('en-IN');
  const inr = n => '₹' + INR.format(n);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const SHOPS = () => window.SHOPS || {};
  const score = p => p.rating * Math.log(p.reviews + 10);
  const byScore = (a, b) => score(b) - score(a);
  const uniq = a => [...new Set(a)];

  /* ==========================================================
     1. UNDERSTANDING WHAT THE PERSON TYPED
     ========================================================== */
  const SKIP_RE = /^\s*(skip|any|anything|no preference|doesn'?t matter|don'?t care|not sure|no idea|whatever|either|all|show (me )?(all|everything))\b/i;

  /* who is it for */
  function parseWho(t) {
    t = t.toLowerCase();
    if (/\b(boys?|sons?|nephews?)\b/.test(t)) return 'boys';
    if (/\b(girls?|daughters?|nieces?)\b/.test(t)) return 'girls';
    if (/\b(kids?|child(ren)?|baby|babies|infants?|toddlers?|juniors?)\b/.test(t)) return 'kids';
    if (/\b(women'?s?|woman|ladies|lady|female|wife|mom|mum|mother|sister|girlfriend|for her|gf)\b/.test(t)) return 'women';
    if (/\b(men'?s?|man|gents?|male|husband|dad|father|brother|boyfriend|for him|guys?|bf)\b/.test(t)) return 'men';
    return undefined;
  }
  /* child's age → footwear age code (i toddlers t, little kids k, juniors j, teens n) */
  function parseAge(t) {
    t = t.toLowerCase();
    if (/\b(baby|babies|infants?|newborn)\b/.test(t)) return 'i';
    if (/\btoddlers?\b/.test(t)) return 't';
    if (/\bteens?(ager)?s?\b/.test(t)) return 'n';
    let m = t.match(/\b(\d{1,2})\s*(?:months?|mo)\b/); if (m) return 'i';
    m = t.match(/\b(\d{1,2})\s*(?:years?|yrs?|y\/?o|year[- ]old)\b/) || t.match(/\bage[d]?\s*(\d{1,2})\b/);
    if (m) { const y = +m[1]; return y <= 2 ? 'i' : y <= 4 ? 't' : y <= 8 ? 'k' : y <= 14 ? 'j' : 'n'; }
    return undefined;
  }

  /* budget: "under 5000", "₹2k–3k", "around 15000", "cheap", "premium" … */
  function parseBudget(raw) {
    const t = ' ' + raw.toLowerCase().replace(/(\d),(\d)/g, '$1$2').replace(/₹|\brs\.?|\binr\b|\brupees?\b/g, ' ₹ ') + ' ';
    const unit = u => !u ? 1 : /^k|thousand/.test(u) ? 1e3 : 1e5;
    const NUM = '(\\d+(?:\\.\\d+)?)\\s*(k|thousand|lakhs?|lacs?)?';
    const NOT = '(?!\\s*(?:l\\b|ltr|litres?|liters?|gb|tb|inch|"|mah|hz|mp|w\\b|kg|g\\b|yrs?|years?|months?|days?|mm|cm))';
    let m = t.match(new RegExp('(?:between|from)?\\s*₹?\\s*' + NUM + NOT + '\\s*(?:and|to|-|–|—)\\s*₹?\\s*' + NUM + NOT));
    if (m) {
      const a = +m[1] * unit(m[2] || m[4]), b = +m[3] * unit(m[4] || m[2]);
      if (Math.min(a, b) >= 100) return { min: Math.min(a, b), max: Math.max(a, b) };
    }
    m = t.match(new RegExp('\\b(under|below|less than|within|upto|up to|max(?:imum)?|not more than|at most|budget(?: is| of)?|around|about|approx(?:imately)?|above|over|more than|min(?:imum)?|at least|starting(?: at| from)?)\\s*₹?\\s*' + NUM + NOT));
    if (m) {
      const x = +m[2] * unit(m[3]);
      if (x >= 100) {
        const w = m[1];
        if (/^(above|over|more than|min|at least|starting)/.test(w)) return { min: x, max: null };
        if (/^(around|about|approx)/.test(w)) return { min: Math.round(x * .75), max: Math.round(x * 1.25) };
        return { min: null, max: x };
      }
    }
    m = t.match(new RegExp('₹\\s*' + NUM + NOT)) || t.match(new RegExp(NUM + NOT + '\\s*₹'));
    if (m && +m[1] * unit(m[2]) >= 100) return { min: null, max: +m[1] * unit(m[2]) };
    m = t.match(/\b(\d+(?:\.\d+)?)\s*(k|lakhs?|lacs?)\b/);
    if (m && +m[1] * unit(m[2]) >= 100) return { min: null, max: +m[1] * unit(m[2]) };
    if (/\b(cheap|cheapest|budget|affordable|low[- ]cost|inexpensive|economical|lowest price)\b/.test(t)) return { tier: 'low' };
    if (/\b(premium|flagship|luxury|high[- ]end|top[- ]end|most expensive|splurge)\b/.test(t)) return { tier: 'high' };
    return undefined;
  }

  const bandLabel = (lo, hi) => !lo ? `Under ${inr(hi)}` : hi === Infinity ? `${inr(lo)} & above` : `${inr(lo)} – ${inr(hi)}`;
  const toBands = ranges => ranges.filter(r => r[0] !== 'any').map(([k]) => { const [lo, hi] = k.split('-').map(Number); const h = hi >= 999999 ? Infinity : hi; return { k, lo, hi: h, label: bandLabel(lo, h) }; });
  const mkBands = pairs => pairs.map(([lo, hi]) => ({ k: lo + '-' + (hi === Infinity ? 999999 : hi), lo, hi, label: bandLabel(lo, hi) }));
  const inBand = (p, pr) => !pr || ((pr.min == null || p.price >= pr.min) && (pr.max == null || p.price < pr.max));

  /* snap a typed budget to the closest price band a store page offers */
  function snap(bands, pr) {
    if (!bands.length) return null;
    if (pr.key) return bands.find(b => b.k === pr.key) || null;
    if (pr.tier === 'low') return bands[0];
    if (pr.tier === 'high') return bands[bands.length - 1];
    const has = (b, x) => x >= b.lo && x < b.hi;
    if (pr.min != null && pr.max != null) { const mid = (pr.min + pr.max) / 2; return bands.find(b => has(b, mid)) || bands[bands.length - 1]; }
    if (pr.max != null) return [...bands].reverse().find(b => b.lo < pr.max) || bands[0];
    return bands.find(b => b.hi > pr.min) || bands[bands.length - 1];
  }
  const priceText = pr => pr.label || (pr.tier ? (pr.tier === 'low' ? 'Budget-friendly' : 'Premium') : pr.min != null && pr.max != null ? `${inr(pr.min)} – ${inr(pr.max)}` : pr.max != null ? `Under ${inr(pr.max)}` : `${inr(pr.min)} & above`);
  const bandVal = b => ({ min: b.lo || null, max: b.hi === Infinity ? null : b.hi, key: b.k, label: b.label });

  /* brand named in the text (longest names first so "Hush Puppies" beats "Puppies") */
  function parseBrand(t, brands) {
    t = ' ' + t.toLowerCase().replace(/[^a-z0-9+&. ]/g, ' ') + ' ';
    for (const b of [...brands].sort((a, c) => c.length - a.length)) {
      const n = b.toLowerCase().replace(/[^a-z0-9+&. ]/g, ' ').replace(/\s+/g, ' ').trim();
      if (n && t.includes(' ' + n + ' ')) return b;
      if (n === 'u.s. polo assn.' && /\bpolo\b/.test(t)) return b;
    }
    return undefined;
  }

  /* ==========================================================
     2. WHAT THE STORE CAN DO — one entry per kind of product
     ========================================================== */
  const FW = () => window.FOOTWEAR || { T: {}, items: [] };
  const TYPE_RE = {
    footwear: [['school', /school shoes?|school footwear/], ['booties', /booties|bootie|baby shoes?/], ['sports', /sports?|running|gym|training|walking|jogging|trainers?|cricket|football/], ['formal', /formals?|oxfords?|derby|office shoes?|dress shoes?/], ['loafers', /loafers?|moccasins?/], ['boots', /\bboots?\b/], ['chappals', /chappals?|flip[- ]?flops?|hawai/], ['slides', /slides?|slippers?/], ['sandals', /sandals?|floaters?/], ['clogs', /clogs?|crocs/], ['heels', /heels?|stilettos?|pumps|wedges?/], ['flats', /flats|ballerinas?|bellies/], ['sneakers', /sneakers?|casual shoes?|canvas/]],
    bags: [['laptop', /laptop (bag|sleeve|case)|sleeves?|briefcase/], ['school', /school ?bags?/], ['backpack', /back ?packs?|bagpacks?|knapsacks?/], ['sling', /sling|side ?bags?|cross ?body|shoulder bags?|messenger/], ['duffel', /duffe?l|gym bags?|sports bags?/], ['travel', /trolley|luggage|suitcase|travel bags?|cabin|check-?in/], ['trek', /trek|rucksack|hiking|camping/], ['handbag', /hand ?bags?|purse|clutch/], ['tote', /\btote/], ['waist', /waist|fanny|belt bag|hip ?pack/]],
    clothing: [['romper', /rompers?|bodysuits?|onesies?/], ['innerwear', /innerwear|underwear|vests?|briefs?|boxers?|trunks?|\bbras?\b|lingerie/], ['nightwear', /night ?(wear|suits?|dress(es)?)|pyjamas?|pajamas?|loungewear/], ['jeans', /jeans|denims?/], ['trousers', /trousers?|formal pants?/], ['pants', /\bpants?\b|chinos?|cargos?/], ['shorts', /shorts|bermudas?/], ['joggers', /joggers?|track ?pants?|trackpants?|track ?suits?/], ['leggings', /leggings?|tights|palazzos?|jeggings?/], ['skirt', /skirts?/], ['polo', /polos?/], ['tshirt', /t-?shirts?|\btees?\b/], ['shirt', /shirts?/], ['kurta', /kurtas?|kurtis?|ethnic/], ['dress', /dress(es)?|frocks?|gowns?/], ['hoodie', /hoodies?|sweatshirts?|sweaters?|pullovers?/], ['jacket', /jackets?|coats?|windcheaters?|bombers?|puffers?/], ['top', /\btops\b|tunics?|blouses?/]],
    laptops: [['gaming', /gam(e|ing|er)|esports|fps/], ['2in1', /2[- ]?in[- ]?1|touch ?screen|convertible|stylus|\bpen\b/], ['creator', /creator|video edit|editing|photoshop|render|3d|animation|designer|design work/], ['business', /business|enterprise|corporate|professional|thinkpad/], ['thin', /thin|light ?weight|lightweight|portable|travel|ultrabook|slim/], ['student', /student|college|school|everyday|basic|study|assignment/]]
  };
  const SUB_RE = {
    tws: /earbuds?|earphones?|tws|air ?pods|\bbuds\b|true wireless/, neckband: /neck ?bands?/, overear: /headphones?|over[- ]?ear|noise cancel/, speakers: /speakers?|boombox/, soundbar: /sound ?bars?|home theat(re|er)/, smart: /smart (speaker|home|plug|bulb)|alexa|echo|nest/,
    watches: /smart ?watch(es)?|watch(es)?/, bands: /fitness bands?|bands?|trackers?/, health: /rings?|health|oximeter|thermometer|bp monitor|scale/,
    storage: /ssd|hard ?(disk|drive)|hdd|pen ?drives?|flash drive|memory card|storage/, input: /keyboards?|mouse|mice|webcams?/, monitors: /monitors?|displays?/, power: /chargers?|power ?banks?|adapters?|cables?|gan/,
    appliances: /mixers?|grinders?|toasters?|ovens?|cookers?|blenders?|appliances?/, coffee: /coffee|espresso|kettles?|tea\b/, clean: /vacuum|cleaner|mop|robot/, air: /air ?fryers?|purifiers?|fryer|\bfans?\b|coolers?|heaters?/
  };
  const subLabel = k => { for (const n of Object.values(window.NEEDS || {})) { const s = n.subs.find(x => x.k === k); if (s) return s.t; } return k; };
  const subTip = k => { for (const n of Object.values(window.NEEDS || {})) { const s = n.subs.find(x => x.k === k); if (s) return s.s; } return ''; };

  const qsOf = o => { const q = new URLSearchParams(); Object.entries(o).forEach(([k, v]) => { if (v != null && v !== '') q.set(k, v); }); return q; };
  const bandsOf = (items, bands) => bands.filter(b => items.some(p => p.price >= b.lo && p.price < b.hi));
  const optList = (arr, fn) => arr.map(fn);

  /* every domain: words (to spot it in text), slots (questions in order), list (matching products), url (page to open) */
  const D = {};

  /* ---------- footwear ---------- */
  {
    const WHO = [['men', 'Men'], ['women', 'Women'], ['boys', 'Boys'], ['girls', 'Girls']];
    const AGES = [['i', 'Infants', '0–2 yrs'], ['t', 'Toddlers', '2–4 yrs'], ['k', 'Little kids', '4–8 yrs'], ['j', 'Juniors', '8–14 yrs'], ['n', 'Teens', '14–19 yrs']];
    const bands = () => toBands((SHOPS().footwear || { prices: [] }).prices);
    const isKid = v => ['kids', 'boys', 'girls'].includes(v.who);
    const Q = (v, skip = []) => {
      const o = {}; const g = k => !skip.includes(k) && v[k] != null;
      if (v.who) { if (v.who === 'men' || v.who === 'women') o.for = v.who; else { o.for = 'kids'; if (v.who !== 'kids') o.g = v.who; } }
      if (g('age') && isKid(v)) o.age = v.age;
      if (g('type')) o.type = v.type;
      if (g('size')) o.size = v.size;
      if (g('price')) { const b = snap(bands(), v.price); if (b) o.price = b.k; }
      if (g('brand')) o.brand = v.brand;
      return qsOf(o);
    };
    const m = (v, skip) => SHOPS().footwear.match(Q(v, skip));
    D.footwear = {
      name: 'footwear', noun: 'styles', icon: '👟', chip: 'Shoes & sandals',
      words: /\b(shoes?|sneakers?|sandals?|chappals?|slippers?|flip[- ]?flops?|slides?|floaters?|loafers?|boots?|heels?|stilettos?|pumps|flats|ballerinas?|clogs?|crocs|footwear|formals?|booties)\b/,
      ready: () => !!SHOPS().footwear,
      slots: [
        { k: 'who', label: 'who', q: () => 'Who are the shoes for?', options: () => WHO.map(([v, label]) => ({ v, label })), parse: t => parseWho(t) },
        { k: 'age', label: 'age', when: v => isKid(v), q: v => `How old is the child? ${v.who === 'girls' ? 'She' : v.who === 'boys' ? 'He' : 'They'} will get the right size range.`,
          options: v => { const items = m(v, ['age', 'type', 'size', 'price', 'brand']); const have = new Set(items.flatMap(p => p.foot.ages)); return AGES.filter(a => have.has(a[0])).map(([v2, l, h]) => ({ v: v2, label: `${l} · ${h}` })); }, parse: t => parseAge(t) },
        { k: 'type', label: 'type', q: () => 'What kind of footwear are you after?',
          options: v => { const have = new Set(m(v, ['type', 'size', 'price', 'brand']).map(p => p.foot.type)); const T = FW().T; return Object.keys(T).filter(k => have.has(k)).map(k => ({ v: k, label: T[k].label })); },
          parse: t => { t = t.toLowerCase(); const h = TYPE_RE.footwear.find(([, re]) => re.test(t)); return h ? h[0] : undefined; } },
        { k: 'size', label: 'size', q: v => `Which size do you wear? (UK sizing${isKid(v) ? ', C = child, Y = youth' : ''})`,
          options: v => { const set = new Set(); m(v, ['size', 'price', 'brand']).forEach(p => p.foot.sizes.forEach(z => { if (!p.foot.soldOut.includes(z)) set.add(z); }));
            const ord = z => /C$/.test(z) ? parseInt(z) : /Y$/.test(z) ? 20 + parseInt(z) : 100 + parseInt(z);
            return [...set].sort((a, b) => ord(a) - ord(b)).map(z => ({ v: z, label: 'UK ' + z })); },
          parse: (t, v, opts) => { const mm = t.toUpperCase().match(/\b(?:UK|SIZE|SZ|NO\.?)\s*(\d{1,2}(?:\.5)?[CY]?)\b/) || (opts && t.trim().match(/^\s*(?:uk\s*)?(\d{1,2}(?:\.5)?[cy]?)\s*$/i)); return mm ? mm[1].toUpperCase() : undefined; } },
        { k: 'price', label: 'budget', q: () => 'What\'s your budget?', options: v => bandsOf(m(v, ['price', 'brand']), bands()).map(b => ({ v: bandVal(b), label: b.label })), parse: t => parseBudget(t) },
        { k: 'brand', label: 'brand', opt: true, q: () => 'Which brand?', options: v => uniq(m(v, ['brand']).map(p => p.brand)).slice(0, 12).map(b => ({ v: b, label: b })), parse: (t, v) => parseBrand(t, uniq(FW().items.map(p => p.brand))) }
      ],
      list: v => m(v), url: v => 'footwear.html?' + Q(v)
    };
  }

  /* ---------- bags ---------- */
  {
    const BT = { backpack: 'Backpacks', laptop: 'Laptop bags & sleeves', sling: 'Side & sling bags', duffel: 'Duffel & gym bags', travel: 'Trolleys & luggage', trek: 'Trek rucksacks', handbag: 'Handbags', tote: 'Totes', waist: 'Waist packs', school: 'Kids\' school bags' };
    const LAPS = [13, 14, 15.6, 17];
    const CAPS = [['Under 15 L,15–25 L', 'Daily essentials · under 25 L'], ['25–40 L', 'A weekend trip · 25–40 L'], ['40 L & above', 'A long trip · 40 L and more']];
    const bands = () => toBands((SHOPS().bags || { prices: [] }).prices);
    const Q = (v, skip = []) => {
      const o = {}; const g = k => !skip.includes(k) && v[k] != null;
      if (g('who')) o.for = v.who === 'boys' || v.who === 'girls' ? 'kids' : v.who;
      if (g('type')) o.type = v.type; if (g('lap')) o.lap = v.lap; if (g('cap')) o.cap = v.cap;
      if (g('price')) { const b = snap(bands(), v.price); if (b) o.price = b.k; }
      if (g('brand')) o.brand = v.brand;
      return qsOf(o);
    };
    const m = (v, skip) => SHOPS().bags.match(Q(v, skip));
    const capOf = p => p.shop.cap;
    D.bags = {
      name: 'bags', noun: 'bags', icon: '🎒', chip: 'Bags',
      words: /\b(bags?|back ?packs?|bagpacks?|knapsacks?|rucksacks?|luggage|trolley|duffe?l|tote|hand ?bags?|purse|sling|sleeves?|suitcase|briefcase|clutch|fanny|waist pack)\b/,
      ready: () => !!SHOPS().bags,
      slots: [
        { k: 'type', label: 'type', q: () => 'What kind of bag do you need?', options: v => { const have = new Set(m(v, ['type', 'who', 'lap', 'cap', 'price', 'brand']).map(p => p.shop.type)); return Object.keys(BT).filter(k => have.has(k)).map(k => ({ v: k, label: BT[k] })); },
          parse: t => { t = t.toLowerCase(); const h = TYPE_RE.bags.find(([, re]) => re.test(t)); return h ? h[0] : undefined; } },
        { k: 'who', label: 'who', auto: true, q: () => 'Who is it for?', options: v => { const have = new Set(m(v, ['who', 'lap', 'cap', 'price', 'brand']).flatMap(p => p.shop.who)); return [['men', 'Men'], ['women', 'Women'], ['kids', 'Kids']].filter(([k]) => have.has(k)).map(([k, l]) => ({ v: k, label: l })); },
          parse: t => { const w = parseWho(t); return w === 'boys' || w === 'girls' ? 'kids' : w; } },
        { k: 'lap', label: 'laptop size', when: v => ['backpack', 'laptop'].includes(v.type) || v.wantsLaptop, q: () => 'What size is your laptop? I\'ll only show bags it fits in.',
          options: v => { const have = m(v, ['lap', 'cap', 'price', 'brand']); return LAPS.filter(s => have.some(p => p.shop.lap >= s)).map(s => ({ v: s + '"', label: s + '"' })); },
          parse: t => { const mm = t.match(/(\d{2}(?:\.\d)?)\s*(?:"|-?inch(?:es)?|in\b)/i); if (!mm) return undefined; const x = parseFloat(mm[1]); const s = LAPS.find(l => l >= x - .05); return s ? s + '"' : undefined; } },
        { k: 'cap', label: 'size', when: v => ['backpack', 'duffel', 'travel', 'trek'].includes(v.type), q: () => 'How much do you need to carry?',
          options: v => { const have = m(v, ['cap', 'price', 'brand']).map(capOf); const band = c => c < 25 ? 0 : c < 40 ? 1 : 2; const has = new Set(have.map(c => c < 15 || c < 25 ? 0 : c < 40 ? 1 : 2)); return CAPS.filter((c, i) => has.has(i)).map(([val, label]) => ({ v: val, label })); },
          parse: t => { const mm = t.match(/(\d{1,3})\s*(?:l|ltr|litres?|liters?)\b/i); if (mm) { const c = +mm[1]; return c < 25 ? CAPS[0][0] : c < 40 ? CAPS[1][0] : CAPS[2][0]; } if (/weekend|2[- ]?3 days|overnight/i.test(t)) return CAPS[1][0]; if (/long trip|week|international|big trip/i.test(t)) return CAPS[2][0]; if (/daily|everyday|office|college/i.test(t)) return CAPS[0][0]; return undefined; } },
        { k: 'price', label: 'budget', q: () => 'What\'s your budget?', options: v => bandsOf(m(v, ['price', 'brand']), bands()).map(b => ({ v: bandVal(b), label: b.label })), parse: t => parseBudget(t) },
        { k: 'brand', label: 'brand', opt: true, q: () => 'Which brand?', options: v => uniq(m(v, ['brand']).map(p => p.brand)).slice(0, 12).map(b => ({ v: b, label: b })), parse: t => parseBrand(t, uniq(((window.BAGS || [])).map(p => p.brand))) }
      ],
      sniff: (t, v) => { if (/laptop/i.test(t) && !/laptop (bag|sleeve|case)/i.test(t)) v.wantsLaptop = true; },
      list: v => m(v), url: v => 'bags.html?' + Q(v)
    };
  }

  /* ---------- laptops ---------- */
  {
    const LT = { student: ['Everyday & student', 'classes, office work, streaming'], thin: ['Thin & light', 'easy to carry every day'], gaming: ['Gaming', 'high frame rates'], '2in1': ['2-in-1 touch', 'laptop and tablet in one'], business: ['Business', 'secure and durable'], creator: ['Creator & performance', 'editing and design'] };
    const bands = () => toBands((SHOPS().laptops || { prices: [] }).prices);
    const Q = (v, skip = []) => {
      const o = {}; const g = k => !skip.includes(k) && v[k] != null;
      if (g('type')) o.type = v.type; if (g('ram')) o.ram = v.ram;
      if (g('price')) { const b = snap(bands(), v.price); if (b) o.price = b.k; }
      if (g('brand')) o.brand = v.brand;
      return qsOf(o);
    };
    const m = (v, skip) => SHOPS().laptops.match(Q(v, skip));
    D.laptops = {
      name: 'laptops', noun: 'laptops', icon: '💻', chip: 'Laptops',
      words: /\b(laptops?|notebooks?|macbooks?|chromebooks?|ultrabooks?)\b/,
      ready: () => !!SHOPS().laptops,
      slots: [
        { k: 'type', label: 'use', q: () => 'What will you mainly use it for?', options: v => { const have = new Set(m(v, ['type', 'ram', 'price', 'brand']).map(p => p.shop.type)); return Object.keys(LT).filter(k => have.has(k)).map(k => ({ v: k, label: `${LT[k][0]} · ${LT[k][1]}` })); },
          parse: t => { t = t.toLowerCase(); const h = TYPE_RE.laptops.find(([, re]) => re.test(t)); return h ? h[0] : undefined; } },
        { k: 'price', label: 'budget', q: () => 'What\'s your budget?', options: v => bandsOf(m(v, ['price', 'ram', 'brand']), bands()).map(b => ({ v: bandVal(b), label: b.label })), parse: t => parseBudget(t) },
        { k: 'ram', label: 'memory', q: () => 'How much memory (RAM)? 16 GB is the comfortable choice for most people.', options: v => uniq(m(v, ['ram', 'brand']).map(p => p.shop.ram)).sort((a, b) => a - b).map(r => ({ v: r + ' GB', label: r + ' GB' })),
          parse: t => { const mm = t.match(/(\d{1,2})\s*gb\s*(?:of\s*)?(?:ram|memory)?\b/i) || t.match(/\bram\s*(?:of\s*)?(\d{1,2})/i); return mm && [4, 8, 12, 16, 24, 32, 64].includes(+mm[1]) ? mm[1] + ' GB' : undefined; } },
        { k: 'brand', label: 'brand', opt: true, q: () => 'Which brand?', options: v => uniq(m(v, ['brand']).map(p => p.brand)).slice(0, 12).map(b => ({ v: b, label: b })), parse: t => parseBrand(t, uniq((window.LAPTOPS || []).map(p => p.brand))) }
      ],
      list: v => m(v), url: v => 'laptops.html?' + Q(v)
    };
  }

  /* ---------- clothing ---------- */
  {
    const CL = () => window.CLOTHING || { T: {}, TYPE_ORDER: [], SIZE_ORDER: [], AGES: [], BABY: [], classOf: () => '' };
    const WHO = [['men', 'Men'], ['women', 'Women'], ['boys', 'Boys'], ['girls', 'Girls']];
    const isKid = v => ['kids', 'boys', 'girls'].includes(v.who);
    const bands = () => toBands((SHOPS().clothing || { prices: [] }).prices);
    const Q = (v, skip = []) => {
      const o = {}; const g = k => !skip.includes(k) && v[k] != null;
      if (v.who) { if (v.who === 'men' || v.who === 'women') o.for = v.who; else { o.for = 'kids'; if (v.who === 'boys') o.kfor = 'Boys'; if (v.who === 'girls') o.kfor = 'Girls'; } }
      if (g('type')) o.type = v.type;
      if (g('size')) { if (String(v.size).startsWith('range:')) o.range = v.size.slice(6); else o.size = v.size; }
      if (g('price')) { const b = snap(bands(), v.price); if (b) o.price = b.k; }
      if (g('brand')) o.brand = v.brand;
      return qsOf(o);
    };
    const m = (v, skip) => SHOPS().clothing.match(Q(v, skip));
    const kidSize = (n, months) => {
      const c = CL();
      if (months) return n <= 6 ? c.BABY[0] : n <= 12 ? c.BABY[1] : n <= 18 ? c.BABY[2] : c.BABY[3];
      if (n < 2) return c.BABY[2];
      return c.AGES[Math.min(Math.floor((n - 2) / 2), c.AGES.length - 1)];
    };
    const AL = { xs: 'XS', s: 'S', m: 'M', l: 'L', xl: 'XL', xxl: 'XXL', xxxl: '3XL', small: 'S', medium: 'M', large: 'L', 'extra large': 'XL' };
    const parseSize = (t, v, opts) => {
      const low = t.toLowerCase();
      if (/\bplus[- ]?size(d|s)?\b|\bcurvy\b|\bcurve\b|\bextra large sizes?\b/.test(low)) return 'range:Plus sizes';
      if (/\b(petite|small sizes?)\b/.test(low)) return 'range:Small sizes';
      if (isKid(v) || (v.who === undefined && parseAge(low))) {
        let mm = low.match(/\b(\d{1,2})\s*(?:-|–|to)?\s*(?:\d{1,2})?\s*(months?|mo)\b/); if (mm) return kidSize(+mm[1], true);
        mm = low.match(/\b(\d{1,2})\s*(?:-|–|to)?\s*(?:\d{1,2})?\s*(?:years?|yrs?|y\/?o|y)\b/) || low.match(/\bage[d]?\s*(\d{1,2})\b/) || (opts && low.trim().match(/^(\d{1,2})$/));
        if (mm) return kidSize(+mm[1], false);
        return undefined;
      }
      const tr = low.trim();
      let mm = low.match(/\b(\d{2}\s?[a-d])\b/) ; if (mm && /\bbra|size|cup|band/.test(low + (opts ? ' size' : ''))) return mm[1].replace(/\s/g, '').toUpperCase();
      mm = low.match(/\b(?:size|sz|waist)\s*(?:is\s*)?(\d{2})\b/) || low.match(/\b(\d{2})\s*(?:waist|inch(?:es)?\b|in\b)/) || (opts && tr.match(/^(\d{2})$/));
      if (mm) { let n = +mm[1]; if (n < 26 || n > 48) return undefined; if (n % 2) n += 1; return String(n); }
      mm = low.match(/\b([2-6])\s?xl\b/); if (mm) return +mm[1] === 2 ? 'XXL' : mm[1] + 'XL';
      mm = low.match(/\b(xxxl|xxl|xl|xs)\b/); if (mm) return AL[mm[1]];
      mm = low.match(/\b(?:size|sz)\s*(?:is\s*)?(extra large|small|medium|large|s|m|l)\b/) || (opts && tr.match(/^(extra large|small|medium|large|s|m|l)$/));
      if (mm) return AL[mm[1]];
      return undefined;
    };
    D.clothing = {
      name: 'clothing', noun: 'styles', icon: '👕', chip: 'Clothing',
      words: /\b(clothes|clothing|apparel|garments?|outfits?|shirts?|t-?shirts?|tees?|polos?|trousers?|pants?|jeans|denims?|chinos?|cargos?|shorts|joggers?|track ?pants?|leggings?|tights|palazzos?|skirts?|dress(es)?|frocks?|gowns?|kurtas?|kurtis?|tops|tunics?|blouses?|hoodies?|sweatshirts?|sweaters?|jackets?|coats?|bombers?|puffers?|windcheaters?|innerwear|underwear|vests?|briefs?|boxers?|bras?|lingerie|nightwear|night ?suits?|pyjamas?|pajamas?|rompers?|bodysuits?|onesies?|plus[- ]size)\b/,
      ready: () => !!SHOPS().clothing,
      slots: [
        { k: 'who', label: 'who', q: () => 'Who is it for?', options: () => WHO.map(([v, label]) => ({ v, label })), parse: t => parseWho(t) || (parseAge(t) && /\b(years?|yrs?|months?|y\/?o)\b/i.test(t) ? 'kids' : undefined) },
        { k: 'type', label: 'type', q: () => 'What kind of clothing are you after?',
          options: v => { const have = new Set(m(v, ['type', 'size', 'price', 'brand']).map(p => p.cl.type)); const T = CL().T; return CL().TYPE_ORDER.filter(k => have.has(k)).map(k => ({ v: k, label: T[k].label })); },
          parse: t => { t = t.toLowerCase(); const h = TYPE_RE.clothing.find(([, re]) => re.test(t)); return h ? h[0] : undefined; } },
        { k: 'size', label: 'size', when: v => !!v.type,
          q: v => isKid(v) ? `How old is the child? I'll pick the right size${v.who === 'girls' ? ' for her' : v.who === 'boys' ? ' for him' : ''} — you can type an age like “6 years”.`
            : ['jeans', 'trousers', 'pants'].includes(v.type) || (v.type === 'jeans') ? 'What\'s your waist size, in inches? Choose Plus sizes or Small sizes to see a whole range.' : v.type === 'innerwear' && v.who === 'women' ? 'Which size? For bras this is band and cup, like 34B.' : 'Which size do you wear? Choose Plus sizes or Small sizes to see a whole range.',
          options: v => {
            const items = m(v, ['size', 'price', 'brand']), set = new Set(), cls = new Set();
            items.forEach(p => p.cl.sizes.forEach(z => { if (!p.cl.soldOut.includes(z)) { set.add(z); cls.add(CL().classOf(z, p.cl.system)); } }));
            const ord = CL().SIZE_ORDER, out = [];
            if (!isKid(v)) { if (cls.has('Small sizes')) out.push({ v: 'range:Small sizes', label: 'Small sizes' }); if (cls.has('Plus sizes')) out.push({ v: 'range:Plus sizes', label: 'Plus sizes' }); }
            [...set].sort((a, b) => ord.indexOf(a) - ord.indexOf(b)).forEach(z => out.push({ v: z, label: z }));
            return out;
          }, parse: parseSize },
        { k: 'price', label: 'budget', q: () => 'What\'s your budget?', options: v => bandsOf(m(v, ['price', 'brand']), bands()).map(b => ({ v: bandVal(b), label: b.label })), parse: t => parseBudget(t) },
        { k: 'brand', label: 'brand', opt: true, q: () => 'Which brand?', options: v => uniq(m(v, ['brand']).map(p => p.brand)).slice(0, 12).map(b => ({ v: b, label: b })), parse: t => parseBrand(t, uniq((window.CLOTHES || []).map(p => p.brand).filter(b => !['Only', 'W', 'Max'].includes(b)))) }
      ],
      list: v => m(v), url: v => 'clothing.html?' + Q(v)
    };
  }

  /* ---------- everything that lives on the plain category page ---------- */
  function catDomain(id, cat, o) {
    const bandsAll = o.bands || mkBands([[0, 2000], [2000, 5000], [5000, 10000], [10000, 25000], [25000, 50000], [50000, Infinity]]);
    const base = v => P.filter(p => p.cat === cat);
    const subs = () => uniq(base().map(p => p.sub).filter(Boolean));
    const items = (v, skip = []) => base().filter(p => (skip.includes('sub') || !v.sub || p.sub === v.sub) && (skip.includes('price') || inBand(p, v.price)) && (skip.includes('brand') || !v.brand || p.brand === v.brand));
    D[id] = {
      name: o.name, noun: o.noun || 'products', icon: o.icon, chip: o.chip, words: o.words, ready: () => true,
      slots: [
        { k: 'sub', label: 'type', when: () => subs().length > 1, q: () => o.subQ, options: v => subs().filter(s => items(v, ['sub', 'price', 'brand']).some(p => p.sub === s)).map(s => ({ v: s, label: subLabel(s) + (subTip(s) ? ' · ' + subTip(s) : '') })),
          parse: t => { t = t.toLowerCase(); const hit = subs().find(s => SUB_RE[s] && SUB_RE[s].test(t)); return hit; } },
        { k: 'price', label: 'budget', q: () => 'What\'s your budget?', options: v => bandsOf(items(v, ['price', 'brand']), bandsAll).map(b => ({ v: bandVal(b), label: b.label })), parse: t => parseBudget(t) },
        { k: 'brand', label: 'brand', opt: true, q: () => 'Which brand?', options: v => { const ord = window.BRAND_ORDER || []; return uniq(items(v, ['brand']).map(p => p.brand)).sort((a, b) => ((ord.indexOf(a) + 1) || 99) - ((ord.indexOf(b) + 1) || 99)).slice(0, 12).map(b => ({ v: b, label: b })); }, parse: t => parseBrand(t, uniq(base().map(p => p.brand))) }
      ],
      list: v => items(v).sort(byScore),
      url: v => {
        const q = { cat }; if (v.sub) q.sub = v.sub; if (v.brand) q.brand = v.brand;
        if (v.price) { const pr = v.price; if (pr.tier) { const b = snap(bandsAll, pr); if (b) { q.min = b.lo || ''; q.max = b.hi === Infinity ? '' : b.hi; } } else { if (pr.min != null) q.min = pr.min; if (pr.max != null) q.max = pr.max; } }
        return 'category.html?' + qsOf(q);
      }
    };
  }
  catDomain('phones', 'mobiles', { name: 'phones', noun: 'phones', icon: '📱', chip: 'Phones', words: /\b(phones?|mobiles?|smart ?phones?|iphones?|android|5g|galaxy|pixel|redmi|oneplus|realme)\b/, bands: mkBands([[0, 20000], [20000, 30000], [30000, 50000], [50000, 80000], [80000, Infinity]]) });
  catDomain('audio', 'audio', { name: 'audio', noun: 'products', icon: '🎧', chip: 'Headphones & speakers', words: /\b(headphones?|earphones?|earbuds?|tws|air ?pods|speakers?|sound ?bars?|home theat(?:re|er)|neck ?bands?|audio|buds)\b/, subQ: 'What kind of audio gear?' });
  catDomain('wearables', 'wearables', { name: 'wearables', noun: 'products', icon: '⌚', chip: 'Smartwatches', words: /\b(smart ?watch(es)?|watch(es)?|fitness (bands?|trackers?)|wearables?|smart ?rings?)\b/, subQ: 'What kind of wearable?' });
  catDomain('computers', 'computers', { name: 'computer accessories', noun: 'products', icon: '🖥️', chip: 'Computer accessories', words: /\b(monitors?|keyboards?|mouse|mice|ssd|hard ?(disk|drive)s?|hdd|pen ?drives?|power ?banks?|chargers?|webcams?|accessor(y|ies)|desktops?)\b/, subQ: 'What are you looking for?' });
  catDomain('home', 'home', { name: 'home & kitchen', noun: 'products', icon: '🏠', chip: 'Home & kitchen', words: /\b(kitchen|mixers?|grinders?|kettles?|air ?fryers?|coffee|espresso|vacuum|purifiers?|cookers?|toasters?|ovens?|blenders?|appliances?|home)\b/, subQ: 'What do you need for home?' });

  /* order matters: the first match wins ("gaming laptop bag" is a bag) */
  const ORDER = ['bags', 'laptops', 'footwear', 'clothing', 'phones', 'wearables', 'audio', 'computers', 'home'];
  const MENU = ['phones', 'laptops', 'footwear', 'clothing', 'bags', 'audio', 'wearables', 'computers', 'home'];

  const CLOTHES = /\b(sarees?|saris?|lehengas?|blazers?|suits?|socks|sherwanis?|dupattas?|scarf|scarves|ties?|belts?|wallets?|jewel+e?ry|necklaces?|rings?|earrings?|bracelets?|sunglasses)\b/;
  const OTHER = /\b(tv|television|fridge|refrigerators?|washing machines?|acs?|cameras?|dslr|books?|toys?|groceries|grocery|furniture|sofa|mattress|tablets?|ipads?|printers?)\b/;

  function detect(t) {
    t = t.toLowerCase();
    if (/\b(chargers?|power ?banks?|cables?|adapters?)\b/.test(t)) return 'computers';
    for (const id of ORDER) if (D[id].words.test(t) && D[id].ready()) return id;
    return null;
  }

  /* ==========================================================
     3. THE CONVERSATION
     ========================================================== */
  const S = { dom: null, v: {}, pending: null, opts: null, done: false, lastUrl: null };
  let busy = Promise.resolve();
  const enqueue = fn => (busy = busy.then(fn).catch(() => {}));
  const first = () => { const u = A.getUser(); return u && u.name ? u.name.trim().split(/\s+/)[0] : ''; };

  let ui = {};
  const scroll = () => { ui.log.scrollTo({ top: ui.log.scrollHeight, behavior: reduce() ? 'auto' : 'smooth' }); };
  const wait = ms => new Promise(r => setTimeout(r, reduce() ? 0 : ms));
  function add(cls, html) {
    const d = document.createElement('div'); d.className = 'ag-m ' + cls; d.innerHTML = html; ui.log.appendChild(d); requestAnimationFrame(scroll); return d;
  }
  /* agent speaks: typing dots, then the message */
  async function say(html, extra) {
    const t = add('ag-m--bot ag-m--typing', '<span class="ag-dots"><i></i><i></i><i></i></span>');
    await wait(Math.min(950, 360 + html.replace(/<[^>]+>/g, '').length * 5));
    t.className = 'ag-m ag-m--bot'; t.innerHTML = `<div class="ag-b">${html}</div>`;
    if (extra) extra(t);
    scroll(); return t;
  }
  function user(text) { add('ag-m--me', `<div class="ag-b">${esc(text)}</div>`); }

  let gid = 0; const handlers = {};
  function chips(list, pick) {
    const id = ++gid; handlers[id] = { list, pick };
    const html = list.map((c, i) => c.href
      ? `<a class="ag-chip ag-chip--link" href="${esc(c.href)}" style="--i:${i}">${c.icon ? `<span aria-hidden="true">${c.icon}</span>` : ''}${esc(c.label)}</a>`
      : `<button type="button" class="ag-chip${c.ghost ? ' ag-chip--ghost' : ''}" data-g="${id}" data-i="${i}" style="--i:${i}">${c.icon ? `<span aria-hidden="true">${c.icon}</span>` : ''}${esc(c.label)}</button>`).join('');
    return add('ag-chips', html);
  }

  /* ----- greeting ----- */
  async function greet(first_) {
    reset(false);
    const n = first();
    await say(`${first_ ? `Hi ${esc(n || 'there')}! 👋` : `Hi${n ? ' ' + esc(n) : ''}! 👋`} I'm your shopping assistant. <b>What are you looking for today?</b>`);
    await say('Tell me in your own words — like <i>“black sling bag under ₹2,000”</i>, <i>“running shoes for men, size 9”</i> or <i>“plus-size kurta for women”</i> — or pick a category. I\'ll ask a few quick questions and open the page with the right filters.');
    chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label));
    const rec = store.get('agent:recent', []);
    if (rec.length) { await wait(200); add('ag-sub', 'Pick up where you left off'); chips(rec.slice(0, 3).map(r => ({ label: r.label, href: r.url, icon: '↺' }))); }
  }

  function reset(clear = true) {
    S.dom = null; S.v = {}; S.pending = null; S.opts = null; S.done = false;
    if (clear) ui.log.innerHTML = '';
  }

  /* ----- starting a search ----- */
  function start(id, said, text) {
    enqueue(async () => {
      if (said) user(said);
      S.dom = id; S.v = {}; S.pending = null; S.done = false;
      if (text) learn(text);
      await say(text ? `Got it — ${D[id].name}. Let me narrow it down.` : `${D[id].icon} Great, let's find the right ${D[id].name}.`);
      await advance();
    });
  }

  /* pull every slot we can out of a sentence */
  function learn(t) {
    const d = D[S.dom], v = S.v; if (d.sniff) d.sniff(t, v);
    for (const s of d.slots) {
      if (s.when && !s.when(v)) continue;
      const val = s.parse ? s.parse(t, v, null) : undefined;
      if (val !== undefined) v[s.k] = val;
    }
    if (S.dom === 'footwear' && v.who === undefined) { const a = parseAge(t); if (a) { v.who = 'kids'; v.age = a; } }
    if (S.dom === 'footwear' && ['kids', 'boys', 'girls'].includes(v.who) && v.age === undefined) { const a = parseAge(t); if (a) v.age = a; }
  }

  /* find the next question that still matters */
  async function advance() {
    const d = D[S.dom], v = S.v;
    for (const s of d.slots) {
      if (s.opt) continue;
      if (s.when && !s.when(v)) continue;
      if (v[s.k] !== undefined) continue;
      const opts = s.options(v);
      if (opts.length === 0) { v[s.k] = null; continue; }
      if (s.auto && opts.length === 1) { v[s.k] = opts[0].v; continue; }
      return ask(s, opts);
    }
    return result();
  }

  async function ask(s, opts) {
    S.pending = s; S.opts = opts;
    await say(esc(typeof s.q === 'function' ? s.q(S.v) : s.q));
    const skipLabel = s.k === 'price' ? 'Any budget' : s.k === 'who' ? (S.dom === 'footwear' || S.dom === 'clothing' ? null : 'Anyone') : 'Not sure';
    const list = opts.map(o => ({ label: o.label, o })).concat(skipLabel ? [{ label: skipLabel, ghost: true, skip: true }] : []);
    chips(list, c => choose(s, c));
  }

  function choose(s, c) {
    enqueue(async () => {
      user(c.label);
      S.v[s.k] = c.skip ? null : c.o.v; S.pending = null;
      if (s.k === 'who' && !c.skip && ['kids'].includes(c.o.v)) { /* age gets asked next */ }
      await advance();
    });
  }

  function labelOf(d, v, s) {
    const val = v[s.k]; if (val == null) return null;
    if (s.k === 'price') return priceText(val);
    if (s.k === 'who') return { men: 'Men', women: 'Women', boys: 'Boys', girls: 'Girls', kids: 'Kids' }[val] || null;
    if (s.k === 'size' && d.name === 'footwear') return 'UK ' + val;
    if (s.k === 'size' && d.name === 'clothing') return String(val).startsWith('range:') ? String(val).slice(6) : (['kids', 'boys', 'girls'].includes(v.who) ? 'Age ' : 'Size ') + val;
    if (s.k === 'brand') return val;
    if (s.k === 'lap') return 'Fits ' + val + ' laptop';
    if (s.k === 'sub') return subLabel(val);
    try { const o = s.options(v).find(x => x.v === val || (typeof x.v === 'object' && x.v && x.v.key === val.key)); if (o) return o.label.split(' · ')[0]; } catch (e) { /* fall through */ }
    return String(val);
  }

  /* ----- showing what we found ----- */
  async function result() {
    const d = D[S.dom], v = S.v; S.pending = null;
    let list = d.list(v); const dropped = [];
    if (!list.length) {
      for (const k of ['brand', 'size', 'ram', 'cap', 'lap', 'price', 'age', 'sub', 'type']) {
        if (list.length) break;
        const s = d.slots.find(x => x.k === k); if (!s || v[k] == null) continue;
        dropped.push(labelOf(d, v, s)); v[k] = null; list = d.list(v);
      }
    }
    if (!list.length) {
      await say('Hmm, I couldn\'t find anything for that. Want to try something else?');
      chips([{ label: 'Start over', ghost: true, restart: true }], () => ask0());
      return;
    }
    S.done = true;
    const tags = d.slots.map(s => labelOf(d, v, s)).filter(Boolean);
    const who = v.who ? ({ men: 'Men', women: 'Women', boys: 'Boys', girls: 'Girls', kids: 'Kids' }[v.who]) : null;
    if (who && !tags.includes(who)) tags.unshift(who);
    const pick = (v.price && !v.price.key ? list.filter(p => inBand(p, v.price)) : []);
    const top = (pick.length ? pick : list).slice(0, 3);
    const n = list.length, url = d.url(v);
    S.lastUrl = url;
    const snapped = v.price && !v.price.key && SHOPS()[S.dom] && SHOPS()[S.dom].prices ? snap(toBands(SHOPS()[S.dom].prices), v.price) : null;
    let msg = dropped.length ? `Nothing matched <i>everything</i>, so I let go of <b>${esc(dropped.join(', '))}</b>. ` : '';
    msg += `Here ${n === 1 ? 'is' : 'are'} <b>${n}</b> ${esc(n === 1 ? d.noun.replace(/s$/, '') : d.noun)} for you.`;
    if (snapped && pick.length) msg += ` The page groups prices in bands, so it will show the closest one (${esc(snapped.label)}); my top picks below stay within your budget.`;
    await say(msg, el => {
      const b = el.querySelector('.ag-b');
      if (tags.length) b.insertAdjacentHTML('beforeend', `<div class="ag-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>`);
      b.insertAdjacentHTML('beforeend', `<div class="ag-cards">${top.map(cardHTML).join('')}</div>`);
      b.insertAdjacentHTML('beforeend', `<a class="ag-cta" href="${esc(url)}" data-go>Show all ${n} ${n === 1 ? 'result' : 'results'}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`);
    });
    const label = tags.join(' · ') || d.chip;
    S.recent = { label: `${d.icon} ${label}`.slice(0, 48), url };
    const again = d.slots.filter(s => !s.opt && s.k !== 'who' && s.k !== 'age' && v[s.k] != null && (!s.when || s.when(v))).slice(0, 2).map(s => ({ label: `Change ${s.label}`, ghost: true, re: s }));
    const brand = d.slots.find(s => s.k === 'brand');
    if (brand && !v.brand && uniq(list.map(p => p.brand)).length > 1) again.push({ label: 'Pick a brand', ghost: true, re: brand });
    again.push({ label: 'New search', ghost: true, restart: true });
    chips(again, c => { if (c.restart) return ask0(); reask(c.re, c.label); });
  }

  function cardHTML(p) {
    const dis = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
    return `<a class="ag-card" href="product.html?id=${esc(p.id)}" data-go>
      <span class="ag-card__img">${A.img(p, 0, 200, 'width="96" height="96" loading="lazy"')}</span>
      <span class="ag-card__b">${esc(p.brand)}</span>
      <span class="ag-card__n">${esc(p.name)}</span>
      <span class="ag-card__p"><b>${inr(p.price)}</b>${dis ? `<em>${dis}% off</em>` : ''}</span>
      <span class="ag-card__r">★ ${p.rating}</span></a>`;
  }

  function reask(s, said) {
    enqueue(async () => {
      user(said); const v = S.v; v[s.k] = undefined;
      if (s.k === 'brand') { const o = s.options(v); if (o.length < 2) { v.brand = null; return result(); } }
      const o = s.options(v); if (!o.length) { v[s.k] = null; return result(); }
      await ask(s, o);
    });
  }
  function ask0() {
    enqueue(async () => {
      user('New search'); reset(false);
      await say('Sure — what would you like to find?');
      chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label));
    });
  }

  /* ----- free text ----- */
  function fuzzy(opts, t) {
    t = t.toLowerCase().trim(); if (!t) return null;
    const stop = new Set(['the', 'and', 'for', 'with', 'a', 'an', 'of', 'in', 'to', 'yrs', 'yr', 'uk']);
    let best = null, bs = 0;
    for (const o of opts) {
      const w = o.label.toLowerCase().replace(/[^a-z0-9₹ ]/g, ' ').split(/\s+/).filter(x => x.length > 2 && !stop.has(x));
      let sc = w.filter(x => t.includes(x)).length; if (o.label.toLowerCase() === t) sc += 3;
      if (sc > bs) { bs = sc; best = o; }
    }
    return bs ? best : null;
  }

  function onText(text) {
    const t = text.trim(); if (!t) return;
    enqueue(async () => {
      user(t);
      const low = t.toLowerCase();
      if (/^(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b/.test(low) && t.length < 24) { return greet(false); }
      if (/^(thanks|thank you|thx|ok(ay)?|cool|great|nice|bye)\b/.test(low) && t.length < 24) { return say('Happy to help! Ask me for anything else whenever you like. 😊'); }
      if (/\b(start over|new search|reset|something else|restart)\b/.test(low)) { reset(false); await say('Okay, fresh start. What are you looking for?'); chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label)); return; }
      if (/\b(track|where is my order|order status|my orders?)\b/.test(low)) { await say('You can see every order and its live tracking here.'); chips([{ label: 'Open my orders', href: 'account.html#orders', icon: '📦' }]); return; }
      if (/\b(return|refund|replace|cancel|complaint|customer care|help|support)\b/.test(low) && !detect(low)) { await say('A real person can help with orders, returns and refunds — the help centre has the fastest routes.'); chips([{ label: 'Open the help centre', href: 'help.html', icon: '💬' }, { label: 'My orders', href: 'account.html#orders', icon: '📦' }]); return; }
      if (/\b(deals?|offers?|discounts?|sale)\b/.test(low) && !detect(low)) { await say('Here are today\'s top deals.'); chips([{ label: 'See today\'s deals', href: 'index.html#deals', icon: '🔥' }]); return; }

      const dom = detect(low);
      if (!dom && CLOTHES.test(low)) {
        await say('That one isn\'t in this concept store yet — I can help with clothing, shoes, bags and more. Here\'s what I can search for:');
        chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label)); return;
      }
      if (!dom && OTHER.test(low)) {
        await say('That one isn\'t in this concept store. I can help with these:');
        chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label)); return;
      }
      /* while a question is open, answer it first */
      if (S.pending && (!dom || dom === S.dom)) {
        const s = S.pending;
        if (SKIP_RE.test(t)) { S.v[s.k] = null; S.pending = null; return advance(); }
        let val = s.parse ? s.parse(t, S.v, S.opts) : undefined;
        if (val !== undefined && (s.k === 'size' || s.k === 'who' || s.k === 'type' || s.k === 'age') && s.options) { /* accept as typed */ }
        if (val === undefined) { const o = fuzzy(S.opts, t); if (o) val = o.v; }
        if (val !== undefined) { S.v[s.k] = val; S.pending = null; learn(t); return advance(); }
      }
      if (dom && (dom !== S.dom || S.done)) {
        if (dom !== S.dom) { S.dom = dom; S.v = {}; }
        S.pending = null; S.done = false; learn(t);
        await say(`Got it — ${D[dom].name}.`); return advance();
      }
      if (S.dom && S.done) {                       // refine the last result: "under 3000", "only Nike", "size 8"
        const before = JSON.stringify(S.v); learn(t);
        if (JSON.stringify(S.v) !== before) { S.done = false; await say('Updated — here\'s the new set.'); return advance(); }
      }
      if (S.dom && S.pending) { await say('I didn\'t quite catch that — tap one of the options above, or type it another way.'); return; }
      /* last resort: closest products by name */
      const words = low.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2);
      const hits = P.map(p => ({ p, s: words.filter(w => (p.brand + ' ' + p.name + ' ' + p.title).toLowerCase().includes(w)).length })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || byScore(a.p, b.p)).slice(0, 3);
      if (hits.length) {
        await say('I\'m not sure which category you mean, but these look closest:', el => el.querySelector('.ag-b').insertAdjacentHTML('beforeend', `<div class="ag-cards">${hits.map(h => cardHTML(h.p)).join('')}</div>`));
        chips(MENU.filter(id => D[id].ready()).slice(0, 8).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label)); return;
      }
      await say('I didn\'t find a match for that. Pick a category and I\'ll guide you from there:');
      chips(MENU.filter(id => D[id].ready()).map(id => ({ label: D[id].chip, icon: D[id].icon, id })), c => start(c.id, c.label));
    });
  }

  /* ==========================================================
     4. THE PANEL
     ========================================================== */
  const SPARK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9z"/><path d="M19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z" opacity=".7"/></svg>';
  let open = false, lastFocus = null;

  function build() {
    if (PAGE === 'login') return false;
    const fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'ag-fab'; fab.id = 'agFab'; fab.setAttribute('aria-label', 'Open shopping assistant'); fab.setAttribute('aria-haspopup', 'dialog'); fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = `<span class="ag-fab__ic">${SPARK}</span><span class="ag-fab__t">Ask me to find it</span>`;
    const bg = document.createElement('div'); bg.className = 'ag-bg'; bg.hidden = true;
    const panel = document.createElement('section');
    panel.className = 'ag'; panel.id = 'ag'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Shopping assistant'); panel.tabIndex = -1;
    panel.innerHTML = `
      <header class="ag__head"><span class="ag__grab" aria-hidden="true"></span>
        <span class="ag__av" aria-hidden="true">${SPARK}</span>
        <div class="ag__who"><b>Shopping assistant</b><small>Guided search · runs on your device</small></div>
        <button type="button" class="ag__ib" id="agReset" aria-label="Start over"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
        <button type="button" class="ag__ib" id="agClose" aria-label="Close assistant"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </header>
      <div class="ag__log" id="agLog" role="log" aria-live="polite" aria-relevant="additions"></div>
      <form class="ag__form" id="agForm" autocomplete="off">
        <label class="sr-only" for="agIn">Tell me what you want to buy</label>
        <input id="agIn" type="text" inputmode="text" enterkeyhint="send" placeholder="e.g. black sling bag under ₹2,000" maxlength="160">
        <button type="submit" class="ag__send" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>`;
    document.body.append(bg, panel, fab);
    ui = { fab, bg, panel, log: $('#agLog'), input: $('#agIn') };

    fab.addEventListener('click', () => toggle(true));
    $('#agClose').addEventListener('click', () => toggle(false));
    bg.addEventListener('click', () => toggle(false));
    $('#agReset').addEventListener('click', () => { reset(true); greet(false); });
    $('#agForm').addEventListener('submit', e => { e.preventDefault(); const t = ui.input.value; ui.input.value = ''; onText(t); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) toggle(false); });

    ui.log.addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) { if (S.recent && go.classList.contains('ag-cta')) { const r = store.get('agent:recent', []).filter(x => x.url !== S.recent.url); r.unshift(S.recent); store.set('agent:recent', r.slice(0, 4)); } return; }
      const b = e.target.closest('.ag-chip[data-g]'); if (!b) return;
      const h = handlers[b.dataset.g], c = h && h.list[+b.dataset.i]; if (!c) return;
      const row = b.parentElement; if (row.classList.contains('is-used')) return;
      row.classList.add('is-used'); b.classList.add('is-picked');
      if (c.id) return start(c.id, c.label.replace(/^[^\w₹]+/, ''));
      h.pick(c);
    });

    /* swipe down on the header to close (phones) */
    let y0 = null, dy = 0; const head = $('.ag__head', panel);
    const phone = () => matchMedia('(max-width: 760px)').matches;
    head.addEventListener('touchstart', e => { if (!phone() || e.target.closest('button')) return; y0 = e.touches[0].clientY; dy = 0; panel.style.transition = 'none'; }, { passive: true });
    head.addEventListener('touchmove', e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    const end = () => { if (y0 === null) return; y0 = null; panel.style.transition = ''; panel.style.transform = ''; if (dy > 90) toggle(false); };
    head.addEventListener('touchend', end); head.addEventListener('touchcancel', end);

    /* keep the panel above the on-screen keyboard */
    if (window.visualViewport) {
      const fit = () => panel.style.setProperty('--vvh', window.visualViewport.height + 'px');
      window.visualViewport.addEventListener('resize', fit); fit();
    }
    return true;
  }

  function toggle(on) {
    if (on === open) return; open = on;
    const { panel, fab, bg } = ui;
    if (on) {
      lastFocus = document.activeElement;
      panel.hidden = false; bg.hidden = false; void panel.offsetWidth;
      panel.classList.add('is-open'); bg.classList.add('is-on'); fab.setAttribute('aria-expanded', 'true'); fab.classList.add('is-hidden');
      if (matchMedia('(max-width: 760px)').matches) document.body.classList.add('ag-lock');
      if (!ui.log.children.length) greet(S.firstGreet);
      setTimeout(() => { try { ui.input.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, reduce() ? 0 : 380);
    } else {
      panel.classList.remove('is-open'); bg.classList.remove('is-on'); fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('is-hidden');
      document.body.classList.remove('ag-lock');
      setTimeout(() => { if (!open) { panel.hidden = true; bg.hidden = true; } }, reduce() ? 0 : 380);
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ } } else fab.focus({ preventScroll: true });
    }
  }

  /* ==========================================================
     5. START-UP — opens on its own right after sign-in
     ========================================================== */
  function init() {
    if (!build()) return;
    let greeted = false;
    try { greeted = sessionStorage.getItem('agent:greet') === '1'; if (greeted) sessionStorage.removeItem('agent:greet'); } catch (e) { /* ignore */ }
    S.firstGreet = true;
    if (greeted && A.getUser()) setTimeout(() => toggle(true), reduce() ? 100 : 900);
    else {
      /* a short hello on the button, once per visit */
      let said = false; try { said = sessionStorage.getItem('agent:hello') === '1'; sessionStorage.setItem('agent:hello', '1'); } catch (e) { /* ignore */ }
      if (!said) { setTimeout(() => ui.fab.classList.add('is-hello'), 2500); setTimeout(() => ui.fab.classList.remove('is-hello'), 7000); }
    }
    const qp = new URLSearchParams(location.search); if (qp.get('assistant') === '1') toggle(true);
  }
  window.ShoppingAgent = { open: () => ui.fab && toggle(true), close: () => ui.fab && toggle(false), ask: t => ui.fab && (toggle(true), onText(t)), _debug: { parseBudget, parseWho, parseAge, detect, snap, D, state: S } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();