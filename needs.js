/* ==========================================================
   needs.js — "Shop by need": Sound, Kitchen & smart home,
   Work & study, Fitness & wearables. Each need has its own
   sub-categories (speakers, true wireless, neckbands …).

   • Adds the products for every sub-category (sample prices,
     ratings and counts — headline specs only).
   • Draws their pictures in code (window.itemArt), the same way
     the phones are drawn, so every product has an image.
   • Registers the need.html page on window.PAGES.
   ========================================================== */
(() => {
  'use strict';
  const P = window.PRODUCTS; if (!P) return;

  /* ---------- 1. drawn product art ---------- */
  const hex = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const shade = (c, k) => toHex(hex(c).map(v => k >= 0 ? v + (255 - v) * k : v * (1 + k)));
  const enc = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const grad = (id, c, a = .22, b = -.22, vertical = true) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 1}"><stop offset="0" stop-color="${shade(c, a)}"/><stop offset="1" stop-color="${shade(c, b)}"/></linearGradient>`;
  const dots = (id, c) => `<pattern id="${id}" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="2.4" fill="${c}"/></pattern>`;

  const SHAPES = {
    speaker: (c1, c2, id) => ({ defs: grad('b' + id, c1) + dots('d' + id, shade(c1, -.45)),
      g: `<rect x="120" y="205" width="360" height="190" rx="80" fill="url(#b${id})"/><rect x="165" y="228" width="270" height="144" rx="52" fill="url(#d${id})"/>
          <rect x="120" y="205" width="40" height="190" rx="20" fill="${c2}"/><rect x="440" y="205" width="40" height="190" rx="20" fill="${c2}"/>
          <path d="M470 250 C520 250 520 170 470 170" fill="none" stroke="${c2}" stroke-width="12" stroke-linecap="round"/><circle cx="300" cy="212" r="5" fill="${shade(c2, .5)}"/>` }),
    tws: (c1, c2, id) => ({ defs: grad('b' + id, c1), g:
      `<rect x="150" y="300" width="300" height="150" rx="64" fill="url(#b${id})"/><path d="M150 340 Q300 300 450 340" fill="none" stroke="${c2}" stroke-width="6"/><circle cx="300" cy="400" r="10" fill="${c2}"/>
       <g fill="url(#b${id})"><rect x="204" y="190" width="24" height="112" rx="12"/><circle cx="216" cy="190" r="42"/><rect x="372" y="190" width="24" height="112" rx="12"/><circle cx="384" cy="190" r="42"/></g>
       <circle cx="216" cy="190" r="16" fill="${c2}"/><circle cx="384" cy="190" r="16" fill="${c2}"/>` }),
    neckband: (c1, c2, id) => ({ defs: grad('b' + id, c1, .15, -.2, false), g:
      `<path d="M150 150 C140 440 460 440 450 150" fill="none" stroke="url(#b${id})" stroke-width="40" stroke-linecap="round"/><path d="M150 150 C140 440 460 440 450 150" fill="none" stroke="${c2}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
       <circle cx="150" cy="150" r="36" fill="${c2}"/><circle cx="450" cy="150" r="36" fill="${c2}"/><circle cx="150" cy="150" r="14" fill="${shade(c1, -.4)}"/><circle cx="450" cy="150" r="14" fill="${shade(c1, -.4)}"/>
       <rect x="110" y="250" width="30" height="64" rx="12" fill="${c1}"/><rect x="460" y="250" width="30" height="64" rx="12" fill="${c1}"/>` }),
    overear: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.25, false), g:
      `<path d="M150 330 C140 80 460 80 450 330" fill="none" stroke="url(#b${id})" stroke-width="36" stroke-linecap="round"/><path d="M168 300 C170 130 430 130 432 300" fill="none" stroke="${c2}" stroke-width="12" stroke-linecap="round" opacity=".9"/>
       <rect x="104" y="290" width="104" height="170" rx="48" fill="url(#b${id})"/><rect x="392" y="290" width="104" height="170" rx="48" fill="url(#b${id})"/>
       <ellipse cx="206" cy="375" rx="26" ry="62" fill="${c2}"/><ellipse cx="394" cy="375" rx="26" ry="62" fill="${c2}"/><circle cx="144" cy="375" r="9" fill="${shade(c1, .45)}"/><circle cx="456" cy="375" r="9" fill="${shade(c1, .45)}"/>` }),
    soundbar: (c1, c2, id) => ({ defs: grad('b' + id, c1) + dots('d' + id, shade(c1, -.5)), g:
      `<rect x="50" y="240" width="500" height="110" rx="42" fill="url(#b${id})"/><rect x="86" y="260" width="428" height="70" rx="28" fill="url(#d${id})"/>
       <circle cx="518" cy="295" r="6" fill="${c2}"/><rect x="110" y="350" width="40" height="14" rx="6" fill="${shade(c1, -.4)}"/><rect x="450" y="350" width="40" height="14" rx="6" fill="${shade(c1, -.4)}"/>
       <rect x="250" y="400" width="100" height="120" rx="18" fill="url(#b${id})" opacity=".0"/>` }),
    smartspeaker: (c1, c2, id) => ({ defs: `<radialGradient id="b${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${shade(c1, .3)}"/><stop offset="1" stop-color="${shade(c1, -.3)}"/></radialGradient>` + dots('d' + id, shade(c1, -.5)), g:
      `<circle cx="300" cy="320" r="160" fill="url(#b${id})"/><circle cx="300" cy="320" r="160" fill="url(#d${id})" opacity=".55"/>
       <path d="M160 360 A150 150 0 0 0 440 360" fill="none" stroke="${c2}" stroke-width="12" stroke-linecap="round"/><ellipse cx="300" cy="190" rx="64" ry="12" fill="${shade(c1, -.5)}" opacity=".7"/>
       <circle cx="262" cy="188" r="8" fill="${shade(c1, .5)}"/><circle cx="338" cy="188" r="8" fill="${shade(c1, .5)}"/>` }),
    camera: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12), g:
      `<rect x="224" y="388" width="152" height="48" rx="16" fill="${shade(c1, -.18)}"/><rect x="262" y="344" width="76" height="54" rx="12" fill="${shade(c1, -.1)}"/>
       <circle cx="300" cy="250" r="128" fill="url(#b${id})"/><circle cx="300" cy="250" r="84" fill="#10151c"/><circle cx="300" cy="250" r="56" fill="#1d2733"/><circle cx="300" cy="250" r="26" fill="${c2}"/><circle cx="282" cy="232" r="9" fill="#fff" opacity=".8"/>
       <circle cx="396" cy="170" r="7" fill="${c2}"/>` }),
    plug: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.08), g:
      `<rect x="250" y="420" width="26" height="60" rx="6" fill="#aab2bd"/><rect x="324" y="420" width="26" height="60" rx="6" fill="#aab2bd"/>
       <rect x="170" y="170" width="260" height="260" rx="56" fill="url(#b${id})"/><circle cx="300" cy="300" r="82" fill="${shade(c1, -.1)}"/><circle cx="300" cy="300" r="64" fill="${shade(c1, -.28)}"/>
       <rect x="262" y="276" width="14" height="40" rx="5" fill="#2a2f36"/><rect x="324" y="276" width="14" height="40" rx="5" fill="#2a2f36"/><circle cx="300" cy="196" r="8" fill="${c2}"/>` }),
    airfryer: (c1, c2, id) => ({ defs: grad('b' + id, c1, .18, -.25), g:
      `<rect x="160" y="130" width="280" height="320" rx="70" fill="url(#b${id})"/><rect x="190" y="160" width="220" height="52" rx="20" fill="${shade(c1, -.5)}"/>
       <circle cx="226" cy="186" r="9" fill="${c2}"/><circle cx="262" cy="186" r="9" fill="${shade(c2, .3)}"/><rect x="304" y="178" width="80" height="16" rx="8" fill="${c2}" opacity=".8"/>
       <rect x="190" y="240" width="220" height="170" rx="30" fill="${shade(c1, -.32)}"/><rect x="250" y="268" width="100" height="22" rx="11" fill="${shade(c1, .25)}"/><rect x="190" y="440" width="40" height="18" rx="8" fill="#222"/><rect x="370" y="440" width="40" height="18" rx="8" fill="#222"/>` }),
    mixer: (c1, c2, id) => ({ defs: grad('b' + id, c1, .15, -.22) + `<linearGradient id="j${id}" x1="0" x2="1"><stop offset="0" stop-color="#e8edf2"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#c3ccd6"/></linearGradient>`, g:
      `<rect x="150" y="380" width="300" height="86" rx="30" fill="url(#b${id})"/><circle cx="224" cy="423" r="22" fill="${c2}"/><rect x="288" y="410" width="110" height="26" rx="13" fill="${shade(c1, -.4)}"/>
       <path d="M200 150 L400 150 L376 384 L224 384 Z" fill="url(#j${id})" stroke="#aeb8c3" stroke-width="4"/><rect x="190" y="116" width="220" height="42" rx="16" fill="${c2}"/><path d="M400 200 C470 200 470 320 388 320" fill="none" stroke="${c1}" stroke-width="18" stroke-linecap="round"/>` }),
    robovac: (c1, c2, id) => ({ defs: `<radialGradient id="b${id}" cx=".4" cy=".3"><stop offset="0" stop-color="${shade(c1, .25)}"/><stop offset="1" stop-color="${shade(c1, -.3)}"/></radialGradient>`, g:
      `<circle cx="300" cy="310" r="190" fill="url(#b${id})"/><circle cx="300" cy="310" r="160" fill="none" stroke="${c2}" stroke-width="8" opacity=".85"/><circle cx="300" cy="310" r="52" fill="${shade(c1, -.4)}"/><circle cx="300" cy="310" r="30" fill="${c2}"/>
       <circle cx="300" cy="190" r="26" fill="${shade(c1, -.35)}"/><path d="M130 400 A190 190 0 0 0 470 400" fill="none" stroke="${shade(c1, -.55)}" stroke-width="14" stroke-linecap="round"/><circle cx="408" cy="236" r="6" fill="${c2}"/>` }),
    stickvac: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.2, false), g:
      `<rect x="268" y="76" width="64" height="64" rx="24" fill="${shade(c1, -.3)}"/><rect x="262" y="120" width="76" height="220" rx="34" fill="url(#b${id})"/><rect x="236" y="230" width="128" height="120" rx="34" fill="${c2}"/>
       <rect x="288" y="340" width="24" height="76" rx="10" fill="${shade(c1, -.2)}"/><rect x="170" y="410" width="260" height="56" rx="28" fill="${c2}"/><rect x="190" y="424" width="220" height="12" rx="6" fill="${shade(c2, -.45)}"/><circle cx="300" cy="170" r="10" fill="${shade(c1, .55)}"/>` }),
    purifier: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.12) + `<linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ecff"/><stop offset="1" stop-color="#58b6ea"/></linearGradient>`, g:
      `<rect x="180" y="90" width="240" height="380" rx="48" fill="url(#b${id})"/><rect x="180" y="90" width="240" height="78" rx="40" fill="${shade(c1, -.28)}"/><circle cx="300" cy="129" r="20" fill="${c2}"/>
       <rect x="210" y="204" width="180" height="170" rx="28" fill="url(#w${id})"/><rect x="210" y="204" width="180" height="46" rx="22" fill="#fff" opacity=".35"/><rect x="276" y="396" width="48" height="36" rx="10" fill="${shade(c1, -.4)}"/><rect x="288" y="424" width="24" height="26" rx="6" fill="#aab6c2"/>` }),
    laptop: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.2) + `<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c2, -.35)}"/><stop offset="1" stop-color="#0d1218"/></linearGradient>`, g:
      `<rect x="130" y="130" width="340" height="236" rx="18" fill="url(#b${id})"/><rect x="146" y="146" width="308" height="204" rx="8" fill="url(#s${id})"/><path d="M146 300 L330 146 L400 146 L220 350 L146 350Z" fill="#fff" opacity=".07"/>
       <circle cx="300" cy="138" r="3" fill="#0d1218"/><path d="M76 372 H524 L508 402 Q504 410 494 410 H106 Q96 410 92 402Z" fill="url(#b${id})"/><rect x="258" y="372" width="84" height="9" rx="4.5" fill="${shade(c1, -.3)}"/>` }),
    ssd: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.2, false), g:
      `<g transform="rotate(-10 300 300)"><rect x="190" y="160" width="220" height="280" rx="38" fill="url(#b${id})"/><rect x="190" y="160" width="220" height="40" rx="20" fill="${c2}"/><rect x="224" y="250" width="152" height="12" rx="6" fill="${shade(c1, -.4)}"/><rect x="224" y="278" width="100" height="12" rx="6" fill="${shade(c1, -.4)}"/><circle cx="378" cy="404" r="8" fill="${c2}"/><rect x="268" y="428" width="64" height="12" rx="6" fill="#1a2028"/></g>` }),
    hdd: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.25, false), g:
      `<g transform="rotate(-8 300 300)"><rect x="170" y="140" width="260" height="320" rx="34" fill="url(#b${id})"/><rect x="170" y="140" width="260" height="320" rx="34" fill="none" stroke="${shade(c1, .4)}" stroke-width="3" opacity=".6"/><rect x="204" y="190" width="192" height="64" rx="14" fill="${c2}"/><rect x="224" y="212" width="110" height="10" rx="5" fill="#fff" opacity=".8"/><rect x="224" y="230" width="70" height="8" rx="4" fill="#fff" opacity=".6"/><rect x="262" y="440" width="76" height="12" rx="6" fill="#161b22"/></g>` }),
    keyboard: (c1, c2, id) => { let k = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < (r === 3 ? 0 : 11); c++) k += `<rect x="${106 + c * 36}" y="${244 + r * 36}" width="30" height="30" rx="7" fill="${shade(c1, .32)}"/>`; k += `<rect x="146" y="352" width="250" height="28" rx="8" fill="${shade(c1, .32)}"/><rect x="106" y="352" width="34" height="28" rx="8" fill="${c2}"/><rect x="402" y="352" width="34" height="28" rx="8" fill="${shade(c1, .32)}"/>`; return { defs: grad('b' + id, c1, .12, -.3), g: `<rect x="76" y="214" width="448" height="190" rx="26" fill="url(#b${id})"/>${k}<rect x="454" y="244" width="52" height="30" rx="8" fill="${c2}" opacity=".9"/>` }; },
    mouse: (c1, c2, id) => ({ defs: `<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c1, .28)}"/><stop offset="1" stop-color="${shade(c1, -.28)}"/></linearGradient>`, g:
      `<path d="M300 110 C400 110 446 200 446 310 C446 420 394 482 300 482 C206 482 154 420 154 310 C154 200 200 110 300 110Z" fill="url(#b${id})"/><path d="M300 110 V270" stroke="${shade(c1, -.5)}" stroke-width="4"/><path d="M154 290 H446" stroke="${shade(c1, -.5)}" stroke-width="4" opacity=".6"/>
       <rect x="286" y="160" width="28" height="74" rx="14" fill="${c2}"/><path d="M154 330 C130 340 130 400 170 410 C190 380 180 340 154 330Z" fill="${shade(c1, -.18)}"/>` }),
    gmouse: (c1, c2, id) => ({ defs: `<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c1, .3)}"/><stop offset="1" stop-color="${shade(c1, -.32)}"/></linearGradient>`, g:
      `<path d="M300 96 C392 96 440 168 448 280 C456 400 420 486 300 490 C180 486 144 400 152 280 C160 168 208 96 300 96Z" fill="url(#b${id})"/><path d="M300 96 V252" stroke="${shade(c1, -.55)}" stroke-width="5"/><path d="M152 262 C220 244 380 244 448 262" fill="none" stroke="${shade(c1, -.55)}" stroke-width="4" opacity=".7"/>
       <rect x="282" y="150" width="36" height="78" rx="18" fill="${shade(c1, -.6)}"/><rect x="291" y="162" width="18" height="54" rx="9" fill="${c2}"/><rect x="262" y="262" width="76" height="12" rx="6" fill="${c2}" opacity=".95"/>
       <path d="M152 300 C124 308 122 350 132 366 C150 366 160 344 160 318Z" fill="${shade(c1, -.3)}"/><path d="M154 380 C130 388 128 424 140 440 C158 436 164 412 162 394Z" fill="${shade(c1, -.3)}"/><path d="M200 470 C250 492 350 492 400 470" fill="none" stroke="${c2}" stroke-width="9" stroke-linecap="round" opacity=".95"/>` }),
    tmouse: (c1, c2, id) => ({ defs: `<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c1, .3)}"/><stop offset="1" stop-color="${shade(c1, -.22)}"/></linearGradient>`, g:
      `<path d="M300 150 C378 150 418 212 424 300 C430 388 396 450 300 450 C204 450 170 388 176 300 C182 212 222 150 300 150Z" fill="url(#b${id})"/><path d="M300 150 V290" stroke="${shade(c1, -.5)}" stroke-width="4"/><path d="M178 292 C240 280 360 280 422 292" fill="none" stroke="${shade(c1, -.5)}" stroke-width="3" opacity=".6"/>
       <rect x="288" y="186" width="24" height="56" rx="12" fill="${c2}"/><circle cx="300" cy="396" r="14" fill="${c2}" opacity=".9"/>` }),
    vmouse: (c1, c2, id) => ({ defs: `<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c1, .3)}"/><stop offset="1" stop-color="${shade(c1, -.3)}"/></linearGradient>`, g:
      `<path d="M220 480 C170 470 164 400 178 330 C192 250 226 150 300 118 C360 94 420 130 428 210 C436 290 420 410 380 460 C350 492 280 496 220 480Z" fill="url(#b${id})"/>
       <path d="M300 118 C340 160 372 240 372 330" fill="none" stroke="${shade(c1, -.5)}" stroke-width="4" opacity=".7"/><path d="M180 340 C150 360 140 410 170 450 C200 440 206 390 196 354Z" fill="${shade(c1, -.28)}"/>
       <rect x="352" y="176" width="22" height="64" rx="11" fill="${c2}" transform="rotate(14 363 208)"/><path d="M214 442 C250 470 330 474 376 440" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round" opacity=".9"/>` }),
    monitor: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.2) + `<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c2, .1)}"/><stop offset=".55" stop-color="${shade(c2, -.35)}"/><stop offset="1" stop-color="#101820"/></linearGradient>`, g:
      `<rect x="80" y="120" width="440" height="276" rx="18" fill="url(#b${id})"/><rect x="94" y="134" width="412" height="248" rx="8" fill="url(#s${id})"/><circle cx="260" cy="320" r="100" fill="#fff" opacity=".07"/><path d="M94 300 C200 240 300 330 506 250 V382 H94Z" fill="#fff" opacity=".08"/>
       <rect x="272" y="396" width="56" height="58" fill="${shade(c1, -.15)}"/><rect x="196" y="450" width="208" height="20" rx="10" fill="url(#b${id})"/>` }),
    backpack: (c1, c2, id) => ({ defs: grad('b' + id, c1, .18, -.25), g:
      `<path d="M240 110 C240 70 360 70 360 110" fill="none" stroke="${shade(c1, -.3)}" stroke-width="16" stroke-linecap="round"/><rect x="160" y="108" width="280" height="370" rx="92" fill="url(#b${id})"/><rect x="196" y="300" width="208" height="130" rx="40" fill="${shade(c1, -.18)}"/><rect x="196" y="318" width="208" height="16" rx="8" fill="${c2}"/>
       <rect x="216" y="168" width="168" height="96" rx="34" fill="${shade(c1, -.2)}"/><rect x="226" y="196" width="148" height="10" rx="5" fill="${c2}"/><rect x="132" y="250" width="30" height="130" rx="15" fill="${shade(c1, -.3)}"/><rect x="438" y="250" width="30" height="130" rx="15" fill="${shade(c1, -.3)}"/>` }),
    watch: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15, false), g:
      `<rect x="232" y="40" width="136" height="150" rx="38" fill="${c2}"/><rect x="232" y="410" width="136" height="150" rx="38" fill="${c2}"/><rect x="186" y="156" width="228" height="288" rx="70" fill="url(#b${id})"/><rect x="204" y="174" width="192" height="252" rx="56" fill="#0e131a"/>
       <text x="300" y="318" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="58" font-weight="700" fill="#fff">10:09</text><circle cx="300" cy="364" r="10" fill="${c2}"/><rect x="408" y="248" width="16" height="56" rx="8" fill="${shade(c1, -.3)}"/>` }),
    band: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15, false), g:
      `<rect x="120" y="268" width="360" height="64" rx="32" fill="${c2}"/><rect x="226" y="200" width="148" height="200" rx="46" fill="url(#b${id})"/><rect x="240" y="214" width="120" height="172" rx="34" fill="#0e131a"/>
       <circle cx="300" cy="270" r="32" fill="none" stroke="${shade(c2, .35)}" stroke-width="8"/><rect x="270" y="334" width="60" height="10" rx="5" fill="#fff" opacity=".85"/>` }),
    shoe: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.22), g:
      `<path d="M96 392 C92 346 124 318 170 304 L236 214 C250 192 280 186 302 200 L336 226 C366 250 416 262 468 282 C516 300 530 346 514 392Z" fill="url(#b${id})"/>
       <path d="M96 392 H514 L508 410 C500 440 470 446 440 446 H160 C124 446 100 430 96 392Z" fill="#f3f5f8"/><path d="M96 392 H514" stroke="${c2}" stroke-width="8"/>
       <path d="M250 230 L300 270 M286 214 L336 256 M318 238 L360 274" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/><path d="M180 340 C260 360 360 340 440 300" fill="none" stroke="${c2}" stroke-width="16" stroke-linecap="round"/><path d="M96 392 C94 360 112 340 136 328 L168 336 L150 392Z" fill="${shade(c1, -.25)}"/>` }),
    scale: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.12), g:
      `<g transform="rotate(-6 300 300)"><rect x="140" y="140" width="320" height="320" rx="56" fill="url(#b${id})"/><rect x="150" y="150" width="300" height="300" rx="48" fill="${shade(c1, .15)}" opacity=".6"/><rect x="214" y="206" width="172" height="86" rx="16" fill="#0e131a"/>
       <text x="300" y="268" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="46" font-weight="700" fill="${c2}">58.4</text><circle cx="300" cy="372" r="22" fill="${shade(c1, -.12)}"/></g>` }),
    bpmon: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.18), g:
      `<path d="M160 310 C150 130 450 130 440 310" fill="none" stroke="${c2}" stroke-width="64" stroke-linecap="round"/><path d="M160 310 C150 130 450 130 440 310" fill="none" stroke="${shade(c2, .3)}" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22" opacity=".7"/>
       <rect x="190" y="300" width="220" height="170" rx="34" fill="url(#b${id})"/><rect x="214" y="324" width="172" height="76" rx="14" fill="#0e131a"/><text x="300" y="376" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="40" font-weight="700" fill="#7cf2a6">120/80</text><circle cx="300" cy="433" r="14" fill="${shade(c1, -.25)}"/>` }),
    powerbank: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.2, false), g:
      `<g transform="rotate(-8 300 300)"><rect x="190" y="110" width="220" height="380" rx="42" fill="url(#b${id})"/><rect x="214" y="140" width="172" height="12" rx="6" fill="${shade(c1, -.3)}"/>
       <rect x="232" y="190" width="136" height="88" rx="16" fill="#0e131a"/><text x="300" y="250" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="42" font-weight="700" fill="${c2}">87%</text>
       <rect x="232" y="318" width="136" height="14" rx="7" fill="${c2}"/><rect x="232" y="350" width="96" height="14" rx="7" fill="${shade(c2, -.3)}" opacity=".7"/><rect x="262" y="450" width="76" height="14" rx="7" fill="#161b22"/></g>` }),
    charger: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.1), g:
      `<rect x="268" y="440" width="22" height="64" rx="5" fill="#b3bbc6"/><rect x="316" y="440" width="22" height="64" rx="5" fill="#b3bbc6"/><rect x="190" y="170" width="224" height="276" rx="50" fill="url(#b${id})"/>
       <rect x="224" y="206" width="156" height="46" rx="16" fill="${shade(c1, -.45)}"/><rect x="224" y="268" width="156" height="46" rx="16" fill="${shade(c1, -.45)}"/><rect x="246" y="222" width="112" height="14" rx="7" fill="${c2}"/><rect x="246" y="284" width="112" height="14" rx="7" fill="${c2}"/><circle cx="302" cy="372" r="9" fill="${c2}"/>` }),
    espresso: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.25), g:
      `<rect x="170" y="90" width="260" height="400" rx="44" fill="url(#b${id})"/><rect x="170" y="90" width="260" height="96" rx="40" fill="${shade(c1, -.22)}"/><circle cx="222" cy="138" r="20" fill="${c2}"/><circle cx="278" cy="138" r="14" fill="${shade(c2, -.3)}"/><rect x="330" y="128" width="62" height="20" rx="10" fill="${shade(c1, -.45)}"/>
       <rect x="262" y="204" width="76" height="62" rx="12" fill="#aab2bd"/><rect x="252" y="262" width="96" height="22" rx="8" fill="#8d96a3"/><rect x="288" y="284" width="24" height="46" rx="6" fill="#6d7683"/><path d="M300 330 V360" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>
       <path d="M246 386 H354 L346 430 Q344 444 330 444 H270 Q256 444 254 430Z" fill="#f4f1ea"/><rect x="190" y="456" width="220" height="20" rx="8" fill="${shade(c1, -.4)}"/>` }),
    moka: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.2, false), g:
      `<path d="M214 70 H386 L400 170 H200Z" fill="url(#b${id})"/><path d="M200 170 H400 L370 220 H230Z" fill="${shade(c1, -.1)}"/><path d="M230 220 H370 L420 470 H180Z" fill="url(#b${id})"/>
       <path d="M200 250 L420 470 M230 220 L180 470" stroke="${shade(c1, -.3)}" stroke-width="3" opacity=".25"/><path d="M386 100 C470 100 470 200 392 200" fill="none" stroke="${c2}" stroke-width="22" stroke-linecap="round"/><circle cx="300" cy="62" r="14" fill="${c2}"/><rect x="180" y="460" width="240" height="18" rx="9" fill="${shade(c1, -.35)}"/>` }),
    display: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.2) + `<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c2, .2)}"/><stop offset="1" stop-color="#0d1218"/></linearGradient>`, g:
      `<path d="M260 380 L240 480 H360 L340 380Z" fill="${shade(c1, -.2)}"/><rect x="120" y="150" width="360" height="250" rx="34" fill="url(#b${id})"/><rect x="142" y="172" width="316" height="206" rx="18" fill="url(#s${id})"/>
       <circle cx="300" cy="162" r="4" fill="#0d1218"/><text x="300" y="300" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="56" font-weight="700" fill="#fff">8:30</text><path d="M142 340 C220 300 300 360 458 320 V378 H142Z" fill="#fff" opacity=".08"/>` })
  };

  window.ART_SHAPES = SHAPES;   // footwear.js adds its own shapes to this
  window.ART_UTIL = { shade, grad, dots };

  const cache = {};
  window.itemArt = function itemArt(p, i = 0) {
    const key = p.id + ':' + i; if (cache[key]) return cache[key];
    const a = p.art, fn = SHAPES[a.kind] || SHAPES.speaker, id = (p.id.replace(/[^a-z0-9]/gi, '').slice(0, 10)) + i, s = fn(a.c1, a.c2, id);
    const t = i === 0 ? '' : i === 1 ? 'transform="rotate(-7 300 300) translate(8 4)"' : 'transform="translate(-92 -86) scale(1.3)"';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><defs>${s.defs}<filter id="sh${id}" x="-30%" y="-20%" width="160%" height="150%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#000" flood-opacity=".26"/></filter></defs>` +
      (i === 2 ? '' : `<ellipse cx="300" cy="506" rx="${a.kind === 'soundbar' || a.kind === 'band' ? 220 : 150}" ry="13" fill="#000" opacity=".13"/>`) + `<g ${t}><g filter="url(#sh${id})">${s.g}</g></g></svg>`;
    return (cache[key] = enc(svg));
  };

  /* ---------- 2. the four needs and their sub-categories ---------- */
  const NEEDS = {
    sound: {
      label: 'Sound', title: 'Sound that moves you', accent: '#ff9900',
      lead: 'From pocket speakers to noise-cancelling headphones — pick the way you listen, then compare.',
      hero: ['bose-quietcomfort-ultra', 'sony-wf-1000xm5', 'marshall-emberton-ii'],
      subs: [
        { k: 'speakers', t: 'Speakers', s: 'Portable and party', tips: ['Check the water-resistance rating if it will go near a pool or a beach.', 'Battery hours are measured at moderate volume — expect less at full blast.', 'Two identical speakers can usually be paired for stereo sound.'] },
        { k: 'tws', t: 'True wireless earbuds', s: 'No wires at all', tips: ['Noise cancelling helps most on trains, flights and in open offices.', 'Look at battery with the case, not only the buds — it is what you charge less often.', 'Try the ear-tip sizes; a good seal improves both bass and noise blocking.'] },
        { k: 'neckband', t: 'Neckbands', s: 'Long battery, low price', tips: ['Neckbands usually beat earbuds on battery life and price.', 'Magnetic buds that click together stop them dangling when you pause.', 'Fast charge matters — ten minutes should give you a commute.'] },
        { k: 'overear', t: 'Over-ear headphones', s: 'Comfort and noise cancelling', tips: ['Ear-pad comfort decides whether you will wear them for hours.', 'Multipoint lets you stay connected to a phone and a laptop together.', 'Active noise cancelling is worth it if you travel or work in noise.'] },
        { k: 'soundbar', t: 'Soundbars', s: 'Make the TV sound bigger', tips: ['Check that your TV has HDMI ARC or an optical port before you buy.', 'A wireless subwoofer adds the low end a bar alone cannot.', 'Higher wattage helps in big rooms; it is not a quality score on its own.'] },
        { k: 'smart', t: 'Smart speakers', s: 'Voice, music and routines', tips: ['A smart speaker doubles as an alarm, timer and music player.', 'Mic-off buttons give you a hardware way to stop it listening.', 'Pair with smart plugs and bulbs to build routines.'] }
      ]
    },
    kitchen: {
      label: 'Kitchen', title: 'Smart home & kitchen', accent: '#067d62',
      lead: 'Appliances that save time, and smart gadgets that make the house run itself.',
      hero: ['philips-hd9252-airfryer', 'delonghi-dedica-ec685', 'roborock-q7-max'],
      subs: [
        { k: 'appliances', t: 'Kitchen appliances', s: 'Air fryers and mixers', tips: ['Pick capacity by household size: a small family rarely needs the biggest basket.', 'A dishwasher-safe basket or jar saves more time than an extra preset.', 'Check the warranty on the motor, not only the product.'] },
        { k: 'coffee', t: 'Coffee & tea', s: 'Espresso at home', tips: ['Pump pressure matters less than a good grinder and fresh beans.', 'Slim machines suit small counters; check the water-tank size.', 'A stovetop pot is the lowest-cost way to get strong coffee.'] },
        { k: 'smart', t: 'Smart home', s: 'Plugs, cameras, displays', tips: ['Check that a device works with the assistant you already use.', 'Most smart plugs and cameras need a 2.4 GHz Wi-Fi network.', 'Start with one plug or camera before you commit to a whole system.'] },
        { k: 'clean', t: 'Cleaning', s: 'Robot and stick vacuums', tips: ['Suction (Pa) is useful, but brush design and mapping matter just as much.', 'Robots suit daily upkeep; stick vacuums are better for stairs and spot clean-ups.', 'Look at bin size and how easy it is to empty and wash.'] },
        { k: 'air', t: 'Air & comfort', s: 'Air purifiers', tips: ['Match the purifier to your room size.', 'HEPA filters catch fine particles; budget for replacement filters.', 'Run it with doors and windows closed for the best result.'] }
      ]
    },
    work: {
      label: 'Work', title: 'Work & study setup', accent: '#007185',
      lead: 'Everything for a desk that works as hard as you do — laptops, storage, input, screens and power.',
      hero: ['lenovo-ideapad-slim-3', 'logitech-mx-master-3s', 'dell-p2425h'],
      subs: [
        { k: 'laptops', t: 'Laptops', s: 'Study, office and creative', tips: ['16 GB of RAM makes a laptop feel quick for years longer than 8 GB.', 'An SSD matters more than the processor name for everyday speed.', 'Weight and battery matter if it travels with you.'] },
        { k: 'storage', t: 'Storage & drives', s: 'Portable SSDs and HDDs', tips: ['SSDs are faster and tougher; hard drives are cheaper per terabyte.', 'Check the cable and port: USB-C on both ends is the easiest.', 'Keep a second copy of anything important.'] },
        { k: 'input', t: 'Keyboards & mice', s: 'Typing and pointing', tips: ['Wireless with Bluetooth lets one device switch between laptop and tablet.', 'Choose a layout you will actually use — compact boards save desk space.', 'A good mouse and keyboard can reduce strain over a long day.'] },
        { k: 'monitors', t: 'Monitors', s: 'A bigger, calmer screen', tips: ['An IPS panel gives better colour and viewing angles than basic panels.', '100 Hz or more feels smoother even for scrolling and typing.', 'Height-adjustable stands help your neck more than extra resolution.'] },
        { k: 'bags', t: 'Bags & backpacks', s: 'Carry the setup', tips: ['Check the laptop compartment is padded and fits your screen size.', 'Wide, padded straps matter more than the litre rating.', 'A water-resistant fabric helps in monsoon commutes.'] },
        { k: 'power', t: 'Chargers & power banks', s: 'Never run out', tips: ['Match the wattage to what your laptop or phone can accept.', 'GaN chargers are smaller for the same power.', 'A power bank with USB-C output can usually charge both phone and laptop.'] }
      ]
    },
    fitness: {
      label: 'Fitness', title: 'Fitness & wearables', accent: '#cc0c39',
      lead: 'Track the run, tune the recovery — watches, bands, shoes and health monitors.',
      hero: ['samsung-galaxy-watch7', 'adidas-runfalcon-5', 'xiaomi-smart-band-9'],
      subs: [
        { k: 'watches', t: 'Smartwatches', s: 'Calls, maps and training', tips: ['Built-in GPS lets you leave the phone at home when you run.', 'Check which phones it works with before you buy.', 'Battery ranges from a day to over a week — pick what suits your routine.'] },
        { k: 'bands', t: 'Fitness bands', s: 'Light, long battery', tips: ['Bands are lighter and last longer between charges than watches.', 'A bright AMOLED screen is easier to read outdoors.', 'Sleep and heart-rate tracking are useful trends, not medical readings.'] },
        { k: 'shoes', t: 'Running shoes', s: 'Daily runs and gym', tips: ['Buy for fit first: there should be a thumb of room at the toe.', 'Cushioned midsoles suit daily mileage and heavier runners.', 'Replace running shoes after a few hundred kilometres.'] },
        { k: 'health', t: 'Health monitors', s: 'Scales and BP monitors', tips: ['Use home monitors for trends and share them with your doctor.', 'Measure at the same time of day for comparable readings.', 'Make sure the cuff size fits your upper arm.'] }
      ]
    }
  };

  /* ---------- 3. existing products → need / sub ---------- */
  const EXISTING = {
    'sony-wh-1000xm5': ['sound', 'overear'], 'apple-airpods-pro-2': ['sound', 'tws'], 'jbl-flip-6': ['sound', 'speakers'],
    'philips-3200-espresso': ['kitchen', 'coffee'], 'apple-watch-se': ['fitness', 'watches'], 'nike-revolution-7': ['fitness', 'shoes'],
    'anker-65w-gan-charger': ['work', 'power'], 'apple-macbook-air-m3': ['work', 'laptops'], 'samsung-t7-ssd': ['work', 'storage'],
    'logitech-g413-tkl-se': ['work', 'input'], 'american-tourister-backpack': ['work', 'bags']
  };
  Object.entries(EXISTING).forEach(([id, [need, sub]]) => { const p = P.find(x => x.id === id); if (p) { p.need = need; p.sub = sub; } });

  /* ---------- 4. new products ----------
     [id, need, sub, cat, brand, name, art kind, colour 1, colour 2, price, mrp, rating, reviews,
      bought, stock, badge, colours, title, alt, highlights, specs, description (| = new paragraph), who]
     Prices, ratings and counts are indicative sample content. */
  const ROWS = [
    /* ---- Sound ---- */
    ['jbl-go-4', 'sound', 'speakers', 'audio', 'JBL', 'Go 4', 'speaker', '#2f6fd6', '#f2f2f2', 3499, 4999, 4.4, 8650, '6K+', 31, 'Best seller', 'Blue, Black, Pink',
      'Go 4 Ultra-Portable Bluetooth Speaker, IP67 Waterproof', 'JBL portable Bluetooth speaker',
      ['Pocket-sized speaker that clips to a bag or belt', 'IP67 rating — dust-tight and waterproof', 'Up to about 7 hours of playtime on a charge'],
      { Output: '4.2 W', Playtime: 'Up to 7 hours', 'Water resistance': 'IP67 dustproof and waterproof', Bluetooth: '5.3', Weight: 'About 190 g' },
      'The Go 4 is JBL’s smallest speaker, made to disappear into a bag pocket and still fill a room with clear, punchy sound.|Its IP67 rating means rain, spills and a dip in the pool are no problem, and the built-in loop lets you clip it wherever you go.', 'Best for commutes, hostel rooms, picnics and anyone who wants a speaker that goes everywhere.'],
    ['marshall-emberton-ii', 'sound', 'speakers', 'audio', 'Marshall', 'Emberton II', 'speaker', '#1b1b1d', '#c9a24b', 12999, 15999, 4.5, 2740, '1K+', 14, 'New', 'Black, Cream',
      'Emberton II Portable Bluetooth Speaker, 30+ Hours Playtime', 'Marshall portable Bluetooth speaker',
      ['Amp-inspired design with a brass-coloured control knob', 'Over 30 hours of playtime on a charge', 'IP67 dust and water resistance'],
      { Playtime: '30+ hours', 'Water resistance': 'IP67 dustproof and waterproof', Bluetooth: '5.1', Design: 'Brass-coloured knob, fabric grille', Weight: 'About 700 g' },
      'Marshall’s Emberton II brings the look of a guitar amp to a portable speaker, with a warm, wide sound it calls True Stereophonic.|With more than 30 hours of playtime and an IP67 rating, it is as happy on a balcony as on a camping trip.', 'Best for design-lovers who want a speaker that looks as good as it sounds.'],
    ['bose-soundlink-flex-2', 'sound', 'speakers', 'audio', 'Bose', 'SoundLink Flex (2nd Gen)', 'speaker', '#2b2f36', '#f2f2f2', 13990, 17900, 4.5, 3120, '2K+', 18, 'Deal', 'Black, Stone Blue',
      'SoundLink Flex (2nd Gen) Portable Bluetooth Speaker, Waterproof', 'Bose portable Bluetooth speaker',
      ['Clear, balanced sound that adjusts for the way it is placed', 'IP67 waterproof, dustproof and rugged', 'Up to about 12 hours of battery'],
      { Playtime: 'Up to 12 hours', 'Water resistance': 'IP67 waterproof and dustproof', Bluetooth: '5.3', Design: 'Rugged silicone body with built-in loop', Weight: 'About 580 g' },
      'The SoundLink Flex is Bose’s everyday portable speaker, tuned for clean vocals and deep bass that stays steady when you move it around.|It floats, resists drops and dust, and the loop on the back makes it easy to hang from a tent pole or a shower rail.', 'Best for outdoor days, balconies and travel.'],
    ['sony-wf-1000xm5', 'sound', 'tws', 'audio', 'Sony', 'WF-1000XM5', 'tws', '#1c1c20', '#cfd4dc', 19990, 29990, 4.4, 6210, '3K+', 12, 'Deal', 'Black, Silver',
      'WF-1000XM5 Wireless Noise Cancelling Earbuds, Up to 24 Hours with Case', 'Sony true wireless noise cancelling earbuds',
      ['Class-leading noise cancelling in a smaller, lighter bud', 'Up to about 8 hours per charge, around 24 with the case', 'Clear calls and Bluetooth 5.3'],
      { Type: 'In-ear, true wireless', 'Noise cancelling': 'Active, with adaptive modes', Playtime: 'Up to 8 hours per charge (NC on), up to 24 hours with case', Bluetooth: '5.3', 'Water resistance': 'IPX4', Weight: 'About 5.9 g per bud' },
      'The WF-1000XM5 is Sony’s flagship earbud, with a dedicated processor and multiple mics working together to quieten the world around you.|The buds are noticeably smaller than the previous generation and come with soft foam-style tips designed to seal the ear and boost bass.', 'Best for travellers and commuters who want the best noise cancelling in an earbud.'],
    ['samsung-galaxy-buds3-pro', 'sound', 'tws', 'audio', 'Samsung', 'Galaxy Buds3 Pro', 'tws', '#dfe2e8', '#8e96a3', 17999, 22999, 4.3, 3980, '2K+', 20, 'New', 'Silver, White',
      'Galaxy Buds3 Pro True Wireless Earbuds with Active Noise Cancelling', 'Samsung true wireless earbuds',
      ['Blade-style stems with a clean, premium finish', 'Active noise cancelling that adapts to your surroundings', 'Works best with Galaxy phones, with Bluetooth for everything else'],
      { Type: 'In-ear, true wireless', 'Noise cancelling': 'Active', Playtime: 'Around 6 hours per charge (ANC on)', Bluetooth: '5.4', 'Water resistance': 'IP57', Weight: 'About 5.4 g per bud' },
      'Galaxy Buds3 Pro pair a new blade-style design with a tuned two-way speaker setup for clear highs and fuller bass.|They connect in a tap to Galaxy phones and switch between your devices, while still working with any Bluetooth phone.', 'Best for Samsung phone owners and anyone who wants a stylish, easy-to-use ANC earbud.'],
    ['boat-airdopes-141', 'sound', 'tws', 'audio', 'boAt', 'Airdopes 141', 'tws', '#121316', '#ff3b3b', 999, 2990, 4.1, 184320, '50K+', 120, 'Best seller', 'Black, Blue, Red',
      'Airdopes 141 Wireless Earbuds with Up to 42 Hours Playback', 'boAt true wireless earbuds',
      ['Up to 42 hours of total playback with the case (manufacturer claim)', 'ENx noise cancellation for clearer calls', 'Low-latency mode for gaming and video'],
      { Type: 'In-ear, true wireless', Playtime: 'Up to 42 hours with case (manufacturer claim)', 'Call noise reduction': 'ENx technology', Bluetooth: '5.1', 'Water resistance': 'IPX4', Weight: 'Lightweight buds' },
      'The Airdopes 141 is one of India’s best-selling budget earbuds, built around long battery life and an easy, no-fuss pairing.|Beast Mode switches to a low-latency profile for games and videos, while ENx noise reduction keeps calls clearer.', 'Best for students and first-time earbud buyers on a budget.'],
    ['oneplus-bullets-wireless-z2', 'sound', 'neckband', 'audio', 'OnePlus', 'Bullets Wireless Z2', 'neckband', '#1e2226', '#e63946', 1799, 2299, 4.2, 98400, '20K+', 64, 'Best seller', 'Black, Blue',
      'Bullets Wireless Z2 Bluetooth Neckband with Up to 30 Hours Battery', 'OnePlus Bluetooth neckband earphones',
      ['Up to 30 hours of battery on a single charge', 'Fast charge gives hours of playback in minutes', 'Sweat and splash resistant'],
      { Type: 'In-ear, neckband', Playtime: 'Up to 30 hours', 'Fast charge': 'Minutes of charging give hours of playback', Bluetooth: '5.0', 'Water resistance': 'IP55', 'Call noise reduction': 'Environmental noise cancellation' },
      'The Bullets Wireless Z2 is a long-lasting neckband tuned for punchy bass, with a durable band that sits comfortably around the neck.|Magnetic buds snap together when you are not using them, and fast charging means a short break at the charger gets you through the commute.', 'Best for daily commuters and long study days.'],
    ['boat-rockerz-255-pro-plus', 'sound', 'neckband', 'audio', 'boAt', 'Rockerz 255 Pro+', 'neckband', '#121316', '#ff3b3b', 1199, 3490, 4.1, 276000, '40K+', 96, 'Deal', 'Black, Blue, Red',
      'Rockerz 255 Pro+ Bluetooth Neckband with Up to 60 Hours Playback', 'boAt Bluetooth neckband earphones',
      ['Up to 60 hours of playback (manufacturer claim)', 'IPX7 sweat and water resistance', 'Quick charge for a few hours of music in minutes'],
      { Type: 'In-ear, neckband', Playtime: 'Up to 60 hours (manufacturer claim)', 'Water resistance': 'IPX7', Bluetooth: '5.0', 'Fast charge': 'Quick charge supported', Weight: 'Lightweight band' },
      'The Rockerz 255 Pro+ is a value neckband built for workouts and long listening days, with a secure fit and a very long battery.|IPX7 resistance means sweat and rain are no problem, and the magnetic buds keep everything tidy between songs.', 'Best for workouts, runs and students who forget to charge.'],
    ['realme-buds-wireless-3', 'sound', 'neckband', 'audio', 'realme', 'Buds Wireless 3', 'neckband', '#24303d', '#7ad7c1', 1999, 2999, 4.3, 52100, '10K+', 41, 'New', 'Black, Blue',
      'Buds Wireless 3 Bluetooth Neckband with Active Noise Cancelling', 'realme Bluetooth neckband with ANC',
      ['Active noise cancelling in a neckband', 'Up to about 40 hours of battery', 'Bluetooth 5.3 with a stable, low-lag connection'],
      { Type: 'In-ear, neckband', 'Noise cancelling': 'Active (up to 30 dB)', Playtime: 'Up to about 40 hours', Bluetooth: '5.3', 'Water resistance': 'IP55', 'Fast charge': 'Quick charge supported' },
      'Buds Wireless 3 adds active noise cancelling to the neckband format, so you get both a long battery and a calmer commute.|A bass-boosted driver and Bluetooth 5.3 give it a lively sound and a steady connection.', 'Best for commuters who want noise cancelling without paying earbud prices.'],
    ['bose-quietcomfort-ultra', 'sound', 'overear', 'audio', 'Bose', 'QuietComfort Ultra Headphones', 'overear', '#1d1f23', '#d9c8a4', 34900, 41900, 4.5, 3180, '1K+', 8, 'Flagship', 'Black, White Smoke',
      'QuietComfort Ultra Wireless Noise Cancelling Headphones, Immersive Audio', 'Bose wireless noise cancelling headphones',
      ['Bose’s best noise cancelling in an over-ear headphone', 'Immersive Audio for a spatial, speaker-like sound', 'Up to about 24 hours of battery'],
      { Type: 'Over-ear, wireless', 'Noise cancelling': 'Active, with Quiet and Aware modes', Playtime: 'Up to about 24 hours', Bluetooth: '5.3', Weight: 'About 250 g', 'Ear pads': 'Soft, plush cushions' },
      'The QuietComfort Ultra is Bose’s flagship headphone, with noise cancelling that dials the outside world down so far that a flight feels like a library.|Immersive Audio gives music and films a sense of space, and plush ear cushions keep it comfortable for long sessions.', 'Best for frequent flyers and anyone who works in noisy places.'],
    ['sennheiser-momentum-4', 'sound', 'overear', 'audio', 'Sennheiser', 'Momentum 4 Wireless', 'overear', '#3a3f48', '#d8d8dc', 24990, 34990, 4.4, 2210, '1K+', 15, 'Deal', 'Black, White',
      'Momentum 4 Wireless Adaptive Noise Cancelling Headphones, 60-Hour Battery', 'Sennheiser wireless over-ear headphones',
      ['Up to about 60 hours of battery — among the longest around', 'Adaptive noise cancelling that responds to your surroundings', 'Rich, detailed sound with an app-based equaliser'],
      { Type: 'Over-ear, wireless', 'Noise cancelling': 'Adaptive active', Playtime: 'Up to about 60 hours', Bluetooth: '5.2', Weight: 'About 293 g', Codecs: 'SBC, AAC, aptX Adaptive' },
      'The Momentum 4 Wireless puts battery life first, running for days between charges while keeping the detailed, natural sound Sennheiser is known for.|The companion app offers an equaliser and a sound personalisation tool so you can tune it to your taste.', 'Best for long-haul travel and anyone who cares about sound quality.'],
    ['lg-s40t', 'sound', 'soundbar', 'audio', 'LG', 'S40T 2.1 ch Soundbar', 'soundbar', '#2a2c30', '#a7adb7', 15990, 21990, 4.2, 5380, '2K+', 22, 'Deal', 'Black',
      'S40T 2.1 ch 300 W Soundbar with Wireless Subwoofer', 'LG soundbar with wireless subwoofer',
      ['2.1 channel sound with a wireless subwoofer', '300 W total output', 'Connects by HDMI ARC, optical or Bluetooth'],
      { Channels: '2.1 with wireless subwoofer', Output: '300 W', Connectivity: 'HDMI ARC, optical and Bluetooth', Design: 'Slim bar that fits under most TVs' },
      'The S40T turns your TV’s thin built-in speakers into a proper cinema-style setup, with a wireless subwoofer for the low-end rumble.|A slim bar slides under most TVs, and you can connect it by HDMI ARC for one-remote control or stream music over Bluetooth.', 'Best for living rooms and small bedrooms that want better TV sound without a full home theatre.'],
    ['samsung-hw-c450', 'sound', 'soundbar', 'audio', 'Samsung', 'HW-C450 2.1 ch Soundbar', 'soundbar', '#26292e', '#c6cbd3', 15490, 24990, 4.3, 4710, '2K+', 17, 'Deal', 'Black',
      'HW-C450 2.1 ch 300 W Soundbar with Wireless Subwoofer, Dolby Digital', 'Samsung soundbar with wireless subwoofer',
      ['300 W with a wireless subwoofer for deeper bass', 'Dolby Digital for movies and shows', 'HDMI ARC, optical and Bluetooth'],
      { Channels: '2.1 with wireless subwoofer', Output: '300 W', Audio: 'Dolby Digital', Connectivity: 'HDMI ARC, optical and Bluetooth', Modes: 'Game and Adaptive Sound modes' },
      'The HW-C450 adds a strong 300 W 2.1 channel setup to any TV, with a wireless subwoofer that gives films and sport extra punch.|Adaptive Sound adjusts the output to what is on screen, and the HDMI ARC link lets one remote control both TV and soundbar.', 'Best for movie nights and cricket matches at home.'],
    ['amazon-echo-dot-5', 'sound', 'smart', 'audio', 'Amazon', 'Echo Dot (5th Gen)', 'smartspeaker', '#2c3640', '#6dd3ff', 4499, 5499, 4.4, 112500, '30K+', 80, 'Best seller', 'Charcoal, Glacier White, Deep Sea Blue',
      'Echo Dot (5th Gen) Smart Speaker with Alexa and Improved Bass', 'Amazon Echo Dot smart speaker',
      ['Alexa voice control for music, timers, alarms and smart-home devices', 'Improved bass and clearer vocals than the previous generation', 'Built-in temperature sensor for routines'],
      { Type: 'Smart speaker with Alexa', Speaker: '1.73 in front-firing', Connectivity: 'Dual-band Wi-Fi and Bluetooth', Sensors: 'Temperature sensor', Controls: 'Mic-off button and volume buttons' },
      'Echo Dot is the easiest way to add a voice assistant to any room: ask for music, set timers and alarms, or control compatible lights and plugs.|The fifth generation has a larger front-firing speaker for fuller bass, and a built-in temperature sensor lets you trigger routines when the room gets warm.', 'Best for bedrooms, desks and anyone building a smart home.'],
    ['amazon-echo-pop', 'sound', 'smart', 'audio', 'Amazon', 'Echo Pop', 'smartspeaker', '#3f5f58', '#cfe9e1', 3499, 4999, 4.3, 38200, '10K+', 52, 'Deal', 'Charcoal, Lavender Bloom, Midnight Teal',
      'Echo Pop Compact Smart Speaker with Alexa, Full Sound', 'Amazon Echo Pop smart speaker',
      ['Compact half-sphere design that fits small spaces', 'Full sound for its size, with Alexa built in', 'Stream music, set alarms and control smart devices by voice'],
      { Type: 'Smart speaker with Alexa', Speaker: '1.95 in front-firing', Connectivity: 'Dual-band Wi-Fi and Bluetooth', Controls: 'Mic-off button and volume buttons' },
      'Echo Pop is a compact smart speaker with a half-sphere design that tucks neatly onto a shelf or bedside table.|It delivers clear, room-filling sound for its size and brings Alexa into rooms where a larger speaker would be too much.', 'Best for small rooms, kids’ rooms and gifting.'],

    /* ---- Kitchen & smart home ---- */
    ['philips-hd9252-airfryer', 'kitchen', 'appliances', 'home', 'Philips', 'Air Fryer HD9252', 'airfryer', '#1e1f22', '#f4a62a', 8995, 12995, 4.3, 36420, '9K+', 27, 'Best seller', 'Black',
      'Air Fryer HD9252/90, 4.1 L, Rapid Air Technology for Healthier Cooking', 'Philips air fryer',
      ['Rapid Air technology fries with far less oil', '4.1 L basket suited to a small family', 'Removable, dishwasher-safe basket'],
      { Capacity: '4.1 L', Power: '1400 W', Technology: 'Rapid Air', Cleaning: 'Dishwasher-safe basket' },
      'The Philips Air Fryer uses fast-moving hot air to crisp up fries, kebabs and snacks with a fraction of the oil of deep frying.|The 4.1 L basket is a good size for two to four people, and the removable parts go straight into the dishwasher.', 'Best for small families who want crisp snacks with less oil.'],
    ['prestige-iris-750-mixer', 'kitchen', 'appliances', 'home', 'Prestige', 'Iris 750 W Mixer Grinder', 'mixer', '#3b4350', '#e2574c', 3299, 4750, 4.2, 62800, '15K+', 44, 'Deal', 'Black, Red',
      'Iris 750 W Mixer Grinder with 3 Stainless Steel Jars', 'Prestige mixer grinder',
      ['750 W motor for chutneys, masalas and batters', 'Three stainless steel jars for wet and dry grinding', 'Multiple speed settings'],
      { Power: '750 W', Jars: '3 stainless steel jars', Speeds: 'Multiple speed settings', Use: 'Wet grinding, dry grinding and blending', Material: 'Stainless steel jars' },
      'The Prestige Iris is a workhorse mixer grinder with a 750 W motor and three stainless steel jars for everything from idli batter to dry masala.|Multiple speeds and sturdy jars make it a dependable everyday kitchen helper.', 'Best for everyday Indian cooking.'],
    ['delonghi-dedica-ec685', 'kitchen', 'coffee', 'home', 'De’Longhi', 'Dedica EC685', 'espresso', '#b9bec6', '#d1442f', 26990, 34990, 4.4, 4120, '1K+', 11, 'Deal', 'Silver',
      'Dedica EC685 Slim Espresso Machine, 15 Bar Pump, Steam Wand', 'De’Longhi espresso machine',
      ['Only 15 cm wide — fits small kitchen counters', '15 bar pump with a manual steam wand for frothing', 'Heats up quickly for a fast espresso'],
      { Type: 'Manual espresso machine', Pressure: '15 bar pump', 'Water tank': '1.1 L', Width: 'About 15 cm', Milk: 'Manual steam wand' },
      'The Dedica is a slim espresso machine that gives you café-style shots and frothed milk without taking over the counter.|At just 15 cm wide, it fits where a regular machine would not, and the manual steam wand lets you learn proper milk texture.', 'Best for small kitchens and beginners who want to learn espresso.'],
    ['bialetti-moka-express-6', 'kitchen', 'coffee', 'home', 'Bialetti', 'Moka Express 6-cup', 'moka', '#c7ccd3', '#2b2f36', 3250, 3900, 4.6, 7840, '3K+', 36, 'Best seller', 'Aluminium',
      'Moka Express 6-Cup Stovetop Espresso Maker, Aluminium', 'Bialetti stovetop coffee maker',
      ['The classic Italian stovetop coffee maker', 'Makes about six small cups of strong coffee', 'No electricity or capsules needed'],
      { Type: 'Stovetop moka pot', Capacity: '6 cups (about 270 ml)', Material: 'Aluminium', Heat: 'Gas and electric hobs (not induction)' },
      'The Moka Express has been brewing strong, rich stovetop coffee in kitchens around the world for generations.|Fill the base, add coffee, and place it on the stove: in a few minutes you have about six small cups, no machine required.', 'Best for coffee-lovers on a budget and anyone who loves a ritual.'],
    ['amazon-echo-show-8-3', 'kitchen', 'smart', 'home', 'Amazon', 'Echo Show 8 (3rd Gen)', 'display', '#2c3640', '#5ab8ff', 14999, 17999, 4.4, 15200, '3K+', 24, 'Deal', 'Charcoal, Glacier White',
      'Echo Show 8 (3rd Gen) Smart Display with Alexa and Spatial Audio', 'Amazon Echo Show smart display',
      ['8-inch touchscreen for video calls, recipes and smart-home controls', 'Spatial audio for fuller sound', 'Built-in camera with a privacy shutter'],
      { Display: '8 in HD touchscreen', Camera: '13 MP with privacy shutter', Audio: 'Spatial audio', Connectivity: 'Dual-band Wi-Fi and Bluetooth', Assistant: 'Alexa built in' },
      'Echo Show 8 is a smart display that fits neatly on a kitchen counter: follow a recipe, see who is at the door or make a video call.|Spatial audio fills the room with sound, and the physical camera shutter and mic-off button give you control over privacy.', 'Best for kitchens, living rooms and keeping the family connected.'],
    ['tapo-p100-plug', 'kitchen', 'smart', 'home', 'TP-Link', 'Tapo P100 Mini Smart Plug', 'plug', '#f5f7f8', '#4acfac', 699, 1299, 4.2, 71400, '20K+', 150, 'Best seller', 'White',
      'Tapo P100 Mini Smart Wi-Fi Plug, Works with Alexa and Google Assistant', 'TP-Link smart plug',
      ['Turn any appliance on or off from your phone', 'Schedules and timers to save energy', 'Works with Alexa and Google Assistant'],
      { Type: 'Wi-Fi smart plug', Rating: '10 A', Connectivity: '2.4 GHz Wi-Fi', Control: 'Tapo app and voice assistants', Features: 'Schedules, timers and away mode' },
      'The Tapo P100 turns a regular appliance into a smart one: switch a lamp, fan or kettle on and off from your phone or by voice.|Schedules and timers help you save energy, and away mode randomly switches things on and off while you are travelling.', 'Best for first-time smart-home users.'],
    ['tapo-c200-camera', 'kitchen', 'smart', 'home', 'TP-Link', 'Tapo C200 Pan/Tilt Camera', 'camera', '#f4f6f8', '#4acfac', 1999, 3499, 4.2, 98200, '20K+', 88, 'Deal', 'White',
      'Tapo C200 Pan/Tilt Home Security Wi-Fi Camera, 1080p Full HD', 'TP-Link home security camera',
      ['Pan and tilt to cover a whole room', '1080p Full HD video with night vision', 'Two-way talk and motion alerts'],
      { Resolution: '1080p Full HD', Movement: 'Pan and tilt', 'Night vision': 'Yes, infrared', Storage: 'microSD card (sold separately) or cloud', Connectivity: '2.4 GHz Wi-Fi', Audio: 'Two-way talk' },
      'The Tapo C200 is an affordable indoor camera that pans and tilts to watch a whole room, with 1080p video and infrared night vision.|Get motion alerts on your phone, talk to family or pets through two-way audio and save clips to a microSD card.', 'Best for keeping an eye on kids, pets and the front door.'],
    ['roborock-q7-max', 'kitchen', 'clean', 'home', 'Roborock', 'Q7 Max Robot Vacuum & Mop', 'robovac', '#2e3238', '#4ea1ff', 29999, 44999, 4.3, 7640, '2K+', 19, 'Deal', 'Black, White',
      'Q7 Max Robot Vacuum and Mop with 4200 Pa Suction and LiDAR Navigation', 'Roborock robot vacuum cleaner',
      ['4200 Pa suction for dust, pet hair and crumbs', 'LiDAR navigation maps your home for efficient cleaning', 'Vacuums and mops in the same pass'],
      { Type: 'Robot vacuum and mop', Suction: '4200 Pa', Navigation: 'LiDAR mapping', Control: 'App, schedules and voice assistants', Cleaning: 'Vacuum and mop' },
      'The Roborock Q7 Max maps your home with a LiDAR sensor and then cleans room by room, vacuuming and mopping in the same pass.|With strong 4200 Pa suction and app control, you can schedule a clean before you leave for work and come home to tidy floors.', 'Best for busy homes with pets and hard floors.'],
    ['dyson-v8-absolute', 'kitchen', 'clean', 'home', 'Dyson', 'V8 Absolute', 'stickvac', '#8d98a6', '#e8643a', 34900, 39900, 4.4, 5290, '1K+', 13, 'Flagship', 'Silver/Nickel',
      'V8 Absolute Cordless Vacuum Cleaner with Soft Roller Head', 'Dyson cordless stick vacuum',
      ['Cordless freedom with a soft roller head for hard floors', 'Up to about 40 minutes of run time', 'Converts into a handheld for stairs and cars'],
      { Type: 'Cordless stick vacuum', 'Run time': 'Up to about 40 minutes', 'Bin volume': 'About 0.54 L', Tools: 'Includes soft roller and motorised heads', Weight: 'About 2.6 kg' },
      'The Dyson V8 Absolute is a cordless stick vacuum that moves from floors to stairs, sofas and the car with a quick change of tool.|The soft roller head picks up fine dust and larger debris from hard floors, and a lightweight handheld mode reaches high shelves.', 'Best for flats and houses where you want a quick clean without the cord.'],
    ['xiaomi-air-purifier-4', 'kitchen', 'air', 'home', 'Xiaomi', 'Smart Air Purifier 4', 'purifier', '#eef1f4', '#f58220', 10999, 14999, 4.3, 22800, '5K+', 33, 'Best seller', 'White',
      'Smart Air Purifier 4 with True HEPA Filter and App Control', 'Xiaomi air purifier',
      ['True HEPA filter for fine particles', 'Covers bedrooms and living rooms up to about 48 m²', 'App and voice control with a live air-quality display'],
      { Type: 'Air purifier', Filter: 'True HEPA with activated carbon', Coverage: 'Up to about 48 m²', Display: 'OLED air-quality display', Connectivity: 'Wi-Fi with app and voice control' },
      'The Xiaomi Smart Air Purifier 4 pulls in room air through a True HEPA filter to remove fine dust and pollen, and shows the air quality on a built-in display.|Control it from the app or by voice, and set it to run quietly overnight.', 'Best for city homes where air quality is a concern.'],
    ['honeywell-air-touch-v1', 'kitchen', 'air', 'home', 'Honeywell', 'Air Touch V1', 'purifier', '#2c3138', '#4ec3b0', 8999, 14500, 4.2, 14950, '4K+', 29, 'Deal', 'Black',
      'Air Touch V1 Room Air Purifier with HEPA Filter and Touch Controls', 'Honeywell air purifier',
      ['Multi-stage filtration with a HEPA filter', 'Touch controls with an air-quality indicator', 'Sleep mode for quiet running at night'],
      { Type: 'Air purifier', Filtration: 'Pre-filter, HEPA and activated carbon', Controls: 'Touch panel with air-quality indicator', Modes: 'Auto, sleep and manual speeds', Design: 'Compact floor-standing unit' },
      'The Honeywell Air Touch V1 cleans room air in several stages, starting with a pre-filter and finishing with HEPA and carbon filters.|A touch panel and a colour-coded indicator show you how clean the air is, and sleep mode keeps it quiet at night.', 'Best for bedrooms and home offices.'],

    /* ---- Work & study ---- */
    ['lenovo-ideapad-slim-3', 'work', 'laptops', 'computers', 'Lenovo', 'IdeaPad Slim 3 (15.6 in)', 'laptop', '#8f98a4', '#3b82c4', 47990, 71990, 4.2, 8210, '3K+', 21, 'Best seller', 'Arctic Grey',
      'IdeaPad Slim 3 Laptop, 13th Gen Intel Core i5, 16 GB RAM, 512 GB SSD, 15.6" FHD', 'Lenovo thin and light laptop',
      ['13th Gen Intel Core i5 for everyday work and study', '16 GB RAM and a 512 GB SSD', '15.6-inch Full HD display'],
      { Processor: '13th Gen Intel Core i5', Memory: '16 GB RAM', Storage: '512 GB SSD', Display: '15.6 in Full HD', 'Operating system': 'Windows 11 Home', Weight: 'About 1.6 kg' },
      'The IdeaPad Slim 3 is a dependable everyday laptop with a 13th Gen Core i5, 16 GB of RAM and a fast SSD for quick boots and smooth multitasking.|A 15.6-inch Full HD screen gives you room to work, and a slim body makes it easy to carry between classes or the office.', 'Best for students, office work and everyday browsing.'],
    ['asus-vivobook-15', 'work', 'laptops', 'computers', 'ASUS', 'Vivobook 15', 'laptop', '#a9b0bb', '#e0a63a', 45990, 66990, 4.1, 6420, '2K+', 18, 'Deal', 'Silver',
      'Vivobook 15 Laptop, Intel Core i5, 16 GB RAM, 512 GB SSD, 15.6" FHD', 'ASUS laptop',
      ['Intel Core i5 with 16 GB RAM for smooth multitasking', '512 GB SSD', '15.6-inch Full HD display'],
      { Processor: 'Intel Core i5', Memory: '16 GB RAM', Storage: '512 GB SSD', Display: '15.6 in Full HD', 'Operating system': 'Windows 11 Home', Weight: 'About 1.7 kg' },
      'The Vivobook 15 is a good all-rounder for work and study, with a Core i5 processor, 16 GB of RAM and a fast SSD.|The full-size keyboard and 15.6-inch Full HD display make long document and spreadsheet sessions comfortable.', 'Best for office work, college and a first serious laptop.'],
    ['sandisk-extreme-portable-ssd', 'work', 'storage', 'computers', 'SanDisk', 'Extreme Portable SSD V2 (1 TB)', 'ssd', '#2a2d34', '#f58220', 8999, 14999, 4.5, 38400, '8K+', 42, 'Best seller', 'Black/Orange',
      'Extreme Portable SSD V2 1 TB, Up to 1050 MB/s, USB-C', 'SanDisk portable SSD',
      ['Read speeds up to 1050 MB/s', 'Water and dust resistant (IP55)', 'USB-C with a cable for both USB-C and USB-A ports'],
      { Capacity: '1 TB', 'Read speed': 'Up to 1050 MB/s', Interface: 'USB 3.2 Gen 2 Type-C', 'Water resistance': 'IP55', Weight: 'Pocket-sized' },
      'The Extreme Portable SSD is a pocket-sized drive that moves big files quickly, whether you are editing video or backing up a phone.|A rugged shell resists dust and splashes, and the included cables make it easy to connect to laptops and phones alike.', 'Best for photographers, video editors and students who back up often.'],
    ['wd-my-passport-2tb', 'work', 'storage', 'computers', 'WD', 'My Passport (2 TB)', 'hdd', '#26324a', '#e24d3d', 5799, 7999, 4.4, 56200, '10K+', 60, 'Deal', 'Black, Blue',
      'My Passport 2 TB Portable External Hard Drive with Password Protection', 'WD portable hard drive',
      ['2 TB of storage for photos, videos and backups', 'Password protection with hardware encryption', 'Works with Windows and macOS after reformatting'],
      { Capacity: '2 TB', Type: 'Portable hard drive (HDD)', Interface: 'USB 3.0', Security: '256-bit AES hardware encryption with password protection', Backup: 'WD Backup software included' },
      'The My Passport is a simple, reliable portable hard drive that gives you 2 TB of room for photos, videos and documents.|Password protection with hardware encryption keeps your files private, and the included backup software helps you set up automatic backups.', 'Best for large photo libraries and affordable backups.'],
    ['logitech-mx-master-3s', 'work', 'input', 'computers', 'Logitech', 'MX Master 3S', 'mouse', '#3a3f48', '#8e949f', 8995, 10995, 4.6, 14300, '4K+', 26, 'Best seller', 'Graphite, Pale Grey',
      'MX Master 3S Wireless Performance Mouse, 8000 DPI, Quiet Clicks', 'Logitech wireless mouse',
      ['8000 DPI sensor that tracks on almost any surface', 'Quiet clicks and an ultra-fast scroll wheel', 'Up to about 70 days on a full charge'],
      { Sensor: '8000 DPI', Battery: 'Up to about 70 days on a full charge', Connectivity: 'Bluetooth and Logi Bolt receiver', Devices: 'Pair with up to 3 devices', Scroll: 'MagSpeed electromagnetic wheel' },
      'The MX Master 3S is built for people who work with a mouse all day: a sculpted shape, a precise 8000 DPI sensor and a scroll wheel that can skim through long documents.|Quiet clicks keep shared spaces peaceful, and it pairs with up to three devices so you can switch between a laptop and a tablet.', 'Best for designers, developers and anyone with a long working day.'],
    ['logitech-m331-silent-plus', 'work', 'input', 'computers', 'Logitech', 'M331 Silent Plus', 'mouse', '#2b2f36', '#e24d3d', 899, 1495, 4.4, 61200, '10K+', 70, 'Best seller', 'Black, Red, Blue',
      'M331 Silent Plus Wireless Mouse, 90% Less Noise, 1000 DPI', 'Logitech silent wireless mouse',
      ['90% quieter clicks than a standard mouse', 'Up to about 24 months of battery life on one AA battery', 'Comfortable right-hand shape with rubber side grips'],
      { Sensor: '1000 DPI optical', Connectivity: '2.4 GHz USB receiver', Battery: '1 × AA, up to about 24 months', Buttons: '3 buttons plus scroll wheel', Hand: 'Right-handed' },
      'The M331 Silent Plus keeps the click feel but cuts the click noise, so it suits libraries, shared offices and late-night work.|A small USB receiver gives a steady 2.4 GHz connection, and one AA battery runs for months.', 'Best for students and office users who want a quiet, comfortable everyday mouse.'],
    ['logitech-pebble-m350', 'work', 'input', 'computers', 'Logitech', 'Pebble M350', 'tmouse', '#d7d9de', '#8e949f', 1295, 1995, 4.4, 22800, '5K+', 44, 'New', 'Graphite, Rose, Off-white',
      'Pebble M350 Slim Wireless Mouse, Bluetooth or USB Receiver, Silent Clicks', 'Logitech slim Bluetooth mouse',
      ['Slim, low profile that slips into a laptop bag', 'Bluetooth or USB receiver, your choice', 'Silent clicks and a quiet scroll wheel'],
      { Sensor: '1000 DPI optical', Connectivity: 'Bluetooth and 2.4 GHz USB receiver', Battery: '1 × AA, up to about 18 months', Buttons: '3 buttons plus scroll wheel', Hand: 'Right-handed' },
      'The Pebble M350 is a slim, quiet mouse with a soft, rounded shape that looks good beside a laptop.|It connects over Bluetooth or the included USB receiver, so it works with laptops, tablets and more.', 'Best for laptop users who want a slim, stylish mouse for work and travel.'],
    ['logitech-g102-lightsync', 'work', 'input', 'computers', 'Logitech', 'G102 LIGHTSYNC', 'gmouse', '#1e2127', '#7c4dff', 1495, 2495, 4.5, 48500, '10K+', 58, 'Best seller', 'Black, White',
      'G102 LIGHTSYNC Wired Gaming Mouse, 8000 DPI, RGB, 6 Programmable Buttons', 'Logitech wired gaming mouse',
      ['8000 DPI sensor with adjustable speed', 'RGB lighting you can customise', '6 programmable buttons'],
      { Sensor: '8000 DPI optical', Connectivity: 'Wired USB', Buttons: '6 programmable buttons', Lighting: 'RGB LIGHTSYNC', Weight: 'About 85 g', Hand: 'Right-handed' },
      'The G102 is a popular first gaming mouse: a precise sensor, six programmable buttons and RGB lighting at a friendly price.|A light, simple shape is comfortable for long sessions, and the on-the-fly DPI button lets you change speed during a game.', 'Best for first-time gamers and students who also game.'],
    ['logitech-g502-hero', 'work', 'input', 'computers', 'Logitech', 'G502 HERO', 'gmouse', '#1b1d22', '#3ddc84', 3995, 5995, 4.6, 19600, '5K+', 31, 'Deal', 'Black',
      'G502 HERO High Performance Wired Gaming Mouse, 25,600 DPI, 11 Buttons', 'Logitech G502 gaming mouse',
      ['HERO 25K sensor up to 25,600 DPI', '11 programmable buttons and tunable weights', 'Hyper-fast scroll wheel that can free-spin'],
      { Sensor: 'HERO 25K, up to 25,600 DPI', Connectivity: 'Wired USB', Buttons: '11 programmable buttons', Lighting: 'RGB LIGHTSYNC', Weight: 'About 121 g (adjustable with weights)', Hand: 'Right-handed' },
      'The G502 HERO is a long-time favourite for serious gamers, with a very accurate sensor and plenty of buttons for shortcuts and macros.|Adjustable weights let you tune how heavy it feels, and the dual-mode scroll wheel switches between click-by-click and free-spin.', 'Best for competitive and strategy gamers who like lots of shortcuts.'],
    ['logitech-mx-anywhere-3s', 'work', 'input', 'computers', 'Logitech', 'MX Anywhere 3S', 'tmouse', '#8a909b', '#1fb6a6', 7495, 9495, 4.5, 8400, '2K+', 25, 'New', 'Graphite, Pale Grey',
      'MX Anywhere 3S Compact Wireless Performance Mouse, 8000 DPI, Quiet Clicks', 'Logitech compact wireless mouse',
      ['Compact body made for travel', '8000 DPI sensor that works even on glass', 'Quiet clicks and USB-C quick charging'],
      { Sensor: '8000 DPI', Battery: 'Up to about 70 days on a full charge', Connectivity: 'Bluetooth and Logi Bolt receiver', Devices: 'Pair with up to 3 devices', Scroll: 'MagSpeed electromagnetic wheel' },
      'The MX Anywhere 3S packs the MX Master’s precision into a smaller body that is easy to carry.|It tracks on almost any surface, even glass, and pairs with up to three devices for a smooth switch between laptop and tablet.', 'Best for people who work from cafés, desks and trains.'],
    ['logitech-mx-vertical', 'work', 'input', 'computers', 'Logitech', 'MX Vertical', 'vmouse', '#32363e', '#4aa3df', 7999, 9995, 4.4, 5100, '1K+', 18, '', 'Graphite',
      'MX Vertical Advanced Ergonomic Wireless Mouse, 57° Angle, 4000 DPI', 'Logitech vertical ergonomic mouse',
      ['57° vertical angle keeps your hand in a handshake position', '4000 DPI sensor, adjustable on the fly', 'Rechargeable with USB-C'],
      { Sensor: '4000 DPI', Angle: '57° vertical', Connectivity: 'Bluetooth and USB receiver', Devices: 'Pair with up to 2 devices', Battery: 'Up to about 4 months on a full charge' },
      'The MX Vertical turns your hand to a natural handshake position, which many people find more comfortable than lying flat.|A precise sensor and a rechargeable battery make it a good everyday mouse for long hours at a desk.', 'Best for people who spend all day on a computer and want a more comfortable posture.'],
    ['razer-deathadder-essential', 'work', 'input', 'computers', 'Razer', 'DeathAdder Essential', 'gmouse', '#15171b', '#44d62c', 1799, 2999, 4.4, 36200, '10K+', 49, 'Best seller', 'Black',
      'DeathAdder Essential Wired Gaming Mouse, 6400 DPI, 5 Buttons', 'Razer wired gaming mouse',
      ['Ergonomic shape loved by esports players', '6400 DPI optical sensor', '5 programmable buttons'],
      { Sensor: '6400 DPI optical', Connectivity: 'Wired USB', Buttons: '5 programmable buttons', Weight: 'About 96 g', Hand: 'Right-handed' },
      'The DeathAdder shape is one of the most popular in gaming, with a high, curved back that fills the palm.|Five programmable buttons and a 6400 DPI sensor keep it simple and accurate for FPS and everyday use.', 'Best for right-handed gamers with medium to large hands.'],
    ['razer-viper-mini', 'work', 'input', 'computers', 'Razer', 'Viper Mini', 'gmouse', '#17191d', '#44d62c', 2299, 3499, 4.4, 17900, '5K+', 37, 'Deal', 'Black',
      'Viper Mini Ultralight Wired Gaming Mouse, 8500 DPI, Speedflex Cable', 'Razer lightweight gaming mouse',
      ['Ultralight at about 61 g', '8500 DPI optical sensor', 'Soft, flexible cable that does not drag'],
      { Sensor: '8500 DPI optical', Connectivity: 'Wired USB (Speedflex cable)', Buttons: '6 programmable buttons', Weight: 'About 61 g', Lighting: 'Razer Chroma RGB' },
      'The Viper Mini is a very light, compact gaming mouse for fast, small movements.|A flexible cable keeps the drag low, and RGB lighting adds a little colour to the desk.', 'Best for fast-paced shooters and gamers with small to medium hands.'],
    ['hp-x200-wireless-mouse', 'work', 'input', 'computers', 'HP', 'X200 Wireless Mouse', 'mouse', '#2d3138', '#4aa3df', 599, 999, 4.2, 44100, '10K+', 90, 'Deal', 'Black, Silver',
      'X200 Wireless Mouse, 2.4 GHz, 1600 DPI, Silent Clicks', 'HP wireless mouse',
      ['2.4 GHz wireless with a nano receiver', 'Adjustable DPI up to 1600', 'Quiet clicks and auto-sleep to save battery'],
      { Sensor: '1600 DPI optical', Connectivity: '2.4 GHz USB receiver', Battery: '1 × AA', Buttons: '3 buttons plus scroll wheel', Hand: 'Ambidextrous' },
      'The HP X200 is an affordable everyday wireless mouse with a comfortable shape that works for both hands.|The tiny receiver stays plugged in, and auto-sleep helps the battery last.', 'Best for homes, schools and offices that need a reliable basic mouse.'],
    ['dell-ms116-wired-mouse', 'work', 'input', 'computers', 'Dell', 'MS116 Wired Optical Mouse', 'mouse', '#2a2d33', '#8e949f', 349, 599, 4.3, 76800, '20K+', 120, 'Best seller', 'Black',
      'MS116 USB Wired Optical Mouse, 1000 DPI, Plug and Play', 'Dell wired optical mouse',
      ['Plug and play — no software to install', '1000 DPI optical sensor', 'Ambidextrous shape for either hand'],
      { Sensor: '1000 DPI optical', Connectivity: 'Wired USB', Buttons: '3 buttons plus scroll wheel', Cable: 'About 1.8 m', Hand: 'Ambidextrous' },
      'The MS116 is a simple, dependable wired mouse that works the moment you plug it in.|It is a good spare for the office, a school lab or a family PC.', 'Best for offices, schools and anyone who wants a spare mouse that just works.'],
    ['dell-wm118-wireless-mouse', 'work', 'input', 'computers', 'Dell', 'WM118 Wireless Mouse', 'mouse', '#272a30', '#e24d3d', 749, 1299, 4.3, 39600, '10K+', 85, '', 'Black, Red',
      'WM118 Wireless Optical Mouse, 2.4 GHz, 1000 DPI, Long Battery Life', 'Dell wireless optical mouse',
      ['2.4 GHz wireless with a nano receiver', 'Up to about 12 months of battery life', 'Comfortable, slightly contoured shape'],
      { Sensor: '1000 DPI optical', Connectivity: '2.4 GHz USB receiver', Battery: '1 × AA, up to about 12 months', Buttons: '3 buttons plus scroll wheel', Hand: 'Ambidextrous' },
      'The WM118 gives you cable-free comfort without a big price tag.|The nano receiver is easy to leave plugged into a laptop, and a long battery life means you rarely change batteries.', 'Best for everyday office and home use.'],
    ['zebronics-transformer-m-gaming-mouse', 'work', 'input', 'computers', 'Zebronics', 'Transformer-M Gaming Mouse', 'gmouse', '#202329', '#ff3d71', 699, 1499, 4.1, 52300, '10K+', 95, 'Deal', 'Black',
      'Zebronics Transformer-M Wired Gaming Mouse, 3200 DPI, RGB, 6 Buttons', 'Zebronics budget gaming mouse',
      ['Up to 3200 DPI, four adjustable levels', 'RGB lighting with multiple modes', '6 buttons and a braided cable'],
      { Sensor: 'Up to 3200 DPI optical', Connectivity: 'Wired USB (braided cable)', Buttons: '6 buttons', Lighting: 'RGB', Hand: 'Right-handed' },
      'The Transformer-M is a budget gaming mouse with RGB lighting, adjustable DPI and a braided cable that resists tangles.|It is a handy first step into gaming without spending much.', 'Best for budget gamers and students.'],
    ['lenovo-300-wireless-compact-mouse', 'work', 'input', 'computers', 'Lenovo', '300 Wireless Compact Mouse', 'tmouse', '#2c3037', '#e2231a', 799, 1299, 4.3, 31400, '5K+', 66, '', 'Black, Grey',
      '300 Wireless Compact Mouse, 2.4 GHz, 1600 DPI, Ambidextrous', 'Lenovo compact wireless mouse',
      ['Compact size fits small hands and bags', '1600 DPI optical sensor', 'Ambidextrous design with a nano receiver'],
      { Sensor: '1600 DPI optical', Connectivity: '2.4 GHz USB receiver', Battery: '1 × AA', Buttons: '3 buttons plus scroll wheel', Hand: 'Ambidextrous' },
      'The 300 Wireless Compact is a small, light mouse that is easy to carry in a laptop bag.|It works for left or right hand and uses a small receiver that stores neatly.', 'Best for students and travellers who want a small, light mouse.'],
    ['amazon-basics-wireless-mouse', 'work', 'input', 'computers', 'Amazon Basics', 'Wireless Computer Mouse', 'mouse', '#3b3f46', '#ff9900', 499, 899, 4.2, 28700, '10K+', 110, 'Deal', 'Black',
      'Amazon Basics Wireless Computer Mouse with Nano Receiver, 1600 DPI', 'Amazon Basics wireless mouse',
      ['2.4 GHz wireless with a nano receiver', 'Three adjustable DPI levels', 'Works with Windows and Mac'],
      { Sensor: 'Up to 1600 DPI optical', Connectivity: '2.4 GHz USB receiver', Battery: '1 × AA', Buttons: '3 buttons plus scroll wheel', Hand: 'Ambidextrous' },
      'A no-fuss wireless mouse at a friendly price, with a nano receiver and three DPI levels.|It works with Windows and Mac computers and is a sensible pick for everyday use.', 'Best for everyday home and office use on a budget.'],
    ['keychron-k2-v2', 'work', 'input', 'computers', 'Keychron', 'K2 (Version 2)', 'keyboard', '#3a3f48', '#4aa3df', 8499, 9999, 4.5, 6120, '2K+', 31, 'New', 'Grey',
      'K2 Version 2 Wireless Mechanical Keyboard, 75% Layout, Gateron Switches', 'Keychron wireless mechanical keyboard',
      ['Compact 75% layout with 84 keys', 'Bluetooth 5.1 and wired USB-C, switch between up to 3 devices', 'Works with Mac and Windows'],
      { Layout: '75% (84 keys)', Switches: 'Gateron mechanical', Connectivity: 'Bluetooth 5.1 and wired USB-C', Devices: 'Pair with up to 3 devices', Battery: '4000 mAh' },
      'The Keychron K2 is a compact mechanical keyboard that keeps the arrow keys and function row but drops the number pad to save desk space.|Wireless Bluetooth, a USB-C wired mode and keycaps for both Mac and Windows make it an easy fit for any setup.', 'Best for developers, writers and desk-setup fans.'],
    ['dell-p2425h', 'work', 'monitors', 'computers', 'Dell', 'P2425H 24" Monitor', 'monitor', '#2b3037', '#4aa3df', 13499, 21999, 4.4, 3780, '1K+', 20, 'Deal', 'Black',
      'P2425H 24-inch Full HD IPS Monitor, 100 Hz, Height Adjustable', 'Dell 24 inch monitor',
      ['IPS panel with wide viewing angles and accurate colour', '100 Hz refresh rate for smoother scrolling', 'Height, tilt, swivel and pivot adjustable stand'],
      { 'Screen size': '23.8 in', Panel: 'IPS', Resolution: '1920 × 1080 Full HD', 'Refresh rate': '100 Hz', Ports: 'HDMI, DisplayPort, VGA and a USB hub', Stand: 'Height, tilt, swivel and pivot' },
      'The Dell P2425H is a professional 24-inch monitor with an IPS panel for steady colour from any seat and a 100 Hz refresh rate for smoother scrolling.|The fully adjustable stand and built-in USB hub make it an easy desk upgrade for long work days.', 'Best for office work, coding and spreadsheets.'],
    ['lg-24mr400', 'work', 'monitors', 'computers', 'LG', '24MR400-B 24" Monitor', 'monitor', '#20242a', '#c0392b', 8999, 12999, 4.3, 12400, '4K+', 55, 'Best seller', 'Black',
      '24MR400-B 24-inch Full HD IPS Monitor, 100 Hz, AMD FreeSync', 'LG 24 inch monitor',
      ['IPS panel with wide viewing angles', '100 Hz refresh rate with AMD FreeSync', 'Slim, minimal bezel design'],
      { 'Screen size': '23.8 in', Panel: 'IPS', Resolution: '1920 × 1080 Full HD', 'Refresh rate': '100 Hz', Ports: 'HDMI and D-Sub', Sync: 'AMD FreeSync' },
      'The LG 24MR400 pairs an IPS panel with a smooth 100 Hz refresh rate in a slim, minimal-bezel body that suits any desk.|AMD FreeSync keeps casual gaming tear-free, and the IPS colours make documents and video look natural.', 'Best for students and first monitor upgrades.'],
    ['skybags-brat-backpack', 'work', 'bags', 'computers', 'Skybags', 'Brat Laptop Backpack', 'backpack', '#2b3a55', '#ff9900', 1299, 2999, 4.1, 21540, '9K+', 73, 'Deal', 'Navy, Black, Grey',
      'Brat Laptop Backpack with Padded Laptop Compartment', 'Skybags laptop backpack',
      ['Padded compartment for your laptop', 'Multiple pockets for chargers, books and bottles', 'Padded shoulder straps for everyday carry'],
      { Type: 'Laptop backpack', Compartments: 'Main compartment, padded laptop sleeve and front pockets', Straps: 'Padded shoulder straps', Fabric: 'Polyester' },
      'The Skybags Brat is a roomy everyday backpack with a padded sleeve for your laptop and plenty of pockets for the rest.|Padded shoulder straps keep it comfortable on a daily commute, and the simple design suits college as well as the office.', 'Best for college and the daily commute.'],
    ['anker-737-power-bank', 'work', 'power', 'computers', 'Anker', '737 Power Bank (24K)', 'powerbank', '#23272d', '#4fd1c5', 12999, 15999, 4.5, 4380, '1K+', 15, 'Flagship', 'Black',
      '737 Power Bank (PowerCore 24K), 140 W Output with Smart Display', 'Anker high-capacity power bank',
      ['24,000 mAh capacity for several phone charges', 'Up to 140 W output — can charge a laptop', 'Smart display shows power in and out'],
      { Capacity: '24,000 mAh', Output: 'Up to 140 W (USB-C)', Ports: '2 × USB-C and 1 × USB-A', Display: 'Smart colour display' },
      'The Anker 737 is a high-power bank that can charge a phone several times over or top up a laptop on the go.|A smart display shows exactly how much power is flowing in and out, and the three ports let you charge multiple devices at once.', 'Best for frequent travellers who charge phone and laptop together.'],
    ['xiaomi-power-bank-4i', 'work', 'power', 'computers', 'Xiaomi', 'Power Bank 4i (20000 mAh)', 'powerbank', '#2a2d33', '#ff6900', 2299, 3499, 4.2, 88400, '15K+', 90, 'Best seller', 'Black',
      'Power Bank 4i 20000 mAh, 33 W Fast Charging, USB-C and USB-A', 'Xiaomi power bank',
      ['20,000 mAh capacity — several phone charges per charge', 'Up to 33 W fast charging', 'USB-C and USB-A outputs'],
      { Capacity: '20,000 mAh', Output: 'Up to 33 W', Ports: 'USB-C and USB-A outputs', Protection: 'Multiple safety protections' },
      'The Xiaomi Power Bank 4i packs 20,000 mAh into a solid, pocketable body and supports up to 33 W fast charging for compatible phones.|With both USB-C and USB-A outputs, it will charge your phone, earbuds and watch on the same trip.', 'Best for everyday carry and long travel days.'],

    /* ---- Fitness & wearables ---- */
    ['samsung-galaxy-watch7', 'fitness', 'watches', 'wearables', 'Samsung', 'Galaxy Watch7 (44 mm)', 'watch', '#2f3640', '#8aa0b8', 26999, 32999, 4.3, 4620, '2K+', 17, 'New', 'Green, Silver',
      'Galaxy Watch7 44 mm Bluetooth Smartwatch with Health Sensors', 'Samsung smartwatch',
      ['Bright AMOLED display in a slim 44 mm case', 'Heart-rate, ECG and body-composition sensors', 'Up to about 40 hours of battery'],
      { Display: '1.5 in AMOLED', Battery: 'Up to about 40 hours', Sensors: 'Heart rate, ECG and body composition', 'Water resistance': '5 ATM and IP68', Compatibility: 'Android phones' },
      'The Galaxy Watch7 is a slim, bright smartwatch that tracks workouts, sleep and heart health from your wrist.|It pairs with Android phones for calls, notifications and apps, and its sensors cover heart rate, ECG and body composition.', 'Best for Android users who want a full-featured watch.'],
    ['garmin-forerunner-165', 'fitness', 'watches', 'wearables', 'Garmin', 'Forerunner 165', 'watch', '#1d2733', '#3ec1b6', 24990, 29990, 4.5, 2380, '1K+', 12, 'Flagship', 'Black, Turquoise',
      'Forerunner 165 GPS Running Smartwatch with AMOLED Display', 'Garmin GPS running watch',
      ['Built-in GPS for pace and distance without your phone', 'Bright AMOLED display', 'Up to about 11 days of battery in smartwatch mode'],
      { Display: '1.2 in AMOLED', Battery: 'Up to about 11 days (smartwatch mode)', Navigation: 'Built-in GPS', 'Water resistance': '5 ATM', Training: 'Running metrics and recovery insights' },
      'The Forerunner 165 is a running-focused smartwatch with built-in GPS, a bright AMOLED screen and training metrics that explain how hard you worked.|With up to about 11 days of battery in smartwatch mode, it works for week-long trips between charges.', 'Best for runners who want accurate GPS and training insights.'],
    ['fireboltt-ninja-call-pro-plus', 'fitness', 'watches', 'wearables', 'Fire-Boltt', 'Ninja Call Pro Plus', 'watch', '#1c1f24', '#ff9f1c', 1299, 8999, 4.0, 52300, '30K+', 140, 'Deal', 'Black, Blue, Gold',
      'Ninja Call Pro Plus Bluetooth Calling Smartwatch, 1.83" Display', 'Fire-Boltt Bluetooth calling smartwatch',
      ['Bluetooth calling from your wrist', '1.83-inch bright display', 'Health tracking and many sports modes'],
      { Display: '1.83 in HD', Calling: 'Bluetooth calling', Battery: 'Up to about 7 days (manufacturer claim)', Features: 'Heart rate, SpO₂ and sports modes', 'Voice assistant': 'Built-in' },
      'The Ninja Call Pro Plus is an affordable smartwatch that lets you take calls on your wrist and keep an eye on heart rate and activity.|A large 1.83-inch screen and plenty of sports modes make it a lot of watch for the price.', 'Best for first-time smartwatch buyers on a budget.'],
    ['xiaomi-smart-band-9', 'fitness', 'bands', 'wearables', 'Xiaomi', 'Smart Band 9', 'band', '#1e2227', '#ff6900', 3499, 4999, 4.3, 12800, '5K+', 47, 'New', 'Midnight Black, Mystic Rose',
      'Smart Band 9 Fitness Tracker with 1.62" AMOLED Display, Up to 21 Days Battery', 'Xiaomi fitness band',
      ['Bright 1.62-inch AMOLED display', 'Up to about 21 days of battery in typical use', '150+ sports modes and 5 ATM water resistance'],
      { Display: '1.62 in AMOLED', Battery: 'Up to about 21 days (typical use)', 'Sports modes': '150+', 'Water resistance': '5 ATM', Sensors: 'Heart rate, SpO₂ and sleep tracking' },
      'The Smart Band 9 is a slim, bright fitness tracker that records workouts, sleep and heart rate and still lasts weeks between charges.|With a big AMOLED screen and over 150 sports modes, it is a simple, affordable way to get started with fitness tracking.', 'Best for everyday tracking, steps and sleep.'],
    ['fitbit-charge-6', 'fitness', 'bands', 'wearables', 'Fitbit', 'Charge 6', 'band', '#2a2d33', '#7ad7f0', 12999, 14999, 4.2, 5460, '1K+', 22, 'Deal', 'Obsidian, Porcelain',
      'Charge 6 Advanced Fitness Tracker with Built-in GPS and Heart-Rate Tracking', 'Fitbit fitness tracker',
      ['Built-in GPS for pace and distance', 'Heart-rate tracking with activity and sleep insights', 'Up to about 7 days of battery'],
      { Display: 'Colour AMOLED touchscreen', Battery: 'Up to about 7 days', Navigation: 'Built-in GPS', 'Water resistance': '50 m', Sensors: 'Heart rate and sleep tracking' },
      'The Charge 6 is an advanced fitness tracker with built-in GPS, so you can leave your phone at home on a run and still get your route and pace.|It tracks heart rate, sleep and daily activity, and turns them into simple scores and trends.', 'Best for runners and gym-goers who like data.'],
    ['adidas-runfalcon-5', 'fitness', 'shoes', 'fashion', 'Adidas', 'Runfalcon 5', 'shoe', '#1f2a44', '#e8e8ec', 3999, 5999, 4.2, 18900, '6K+', 58, 'Deal', 'Navy, Black, Grey',
      'Runfalcon 5 Men’s Running Shoes, Breathable Mesh', 'Adidas running shoes',
      ['Breathable mesh upper', 'Cushioned midsole for daily runs and gym sessions', 'Durable rubber outsole'],
      { Type: 'Running shoes', Upper: 'Breathable mesh', Closure: 'Lace-up', Sole: 'Rubber outsole', Use: 'Daily running and gym' },
      'The Runfalcon 5 is a simple, comfortable running shoe with a breathable upper and cushioned midsole for everyday runs.|A grippy outsole and a secure lace-up fit make it a good pick for the gym, the park and daily errands.', 'Best for beginner runners and everyday wear.'],
    ['asics-gel-excite-10', 'fitness', 'shoes', 'fashion', 'ASICS', 'Gel-Excite 10', 'shoe', '#3a2f5c', '#f2c94c', 4999, 6999, 4.3, 7340, '3K+', 36, 'Best seller', 'Black, Blue',
      'Gel-Excite 10 Men’s Running Shoes with GEL Cushioning', 'ASICS running shoes',
      ['GEL technology in the heel to soften impact', 'Engineered mesh upper for breathability', 'Flexible, grippy outsole'],
      { Type: 'Running shoes', Upper: 'Engineered mesh', Cushioning: 'GEL technology in the heel', Closure: 'Lace-up', Use: 'Daily running' },
      'The ASICS Gel-Excite 10 is an everyday running shoe that adds GEL cushioning in the heel to soften every footstrike.|An engineered mesh upper keeps your feet cool, while the flexible outsole feels natural from heel to toe.', 'Best for daily runs and walkers who want extra heel cushioning.'],
    ['puma-velocity-nitro-3', 'fitness', 'shoes', 'fashion', 'Puma', 'Velocity NITRO 3', 'shoe', '#c0392b', '#f4f4f6', 8999, 14999, 4.4, 4210, '2K+', 19, 'Flagship', 'Black, Red, Blue',
      'Velocity NITRO 3 Men’s Running Shoes with NITRO Foam', 'Puma running shoes',
      ['NITRO foam midsole for responsive cushioning', 'Engineered mesh upper', 'PUMAGRIP outsole for traction'],
      { Type: 'Running shoes', Upper: 'Engineered mesh', Midsole: 'NITRO foam', Outsole: 'PUMAGRIP rubber', Closure: 'Lace-up' },
      'The Velocity NITRO 3 uses Puma’s NITRO foam midsole for a soft yet springy ride over longer distances.|The PUMAGRIP outsole bites into the road, while the engineered mesh upper keeps the shoe breathable and light.', 'Best for regular runners who put in the miles.'],
    ['omron-hem-7120', 'fitness', 'health', 'wearables', 'Omron', 'HEM-7120 BP Monitor', 'bpmon', '#eef1f4', '#3b82c4', 1999, 2999, 4.4, 41200, '8K+', 77, 'Best seller', 'White',
      'HEM-7120 Fully Automatic Digital Blood Pressure Monitor, Upper Arm', 'Omron blood pressure monitor',
      ['Fully automatic upper-arm measurement', 'Large, easy-to-read display', 'Fits upper arms of about 22–32 cm'],
      { Type: 'Upper-arm automatic BP monitor', Cuff: 'Fits arms of about 22–32 cm', Display: 'Large digital display', Power: 'Batteries or adapter' },
      'The Omron HEM-7120 is a fully automatic upper-arm blood pressure monitor that gives you a quick, one-touch reading at home.|A big display and a simple design make it easy to use, so you can build a record of your readings to share with your doctor.', 'Best for keeping a regular eye on blood pressure at home, alongside your doctor’s advice.'],
    ['mi-body-composition-scale-2', 'fitness', 'health', 'wearables', 'Xiaomi', 'Mi Body Composition Scale 2', 'scale', '#f1f2f4', '#ff6900', 1999, 2999, 4.3, 36500, '6K+', 66, 'Deal', 'White',
      'Mi Body Composition Scale 2 with 13 Body Metrics, Bluetooth 5.0', 'Xiaomi smart weighing scale',
      ['Tracks weight, BMI, body fat and 13 body metrics in total', 'Bluetooth 5.0 sync with the app', 'Supports up to 150 kg'],
      { Type: 'Smart body-composition scale', Metrics: '13 body metrics including weight, BMI and body fat', Capacity: 'Up to 150 kg', Connectivity: 'Bluetooth 5.0 with the Mi Fit app', Power: '4 × AAA batteries' },
      'The Mi Body Composition Scale 2 goes beyond weight, measuring body fat, muscle and other metrics so you can see how your body is changing.|It syncs with the app over Bluetooth to chart your progress over weeks and months.', 'Best for anyone tracking fitness progress at home.']
  ];

  /* ---------- 5. turn the rows into full products ---------- */
  const FALLBACK = { speaker: 'speaker', tws: 'earbuds', neckband: 'earbuds', overear: 'headphones', soundbar: 'speaker', smartspeaker: 'speaker', camera: 'gift', plug: 'charger', airfryer: 'airfryer', mixer: 'airfryer', robovac: 'gift', stickvac: 'gift', purifier: 'gift', laptop: 'laptop', ssd: 'ssd', hdd: 'ssd', keyboard: 'keyboard', mouse: 'keyboard', monitor: 'laptop', backpack: 'backpack', watch: 'smartwatch', band: 'smartwatch', shoe: 'sneakers', scale: 'gift', bpmon: 'gift', powerbank: 'charger', charger: 'charger', espresso: 'airfryer', moka: 'airfryer', display: 'laptop' };
  const MAIN = { sound: 'Sound', kitchen: 'Performance', work: 'Performance', fitness: 'Features' };
  const GROUPS = [
    ['Display', /^(display|screen size|panel|resolution|refresh rate)$/i],
    ['Battery & charging', /^(battery|playtime|run time|fast charge|charging)$/i],
    ['Connectivity', /^(bluetooth|connectivity|ports|interface|codecs|assistant|compatibility|calling|control|sync)$/i],
    ['Design & durability', /^(water resistance|design|weight|material|fabric|straps|stand|compartments|upper|outsole|sole|midsole|closure|ear pads|width|cuff|heat|cleaning)$/i]
  ];
  const groupSpecs = (need, specs, p) => {
    const out = {}, put = (g, k, v) => { (out[g] = out[g] || {})[k] = v; };
    Object.entries(specs).forEach(([k, v]) => { const g = GROUPS.find(x => x[1].test(k)); put(g ? g[0] : MAIN[need], k, v); });
    const order = [MAIN[need], 'Display', 'Battery & charging', 'Connectivity', 'Design & durability'], res = {};
    order.forEach(g => { if (out[g]) res[g] = out[g]; });
    res.General = { Brand: p.brand, Model: p.name, Colours: p.colors.join(', '), Warranty: '1 year manufacturer warranty' };
    return res;
  };

  ROWS.forEach(r => {
    const [id, need, sub, cat, brand, name, kind, c1, c2, price, mrp, rating, reviews, bought, stock, badge, colours, title, alt, hi, specs, desc, who] = r;
    if (P.some(x => x.id === id)) return;
    const p = {
      id, brand, name, cat, need, sub, badge, title, alt, price, mrp, rating, reviews, bought, stock,
      photos: ['a', 'b', 'c'], fallback: FALLBACK[kind] || 'gift', art: { kind, c1, c2 },
      colors: colours.split(',').map(s => s.trim()), home: false, highlights: hi,
      specs: Object.assign({ Brand: brand, Model: name }, specs, { Warranty: '1 year manufacturer warranty' }),
      desc: desc.split('|'), who
    };
    p.specGroups = groupSpecs(need, specs, p);
    P.push(p);
  });

  const byId = {}; P.forEach(p => { byId[p.id] = p; });
  window.NEEDS = NEEDS;

  /* ---------- 6. the need.html page ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ALL_ICON = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width="7" height="7" rx="2"/><rect x="13.500" y="3.500" width="7" height="7" rx="2"/><rect x="3.500" y="13.500" width="7" height="7" rx="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="2"/></svg>';

  const PAGES = (window.PAGES = window.PAGES || {});
  PAGES.need = A => {
    const mount = document.getElementById('needPage'); if (!mount) return;
    const qs = new URLSearchParams(location.search);
    let key = qs.get('need'); if (!NEEDS[key]) key = 'sound';
    const N = NEEDS[key], order = N.subs.map(s => s.k);
    document.title = `${N.title} — Amazon.in Redesign Concept`;
    const items = P.filter(p => p.need === key).sort((a, b) => order.indexOf(a.sub) - order.indexOf(b.sub));
    let active = order.includes(qs.get('sub')) ? qs.get('sub') : 'all';
    const subItems = k => items.filter(p => p.sub === k);
    const art = id => byId[id] ? window.itemArt(byId[id], 0) : '';

    mount.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><a href="index.html#need-h">Shop by need</a><span>›</span><span aria-current="page">${esc(N.label)}</span></nav>
    <header class="needhero" style="--nc:${N.accent}">
      <div class="needhero__txt">
        <span class="needhero__kick">Shop by need</span>
        <h1>${esc(N.title)}</h1>
        <p>${esc(N.lead)}</p>
        <nav class="needswitch" aria-label="Choose a need">
          ${Object.entries(NEEDS).map(([k, n]) => `<a href="need.html?need=${k}" class="needswitch__a${k === key ? ' is-active' : ''}"${k === key ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('')}
        </nav>
      </div>
      <div class="needhero__art" aria-hidden="true">${N.hero.map((id, i) => `<img src="${art(id)}" alt="" class="nh nh--${i + 1}" width="320" height="320">`).join('')}</div>
    </header>

    <div class="subnav" id="subNav" role="tablist" aria-label="Categories in ${esc(N.label)}">
      <button type="button" role="tab" class="sub" data-sub="all" aria-selected="false"><span class="sub__img sub__img--all">${ALL_ICON}</span><span class="sub__t">All</span></button>
      ${N.subs.map(s => `<button type="button" role="tab" class="sub" data-sub="${s.k}" aria-selected="false"><span class="sub__img">${subItems(s.k)[0] ? A.img(subItems(s.k)[0], 0, 160, 'width="72" height="72" loading="lazy"') : ''}</span><span class="sub__t">${esc(s.t)}</span></button>`).join('')}
    </div>

    <section class="subinfo" id="subInfo" aria-live="polite"></section>
    <div class="grid" id="needGrid">${items.map((p, i) => A.cardHTML(p, i)).join('')}</div>
    <p class="sample-note">Prices, ratings and specs are indicative sample content for this design concept — check the brand’s site before buying.</p>`;

    const grid = document.getElementById('needGrid'), info = document.getElementById('subInfo'), nav = document.getElementById('subNav');
    const cards = [...grid.querySelectorAll('.card')];
    cards.forEach(c => { c.dataset.sub = byId[c.dataset.id].sub; });
    const subs = [...nav.querySelectorAll('.sub')];

    const infoHTML = k => {
      const s = N.subs.find(x => x.k === k);
      return s
        ? `<div class="subinfo__main"><h2>${esc(s.t)}</h2><p>${esc(s.s)}</p></div><div class="subinfo__tips"><h3>How to choose</h3><ul>${s.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`
        : `<div class="subinfo__main"><h2>All ${esc(N.label.toLowerCase())} picks</h2><p>Choose a category above to narrow it down and see what to look for.</p></div>`;
    };

    function setSub(k, scroll) {
      active = k;
      subs.forEach(b => { const on = b.dataset.sub === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      const cur = subs.find(b => b.dataset.sub === k);
      if (cur) A.centerTab(cur);
      info.innerHTML = infoHTML(k); info.classList.remove('is-in'); void info.offsetWidth; info.classList.add('is-in');
      let n = 0; const replay = [];
      cards.forEach(c => {
        const show = k === 'all' || c.dataset.sub === k;
        c.hidden = !show;
        if (show) { c.style.setProperty('--d', (n++ * 55) + 'ms'); c.classList.add('in'); c.classList.remove('pop'); replay.push(c); }
      });
      A.flushPop(replay);
      try { history.replaceState(null, '', k === 'all' ? `need.html?need=${key}` : `need.html?need=${key}&sub=${k}`); } catch (e) { /* file:// */ }
      if (scroll) nav.scrollIntoView({ behavior: A.reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
    nav.addEventListener('click', e => { const b = e.target.closest('.sub'); if (b) setSub(b.dataset.sub, true); });
    nav.addEventListener('keydown', e => {
      const i = subs.indexOf(document.activeElement);
      if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
      e.preventDefault();
      const nx = subs[(i + (e.key === 'ArrowRight' ? 1 : -1) + subs.length) % subs.length]; nx.focus(); setSub(nx.dataset.sub, false);
    });
    setSub(active, false);
    if (active !== 'all') setTimeout(() => nav.scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
  };
})();