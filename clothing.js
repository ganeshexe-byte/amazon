/* ==========================================================
   clothing.js — the Clothing store: shirts, T-shirts, polos,
   trousers, pants, jeans, shorts, joggers, kurtas, dresses,
   tops, skirts, leggings, jackets, hoodies, innerwear,
   nightwear and baby rompers — for men, women and kids,
   from small sizes to plus sizes.
   • Adds ~230 clothing products (sample prices/ratings).
   • Draws their pictures in code (extra shapes for window.itemArt).
   • Real size charts (alpha, waist, kids' age, baby, bra) and a
     "find my size" helper used by the product page.
   • Registers clothing.html through the shared shop engine.
   ========================================================== */
(() => {
  'use strict';
  const P = window.PRODUCTS, SH = window.ART_SHAPES, U = window.ART_UTIL;
  if (!P || !SH || !U || !window.registerShop) return;
  const { shade } = U;
  const G = (id, c) => U.grad('b' + id, c, .2, -.22, false);
  const ln = (c, w, d, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

  /* ---------- 1. garment pictures (600 × 600) ---------- */
  const BASES = {
    tee: (c1, c2, id, v) => {
      const body = 'M200 112 L150 140 L92 218 L142 262 L184 226 L184 500 H416 V226 L458 262 L508 218 L450 140 L400 112 C380 150 220 150 200 112Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/>` +
        (v === 'print' ? `<circle cx="300" cy="320" r="52" fill="${c2}"/><circle cx="300" cy="320" r="34" fill="none" stroke="${shade(c2, .5)}" stroke-width="5"/>` : '') +
        `<path d="M200 112 C230 92 370 92 400 112 C380 150 220 150 200 112Z" fill="${shade(c1, -.45)}"/>${ln(c2, 10, 'M200 112 C220 150 380 150 400 112')}${ln(c2, 8, 'M99 226 L147 270')}${ln(c2, 8, 'M501 226 L453 270')}
        ${ln(shade(c1, -.3), 3, 'M184 494 H416')}${ln('#fff', 6, 'M214 190 C206 260 204 340 208 430', 'opacity=".12"')}` };
    },
    shirt: (c1, c2, id) => {
      const body = 'M210 110 L140 150 L84 340 L134 356 L178 214 V502 H422 V214 L466 356 L516 340 L460 150 L390 110 L300 134Z';
      let b = ''; for (let i = 0; i < 5; i++) b += dot(300, 206 + i * 62, 5.5, shade(c1, .55));
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><path d="M210 110 L300 134 L390 110 L300 94Z" fill="${shade(c1, -.4)}"/>
        <path d="M210 110 L300 134 L262 180 L204 142Z" fill="${shade(c1, .2)}"/><path d="M390 110 L300 134 L338 180 L396 142Z" fill="${shade(c1, .2)}"/>
        ${ln(shade(c1, -.4), 3, 'M300 134 V502')}${b}<path d="M222 276 h66 v60 l-33 14 l-33 -14z" fill="none" stroke="${shade(c1, -.32)}" stroke-width="3"/>${ln(c2, 10, 'M86 340 L136 357')}${ln(c2, 10, 'M514 340 L464 357')}` };
    },
    polo: (c1, c2, id, v) => {
      const body = 'M200 112 L150 140 L96 214 L144 258 L184 224 L184 500 H416 V224 L456 258 L504 214 L450 140 L400 112 L300 150Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><path d="M200 112 L300 150 L400 112 L300 98Z" fill="${shade(c1, -.4)}"/>
        <path d="M198 112 L250 96 L302 182 L270 194 L220 148Z" fill="${shade(c1, .22)}"/><path d="M402 112 L350 96 L298 182 L330 194 L380 148Z" fill="${shade(c1, .22)}"/>
        <rect x="284" y="176" width="32" height="100" rx="5" fill="${shade(c1, -.14)}"/>${dot(300, 204, 5.5, shade(c1, .55))}${dot(300, 242, 5.5, shade(c1, .55))}
        ${ln(c2, 9, 'M102 218 L148 262')}${ln(c2, 9, 'M498 218 L452 262')}${ln(shade(c1, -.3), 3, 'M184 494 H416')}` };
    },
    tank: (c1, c2, id) => {
      const body = 'M204 96 L254 96 C262 164 338 164 346 96 L396 96 L420 206 C388 234 384 262 388 300 V502 H212 V300 C216 262 212 234 180 206Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><path d="M254 96 H346 C338 164 262 164 254 96Z" fill="${shade(c1, -.42)}"/>${ln(c2, 7, 'M254 96 C262 164 338 164 346 96')}${ln(c2, 6, 'M204 98 L180 206')}${ln(c2, 6, 'M396 98 L420 206')}${ln(shade(c1, -.3), 3, 'M212 494 H388')}` };
    },
    top: (c1, c2, id) => {
      const body = 'M214 112 L158 140 L114 218 L160 252 L198 214 C206 330 176 420 166 502 H434 C424 420 394 330 402 214 L440 252 L486 218 L442 140 L386 112 L300 196Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><path d="M214 112 L300 196 L386 112 C340 94 260 94 214 112Z" fill="${shade(c1, -.42)}"/>${ln(c2, 8, 'M214 112 L300 196 L386 112')}
        ${ln(c2, 10, 'M166 500 H434')}${ln(c2, 8, 'M120 224 L162 256')}${ln(c2, 8, 'M480 224 L438 256')}${ln(shade(c1, -.28), 3, 'M200 300 C260 318 340 318 400 300', 'stroke-dasharray="8 8"')}` };
    },
    kurta: (c1, c2, id, v) => {
      const body = 'M236 96 L172 128 L114 340 L160 356 L206 222 L198 534 H402 L394 222 L440 356 L486 340 L428 128 L364 96 C340 130 260 130 236 96Z';
      let e = ''; for (let i = 0; i < 4; i++) e += dot(300, 176 + i * 42, 5, shade(c2, .5));
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/>${ln(c2, 9, 'M236 96 C260 130 340 130 364 96')}<rect x="288" y="122" width="24" height="204" rx="8" fill="${c2}"/>${e}
        ${ln(c2, 14, 'M200 512 H400')}${dot(236, 512, 4, shade(c2, .5))}${dot(300, 512, 4, shade(c2, .5))}${dot(364, 512, 4, shade(c2, .5))}${ln(c2, 10, 'M116 340 L162 356')}${ln(c2, 10, 'M484 340 L438 356')}
        ${ln(shade(c1, -.32), 3, 'M205 440 V534')}${ln(shade(c1, -.32), 3, 'M395 440 V534')}` };
    },
    dress: (c1, c2, id) => {
      const body = 'M222 130 C246 196 354 196 378 130 L384 268 C440 340 470 440 486 520 C400 548 200 548 114 520 C130 440 160 340 216 268Z';
      return { body, defs: G(id, c1), g: `${ln(shade(c1, -.18), 16, 'M240 70 L230 150')}${ln(shade(c1, -.18), 16, 'M360 70 L370 150')}<path d="${body}" fill="url(#b${id})"/>${ln(c2, 7, 'M222 130 C246 196 354 196 378 130')}
        <path d="M216 262 C260 284 340 284 384 262 V288 C340 308 260 308 216 288Z" fill="${c2}"/>${ln(shade(c1, -.25), 3, 'M262 306 L216 528', 'opacity=".6"')}${ln(shade(c1, -.25), 3, 'M300 310 V536', 'opacity=".6"')}${ln(shade(c1, -.25), 3, 'M338 306 L384 528', 'opacity=".6"')}
        ${ln(c2, 7, 'M114 520 C200 548 400 548 486 520')}` };
    },
    hoodie: (c1, c2, id) => {
      const body = 'M214 130 L142 170 L96 392 L152 410 L186 290 V502 H414 V290 L448 410 L504 392 L458 170 L386 130 C372 176 228 176 214 130Z';
      return { body, defs: G(id, c1), g: `<path d="M214 130 C196 52 404 52 386 130 C372 184 228 184 214 130Z" fill="${shade(c1, -.14)}"/><path d="${body}" fill="url(#b${id})"/>
        <path d="M236 124 C240 80 360 80 364 124 C350 160 250 160 236 124Z" fill="${shade(c1, -.55)}"/>${ln(c2, 5, 'M276 166 L270 238')}${ln(c2, 5, 'M324 166 L330 238')}${dot(270, 242, 6, c2)}${dot(330, 242, 6, c2)}
        <path d="M232 392 H368 L390 474 H210Z" fill="${shade(c1, -.14)}" stroke="${shade(c1, -.32)}" stroke-width="3"/><rect x="186" y="484" width="228" height="18" rx="4" fill="${shade(c1, -.26)}"/>${ln(shade(c1, -.3), 12, 'M98 394 L150 411')}${ln(shade(c1, -.3), 12, 'M502 394 L450 411')}` };
    },
    jacket: (c1, c2, id) => {
      const body = 'M204 108 L140 148 L84 380 L136 396 L180 254 V502 H420 V254 L464 396 L516 380 L460 148 L396 108 L350 122 H250Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><path d="M204 108 L250 122 V172 L200 150Z" fill="${shade(c1, .18)}"/><path d="M396 108 L350 122 V172 L400 150Z" fill="${shade(c1, .18)}"/>
        ${ln(c2, 7, 'M300 122 V502')}${ln(shade(c2, .5), 3, 'M300 122 V502', 'stroke-dasharray="3 7"')}${ln(shade(c1, -.45), 4, 'M206 380 L232 444')}${ln(shade(c1, -.45), 4, 'M394 380 L368 444')}
        <rect x="180" y="486" width="240" height="16" rx="4" fill="${shade(c1, -.24)}"/>${ln(shade(c1, -.3), 12, 'M86 384 L138 399')}${ln(shade(c1, -.3), 12, 'M514 384 L462 399')}` };
    },
    jeans: (c1, c2, id) => {
      const body = 'M194 136 H406 L428 524 H316 L300 272 L284 524 H172Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="194" y="96" width="212" height="42" rx="6" fill="${shade(c1, -.14)}"/>
        ${[214, 262, 338, 386].map(x => `<rect x="${x}" y="90" width="10" height="26" rx="3" fill="${shade(c1, -.32)}"/>`).join('')}${dot(300, 118, 9, c2)}
        ${ln(c2, 4, 'M198 142 C204 212 250 228 290 162', 'stroke-dasharray="10 8"')}${ln(c2, 4, 'M402 142 C396 212 350 228 310 162', 'stroke-dasharray="10 8"')}${ln(shade(c1, -.45), 3, 'M300 138 V254')}${ln(c2, 4, 'M300 254 C268 254 264 196 270 140', 'stroke-dasharray="9 7"')}
        <path d="M214 300 C236 360 232 420 224 470 L252 470 C262 410 262 350 252 300Z" fill="#fff" opacity=".1"/><path d="M386 300 C364 360 368 420 376 470 L348 470 C338 410 338 350 348 300Z" fill="#fff" opacity=".1"/>${ln(c2, 3, 'M176 508 H312', 'stroke-dasharray="8 7"')}${ln(c2, 3, 'M288 508 H424', 'stroke-dasharray="8 7"')}` };
    },
    trousers: (c1, c2, id) => {
      const body = 'M200 132 H400 L406 524 H320 L300 246 L280 524 H194Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="200" y="96" width="200" height="38" rx="5" fill="${shade(c1, -.16)}"/>
        ${[218, 262, 338, 382].map(x => `<rect x="${x}" y="90" width="9" height="24" rx="3" fill="${shade(c1, -.34)}"/>`).join('')}${dot(300, 116, 8, c2)}
        ${ln(shade(c1, .25), 3, 'M240 156 L236 520', 'opacity=".7"')}${ln(shade(c1, .25), 3, 'M360 156 L364 520', 'opacity=".7"')}${ln(shade(c1, -.45), 4, 'M206 152 L236 220')}${ln(shade(c1, -.45), 4, 'M394 152 L364 220')}${ln(shade(c1, -.35), 3, 'M300 136 V246')}${ln(shade(c1, -.3), 3, 'M262 136 V186')}` };
    },
    pants: (c1, c2, id) => {
      const body = 'M198 132 H402 L414 524 H326 L300 262 L274 524 H186Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="198" y="96" width="204" height="38" rx="5" fill="${shade(c1, -.16)}"/>
        ${[216, 262, 338, 384].map(x => `<rect x="${x}" y="90" width="9" height="24" rx="3" fill="${shade(c1, -.34)}"/>`).join('')}${dot(300, 116, 8, c2)}
        <rect x="193" y="330" width="52" height="72" rx="8" fill="${shade(c1, -.13)}" stroke="${shade(c1, -.36)}" stroke-width="3"/>${ln(shade(c1, -.36), 3, 'M193 352 H245')}${dot(219, 358, 4, c2)}
        <rect x="355" y="330" width="52" height="72" rx="8" fill="${shade(c1, -.13)}" stroke="${shade(c1, -.36)}" stroke-width="3"/>${ln(shade(c1, -.36), 3, 'M355 352 H407')}${dot(381, 358, 4, c2)}${ln(shade(c1, -.35), 3, 'M300 136 V262')}` };
    },
    shorts: (c1, c2, id) => {
      const body = 'M196 148 H404 L426 340 H318 L300 250 L282 340 H174Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="196" y="108" width="208" height="42" rx="8" fill="${shade(c1, -.18)}"/>${ln(c2, 5, 'M282 150 C272 190 266 204 262 218')}${ln(c2, 5, 'M318 150 C328 190 334 204 338 218')}${dot(262, 222, 6, c2)}${dot(338, 222, 6, c2)}
        ${ln(shade(c1, -.4), 4, 'M206 168 L238 240')}${ln(shade(c1, -.4), 4, 'M394 168 L362 240')}${ln(c2, 4, 'M178 326 H314')}${ln(c2, 4, 'M286 326 H422')}` };
    },
    joggers: (c1, c2, id) => {
      const body = 'M200 152 H400 L388 484 H324 L300 296 L276 484 H212Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="200" y="100" width="200" height="54" rx="10" fill="${shade(c1, -.18)}"/>${ln(c2, 5, 'M300 126 C270 136 266 176 278 196')}${ln(c2, 5, 'M300 126 C330 136 334 176 322 196')}
        ${ln(c2, 7, 'M206 172 L218 470')}${ln(c2, 7, 'M394 172 L382 470')}<rect x="206" y="476" width="76" height="40" rx="14" fill="${shade(c1, -.24)}"/><rect x="318" y="476" width="76" height="40" rx="14" fill="${shade(c1, -.24)}"/>` };
    },
    leggings: (c1, c2, id) => {
      const body = 'M216 142 H384 L370 524 H318 L300 280 L282 524 H230Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="216" y="100" width="168" height="44" rx="10" fill="${c2}"/>${ln('#fff', 7, 'M250 170 L254 500', 'opacity=".16"')}${ln('#fff', 7, 'M350 170 L346 500', 'opacity=".16"')}${ln(c2, 5, 'M224 150 L236 512', 'opacity=".9"')}${ln(c2, 5, 'M376 150 L364 512', 'opacity=".9"')}` };
    },
    skirt: (c1, c2, id) => {
      const body = 'M222 144 H378 L486 512 C400 544 200 544 114 512Z';
      let p = ''; for (let i = 0; i < 7; i++) p += ln(shade(c1, -.26), 3, `M${236 + i * 21} 150 L${140 + i * 53} 524`, 'opacity=".5"');
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/>${p}<rect x="222" y="100" width="156" height="46" rx="8" fill="${c2}"/>${ln(c2, 6, 'M114 512 C200 544 400 544 486 512')}` };
    },
    bra: (c1, c2, id) => {
      const cup = 'M188 210 C240 178 284 214 298 268 C270 338 196 340 178 282 C170 252 174 224 188 210Z';
      return { body: null, defs: G(id, c1), g: `${ln(shade(c1, -.2), 12, 'M200 202 C196 150 206 112 220 84')}${ln(shade(c1, -.2), 12, 'M400 202 C404 150 394 112 380 84')}
        <path d="M180 292 C150 314 140 342 144 374 C220 396 380 396 456 374 C460 342 450 314 420 292 C400 330 340 346 300 316 C260 346 200 330 180 292Z" fill="url(#b${id})"/>
        <path d="${cup}" fill="url(#b${id})"/><path d="${cup}" fill="url(#b${id})" transform="translate(600 0) scale(-1 1)"/>${ln(c2, 6, 'M188 210 C240 178 284 214 298 268')}${ln(c2, 6, 'M412 210 C360 178 316 214 302 268', '')}${dot(300, 292, 7, c2)}${ln(c2, 5, 'M146 372 C220 394 380 394 454 372')}` };
    },
    briefs: (c1, c2, id) => {
      const body = 'M164 190 H436 L458 292 C420 356 360 392 300 400 C240 392 180 356 142 292Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="164" y="190" width="272" height="40" rx="8" fill="${c2}"/>${ln(c2, 6, 'M144 294 C182 356 240 390 300 398')}${ln(c2, 6, 'M456 294 C418 356 360 390 300 398')}` };
    },
    boxer: (c1, c2, id) => {
      const body = 'M166 150 H434 L446 350 H318 L300 262 L282 350 H154Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/><rect x="166" y="150" width="268" height="42" rx="8" fill="${c2}"/>${ln(c2, 5, 'M156 336 H312')}${ln(c2, 5, 'M288 336 H444')}${ln(shade(c1, -.3), 3, 'M300 196 V262')}` };
    },
    romper: (c1, c2, id) => {
      const body = 'M216 110 L160 138 L120 204 L166 236 L196 206 L202 332 C204 384 232 424 252 444 V478 H348 V444 C368 424 396 384 398 332 L404 206 L434 236 L480 204 L440 138 L384 110 C370 152 230 152 216 110Z';
      return { body, defs: G(id, c1), g: `<path d="${body}" fill="url(#b${id})"/>${ln(c2, 9, 'M216 110 C230 152 370 152 384 110')}${ln(c2, 8, 'M126 206 L170 238')}${ln(c2, 8, 'M474 206 L430 238')}${dot(270, 460, 6, c2)}${dot(300, 460, 6, c2)}${dot(330, 460, 6, c2)}` };
    }
  };
  const pattern = (id, c, v) => v === 'chk'
    ? `<pattern id="p${id}" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M0 0H38" stroke="${c}" stroke-width="9" opacity=".38"/><path d="M0 0V38" stroke="${c}" stroke-width="9" opacity=".38"/><path d="M19 0V38M0 19H38" stroke="${c}" stroke-width="3" opacity=".3"/></pattern>`
    : v === 'str' ? `<pattern id="p${id}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="11" height="30" fill="${c}" opacity=".42"/></pattern>`
    : `<pattern id="p${id}" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="4.5" fill="${c}" opacity=".6"/><circle cx="26" cy="25" r="3.5" fill="${c}" opacity=".5"/></pattern>`;
  const variant = (base, v) => (c1, c2, id) => {
    const s = BASES[base](c1, c2, id, v);
    if (!v || v === 'print' || !s.body) return s;
    return { defs: s.defs + pattern(id, c2, v) + `<clipPath id="k${id}"><path d="${s.body}"/></clipPath>`, g: s.g + `<g clip-path="url(#k${id})"><rect x="60" y="60" width="480" height="500" fill="url(#p${id})"/></g>` };
  };
  const VARS = { tee: ['str', 'print'], shirt: ['chk', 'str'], polo: ['str'], top: ['dot', 'str'], kurta: ['dot'], dress: ['dot', 'str'], skirt: ['dot', 'str'] };
  Object.keys(BASES).forEach(b => {
    SH['c_' + b] = variant(b, '');
    (VARS[b] || []).forEach(v => { SH['c_' + b + '_' + v] = variant(b, v); });
  });
  SH.c_pyjama = (c1, c2, id) => {
    const a = BASES.tee(c1, c2, id + 'a', ''), b = BASES.joggers(shade(c1, -.06), c2, id + 'b');
    return { defs: a.defs + b.defs, g: `<g transform="translate(6 34) scale(.62)">${a.g}</g><g transform="translate(246 226) scale(.55)">${b.g}</g>` };
  };

  /* ---------- 2. colours, brands, products ---------- */
  const C = { bk: ['Black', '#262932'], wh: ['White', '#f2f2ee'], nv: ['Navy blue', '#1f3a6e'], bl: ['Blue', '#2f6fd0'], sk: ['Sky blue', '#8fc5ea'], rd: ['Red', '#cf3a36'], mr: ['Maroon', '#7a2234'], pk: ['Pink', '#ef8fb2'], rs: ['Rose', '#d96a8a'], or: ['Orange', '#f0802c'], yl: ['Yellow', '#f1c232'], mt: ['Mustard', '#d6a021'], gn: ['Green', '#2e8b57'], ol: ['Olive', '#6b7a3a'], tl: ['Teal', '#1f8a8a'], mn: ['Mint', '#a8dcc5'], pu: ['Purple', '#6d4ab0'], lv: ['Lavender', '#b7a6e2'], gr: ['Grey', '#8c9099'], cc: ['Charcoal', '#4a4f58'], br: ['Brown', '#7a5538'], tn: ['Tan', '#c49a6c'], bg: ['Beige', '#d8c4a3'], cr: ['Cream', '#efe6d2'], kh: ['Khaki', '#b8a77a'], pc: ['Peach', '#f4b79a'], dn: ['Mid blue', '#3b5b8c'], dl: ['Light blue', '#7fa0c9'], db: ['Dark blue', '#243553'] };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (seed, n) => { let t = (hash(seed) + n * 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a, seed, n) => a[Math.floor(rnd(seed, n) * a.length)];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // type: label, pill, singular, short tag, fabrics, fits, 4 highlights, 2 description lines, care, tips
  const T = {
    tshirt: { label: 'T-shirts', pill: 'T-shirts', one: 'T-shirt', tag: 'Soft, easy everyday tops', fabrics: ['100% cotton', 'Cotton jersey', 'Cotton blend'], fits: ['Regular fit', 'Slim fit', 'Relaxed fit'], hi: ['Soft, breathable fabric for all-day comfort', 'Ribbed crew neck that keeps its shape', 'Holds colour and shape through repeated washes', 'Easy to layer or wear on its own'], desc: ['The {n} is an easy everyday tee in soft, breathable fabric.', 'A ribbed neck keeps its shape wash after wash, and the clean cut works with jeans, shorts and joggers.'], care: 'Machine wash cold with similar colours. Do not bleach. Tumble dry low.', tips: ['Crew-neck tees in cotton, blends and sports fabrics', ['Cotton breathes best in Indian summers; blends resist creasing', 'Slim fit sits close, regular fit is easier, oversized is deliberately loose', 'Between two sizes? Go up one for a relaxed tee, stay put for a close one']] },
    shirt: { label: 'Shirts', pill: 'Shirts', one: 'Shirt', tag: 'Formal and casual shirts', fabrics: ['100% cotton', 'Cotton blend', 'Poplin cotton'], fits: ['Regular fit', 'Slim fit', 'Relaxed fit'], hi: ['Crisp collar and full button front', 'Breathable cotton-rich fabric', 'Works tucked in for work or untucked for weekends', 'Curved hem sits neatly either way'], desc: ['The {n} is a well-cut shirt that moves easily from the office to the weekend.', 'The collar holds its shape, and the breathable fabric stays comfortable through a long day.'], care: 'Machine wash cold. Iron on medium heat. Do not bleach.', tips: ['Formal, check and casual shirts', ['Check the collar size and sleeve length as well as the chest size', 'Slim fit suits a lean build; choose regular fit for comfort at the waist', 'Linen blends are the coolest choice for hot weather']] },
    polo: { label: 'Polo T-shirts', pill: 'Polos', one: 'Polo T-shirt', tag: 'Smart-casual polos', fabrics: ['Cotton pique', 'Stretch cotton', 'Cotton blend'], fits: ['Regular fit', 'Slim fit'], hi: ['Pique knit that breathes and holds its shape', 'Two-button placket and a proper collar', 'Ribbed sleeve cuffs', 'Smart enough for casual Fridays'], desc: ['The {n} is a polo that looks tidy without trying too hard.', 'The pique fabric breathes well, and the ribbed collar and cuffs stay crisp.'], care: 'Machine wash cold, inside out. Do not bleach. Dry in shade.', tips: ['Collared tees for smart-casual days', ['Pique cotton is the classic; stretch cotton moves more', 'Collar should lie flat — a slim fit looks sharpest tucked into chinos', 'Choose a darker shade for office, bright for weekends']] },
    top: { label: 'Tops & tunics', pill: 'Tops & tunics', one: 'Top', tag: 'Tops, blouses and tunics', fabrics: ['Viscose rayon', 'Cotton', 'Georgette', 'Crepe'], fits: ['Regular fit', 'Relaxed fit', 'A-line'], hi: ['Light fabric that drapes well', 'Flattering V-neck and easy cut', 'Pairs with jeans, trousers and skirts', 'Comfortable for long days'], desc: ['The {n} is a light, easy top that goes with almost everything in the wardrobe.', 'The soft drape and simple neckline work for office days and weekend plans alike.'], care: 'Hand wash or gentle machine wash cold. Do not bleach. Iron on low.', tips: ['Tops, blouses and tunics for work and weekends', ['Look at the length: tunics go past the hip, tops end at it', 'Viscose and georgette drape; cotton is cooler in summer', 'An A-line cut gives room around the hips']] },
    kurta: { label: 'Kurtas, kurtis & ethnic sets', pill: 'Kurtas & kurtis', one: 'Kurta', tag: 'Everyday and festive ethnic wear', fabrics: ['Pure cotton', 'Cotton silk', 'Rayon', 'Cotton blend'], fits: ['Straight fit', 'A-line', 'Regular fit'], hi: ['Comfortable, breathable fabric for all-day wear', 'Embroidered or printed detail at the neck and hem', 'Side slits for easy movement', 'Wear with churidar, palazzo, leggings or jeans'], desc: ['The {n} is a comfortable kurta for everyday wear and festive days.', 'The side slits make it easy to move, and the neckline and hem detail add a little occasion.'], care: 'Hand wash separately in cold water for the first wash. Do not bleach. Iron on medium.', tips: ['Cotton kurtas for daily wear; silk blends and embroidery for festivals', ['Check the length: knee-length goes with jeans, longer with palazzos', 'Cotton is best for hot days; rayon drapes lightly', 'Wash the first time separately — new colours can bleed']] },
    dress: { label: 'Dresses', pill: 'Dresses', one: 'Dress', tag: 'Dresses for every day and every occasion', fabrics: ['Viscose rayon', 'Cotton blend', 'Polyester crepe', 'Jersey'], fits: ['Fit & flare', 'A-line', 'Regular fit'], hi: ['A flattering shape that moves with you', 'Light, breathable fabric', 'Easy to dress up with heels or down with sneakers', 'Soft lining where it matters'], desc: ['The {n} is a dress you can put on and go.', 'The easy shape flatters, the fabric stays light, and it works from daytime plans to dinner.'], care: 'Machine wash cold on a gentle cycle. Do not bleach. Dry in shade.', tips: ['Casual, party and ethnic dresses and frocks', ['Check length against your height — midi falls below the knee, maxi to the ankle', 'Fit-and-flare suits most shapes; wrap styles adjust at the waist', 'Choose by occasion: jersey for travel, crepe for work, viscose for summer']] },
    hoodie: { label: 'Hoodies & sweatshirts', pill: 'Hoodies', one: 'Hoodie', tag: 'Cosy layers', fabrics: ['Cotton fleece', 'Cotton-polyester blend', 'Brushed fleece'], fits: ['Regular fit', 'Relaxed fit', 'Oversized'], hi: ['Soft fleece inside for warmth', 'Ribbed cuffs and hem that stay put', 'Roomy pocket for hands and phone', 'Easy layer over a tee'], desc: ['The {n} is a soft, cosy layer for cool evenings and lazy weekends.', 'Brushed fleece inside keeps the warmth in, and the ribbed cuffs and hem hold their shape.'], care: 'Machine wash cold, inside out. Do not bleach. Tumble dry low.', tips: ['Hoodies, sweatshirts and fleece layers', ['Fleece-lined is warmest; French terry is lighter for Indian winters', 'Oversized looks relaxed; regular is the safest fit', 'Wash inside out to protect prints and keep the fleece soft']] },
    jacket: { label: 'Jackets', pill: 'Jackets', one: 'Jacket', tag: 'Jackets for travel, rain and winter', fabrics: ['Nylon shell', 'Polyester', 'Denim cotton', 'Cotton twill'], fits: ['Regular fit', 'Relaxed fit', 'Slim fit'], hi: ['Zip front with a comfortable collar', 'Two zipped pockets', 'Lined for light warmth', 'Layers neatly over a tee or hoodie'], desc: ['The {n} is a jacket for cool mornings, travel and the odd shower.', 'Zipped pockets keep the essentials safe, and the cut layers easily over a tee or hoodie.'], care: 'Machine wash cold on a gentle cycle, or spot clean. Do not bleach. Do not tumble dry.', tips: ['Denim, bomber, puffer and windcheater jackets', ['Check you can fit a hoodie under it if you plan to layer', 'Puffers are warmest; windbreakers pack small for travel', 'Sleeve should end at the wrist bone']] },
    jeans: { label: 'Jeans', pill: 'Jeans', one: 'Jeans', tag: 'Jeans in every fit', fabrics: ['Stretch denim', 'Cotton denim', 'Cotton-elastane denim'], fits: ['Slim fit', 'Regular fit', 'Straight fit', 'Skinny fit'], hi: ['Mid-weight denim that softens with wear', 'Five-pocket styling', 'A little stretch for comfort', 'Zip fly with a sturdy button'], desc: ['The {n} are jeans that fit well and wear in nicely.', 'The denim has just enough stretch to stay comfortable from morning to night, and the classic five-pocket cut goes with everything.'], care: 'Wash inside out in cold water. Do not bleach. Dry in shade to keep the colour.', tips: ['Jeans by fit — slim, straight, skinny, wide and bootcut', ['Waist size is in inches: measure at the narrowest part of your waist and add 1–2 in for comfort', 'Slim and skinny need a little stretch; straight and regular are roomier', 'Wash inside out and not too often to keep the colour']] },
    trousers: { label: 'Trousers', pill: 'Trousers', one: 'Trousers', tag: 'Formal and smart trousers', fabrics: ['Poly-viscose blend', 'Cotton blend', 'Stretch polyester blend'], fits: ['Slim fit', 'Regular fit', 'Tapered fit'], hi: ['Sharp crease that stays pressed', 'Wrinkle-resistant fabric for long days', 'Comfortable mid-rise waistband', 'Side and back pockets'], desc: ['The {n} are smart trousers that keep their crease from the first meeting to the last.', 'The fabric resists wrinkles, and the mid-rise waistband sits comfortably through a long day.'], care: 'Machine wash cold. Iron on medium heat. Do not bleach.', tips: ['Formal and smart trousers for work', ['Choose the waist first, then check the length — most are about 81 cm', 'Slim fit is trim through the leg; regular fit is easier through the thigh', 'Poly-viscose blends crease the least']] },
    pants: { label: 'Pants, chinos & cargos', pill: 'Pants', one: 'Pants', tag: 'Chinos, cargos and casual pants', fabrics: ['Cotton twill', 'Stretch cotton', 'Cotton blend'], fits: ['Slim fit', 'Regular fit', 'Tapered fit', 'Relaxed fit'], hi: ['Soft cotton twill with a little stretch', 'Easy to dress up or down', 'Deep pockets', 'Holds its shape through the day'], desc: ['The {n} are everyday pants that sit between jeans and formal trousers.', 'A touch of stretch keeps them comfortable, and the clean cut works with a shirt, tee or polo.'], care: 'Machine wash cold. Do not bleach. Iron on medium heat.', tips: ['Chinos, cargos and everyday casual pants', ['Chinos are the smartest; cargos are the most practical', 'Tapered fits narrow towards the ankle — good with sneakers', 'Stretch cotton is more comfortable for long travel days']] },
    shorts: { label: 'Shorts', pill: 'Shorts', one: 'Shorts', tag: 'Shorts for sport and summer', fabrics: ['Cotton', 'Polyester', 'Cotton blend'], fits: ['Regular fit', 'Relaxed fit'], hi: ['Light, easy fabric for hot days', 'Elastic waist with drawcord', 'Side pockets', 'Knee-length or just above'], desc: ['The {n} are easy shorts for the gym, the beach and lazy weekends.', 'The drawcord waist adjusts for comfort, and the side pockets are deep enough for a phone.'], care: 'Machine wash cold. Do not bleach. Tumble dry low.', tips: ['Sports, casual and cargo shorts', ['Quick-dry polyester for the gym; cotton for everyday', 'Check the inseam: 7 in is mid-thigh, 9–10 in reaches the knee', 'A drawcord lets you fine-tune the waist']] },
    joggers: { label: 'Joggers & track pants', pill: 'Joggers', one: 'Joggers', tag: 'Track pants and joggers', fabrics: ['Cotton fleece', 'Cotton-polyester blend', 'French terry'], fits: ['Regular fit', 'Tapered fit', 'Slim fit'], hi: ['Soft elastic waist with a drawcord', 'Tapered leg with cuffed ankles', 'Zipped or open side pockets', 'Easy for the gym, travel and lounging'], desc: ['The {n} are joggers that work as hard as you do.', 'A soft elastic waist and cuffed ankles keep them comfortable, and they look tidy enough to wear out.'], care: 'Machine wash cold. Do not bleach. Tumble dry low.', tips: ['Track pants and joggers for training and travel', ['Cuffed ankles look sportier; straight hems are easier over shoes', 'Fleece is warm for winters; French terry is lighter', 'Pick your usual size — the elastic waist forgives a little']] },
    leggings: { label: 'Leggings, tights & palazzos', pill: 'Leggings', one: 'Leggings', tag: 'Leggings, tights and palazzos', fabrics: ['Cotton-lycra blend', 'Nylon-spandex', 'Stretch cotton'], fits: ['Slim fit', 'Regular fit', 'Relaxed fit'], hi: ['Four-way stretch for easy movement', 'Soft, opaque fabric', 'Wide waistband that stays put', 'Pairs with kurtas, tunics and tees'], desc: ['The {n} stretch with you and stay put through the day.', 'The soft, opaque fabric works under a kurta or tunic, and the wide waistband stays comfortable.'], care: 'Machine wash cold, inside out. Do not bleach. Dry in shade.', tips: ['Leggings, training tights and palazzos', ['Ankle-length suits kurtis; full-length suits tall wearers', 'Training tights should be squat-proof and snug', 'Palazzos are loose — pick your usual size and check the length']] },
    skirt: { label: 'Skirts', pill: 'Skirts', one: 'Skirt', tag: 'Skirts from mini to maxi', fabrics: ['Viscose', 'Denim', 'Polyester crepe', 'Cotton'], fits: ['A-line', 'Regular fit', 'Fit & flare'], hi: ['Flattering A-line shape', 'Comfortable elastic or zip waist', 'Light, easy-moving fabric', 'Pairs with a tee, top or shirt'], desc: ['The {n} is an easy skirt that moves nicely and goes with a lot.', 'The waistband sits comfortably, and the shape flatters without being fussy.'], care: 'Machine wash cold on a gentle cycle. Do not bleach. Dry in shade.', tips: ['Mini, midi and maxi skirts', ['Pleated and A-line shapes suit most builds', 'Midi skirts go well with sneakers and with heels', 'Measure your waist and check the length against your height']] },
    innerwear: { label: 'Innerwear', pill: 'Innerwear', one: 'Innerwear', tag: 'Everyday comfort basics', fabrics: ['Combed cotton', 'Cotton-elastane', 'Modal blend'], fits: ['Regular fit', 'Snug fit'], hi: ['Soft, skin-friendly fabric', 'Stays comfortable all day', 'Smooth seams that do not itch', 'Keeps its shape through repeated washes'], desc: ['The {n} is made for all-day comfort.', 'Soft, skin-friendly fabric and smooth seams keep it comfortable, and it holds its shape through repeated washes.'], care: 'Machine wash cold, inside out. Do not bleach. Dry in shade.', tips: ['Vests, briefs, boxers, bras and sports bras', ['Pick cotton for everyday and hot weather', 'For bras: measure under the bust for the band and round the fullest part for the cup', 'Replace bras about every 6–12 months as the elastic relaxes']] },
    nightwear: { label: 'Nightwear', pill: 'Nightwear', one: 'Night suit', tag: 'Pyjama sets and nightwear', fabrics: ['Cotton jersey', 'Soft cotton', 'Satin', 'Modal blend'], fits: ['Regular fit', 'Relaxed fit'], hi: ['Soft fabric that is gentle on the skin', 'Elastic waist with drawcord', 'Easy-fit shirt or tee top', 'Roomy enough to sleep in comfortably'], desc: ['The {n} is a soft set for a good night’s sleep.', 'Gentle fabric and a relaxed cut make it comfortable to sleep, lounge or travel in.'], care: 'Machine wash cold. Do not bleach. Tumble dry low.', tips: ['Pyjama sets, night suits and nightdresses', ['Cotton breathes best for Indian summers; satin feels cooler to the touch', 'Choose a relaxed fit — you will move around in your sleep', 'Sets are easiest: top and bottom match every time']] },
    romper: { label: 'Baby rompers & bodysuits', pill: 'Baby rompers', one: 'Romper', tag: 'Soft basics for babies', fabrics: ['Soft cotton', 'Organic cotton blend', 'Cotton interlock'], fits: ['Regular fit'], hi: ['Very soft, baby-safe cotton', 'Snap closures at the bottom for quick changes', 'Flat seams that are gentle on skin', 'Stretch neckline that slips over the head'], desc: ['The {n} is a soft, easy-care basic for the early months.', 'Snap closures at the bottom make nappy changes quick, and flat seams keep it gentle on baby’s skin.'], care: 'Machine wash warm with mild detergent. Do not bleach. Tumble dry low.', tips: ['Rompers and bodysuits for 0–24 months', ['Babies grow fast — buy one size up if between sizes', 'Snap crotches make changes much quicker', 'Wash new clothes before first wear']] }
  };
  const SHORT = { tshirt: 'T-shirt', shirt: 'Shirt', polo: 'Polo', top: 'Top', kurta: 'Kurta', dress: 'Dress', hoodie: 'Hoodie', jacket: 'Jacket', jeans: 'Jeans', trousers: 'Trousers', pants: 'Pants', shorts: 'Shorts', joggers: 'Joggers', leggings: 'Leggings', skirt: 'Skirt', innerwear: 'Innerwear', nightwear: 'Nightwear', romper: 'Romper' };
  const TYPE_ORDER = ['tshirt', 'shirt', 'polo', 'top', 'kurta', 'dress', 'jeans', 'trousers', 'pants', 'shorts', 'joggers', 'leggings', 'skirt', 'hoodie', 'jacket', 'innerwear', 'nightwear', 'romper'];

  // [brand, model, price, % off, 'main/accent', flags]   flags: p = sizes extend to plus, P = plus-size line, b/g = boys/girls
  const D = {
    'tshirt:m': [['Puma', 'Essentials Logo Tee', 899, 40, 'bk/rd', 'p'], ['Adidas', 'Badge of Sport Tee', 1199, 35, 'wh/nv', 'p'], ['Nike', 'Sportswear Club Tee', 1795, 15, 'gr/bk'], ['U.S. Polo Assn.', 'Graphic Crew Neck Tee', 799, 45, 'nv/rd', 'p'], ['Jack & Jones', 'Printed Crew Neck T-shirt', 999, 50, 'bk/wh'], ['Bewakoof', 'Oversized Graphic T-shirt', 599, 45, 'bg/br', 'p'], ['Levi’s', 'Batwing Logo Tee', 1299, 30, 'wh/rd', 'p'], ['Symbol', 'Plus Size Crew Neck Tee', 399, 50, 'nv/wh', 'P']],
    'shirt:m': [['Van Heusen', 'Slim Fit Formal Shirt', 1299, 50, 'wh/nv', 'p'], ['Peter England', 'Regular Fit Checked Shirt', 999, 55, 'sk/nv', 'p'], ['Allen Solly', 'Striped Casual Shirt', 1399, 45, 'bl/wh'], ['Louis Philippe', 'Pure Cotton Formal Shirt', 1799, 40, 'sk/nv'], ['Raymond', 'Contemporary Fit Shirt', 1599, 40, 'cr/br'], ['U.S. Polo Assn.', 'Casual Checked Shirt', 1499, 45, 'nv/rd', 'p'], ['Levi’s', 'Classic Western Shirt', 2499, 30, 'dn/wh'], ['Roadster', 'Linen Blend Casual Shirt', 899, 55, 'ol/cr'], ['Symbol', 'Plus Size Formal Shirt', 799, 50, 'wh/sk', 'P']],
    'polo:m': [['Puma', 'Essentials Pique Polo', 1299, 40, 'nv/wh', 'p'], ['U.S. Polo Assn.', 'Striped Polo T-shirt', 1199, 45, 'rd/wh', 'p'], ['Lacoste', 'Classic Fit Polo', 6495, 10, 'gn/wh'], ['Allen Solly', 'Solid Slim Polo', 999, 50, 'wh/nv'], ['Adidas', 'Golf Performance Polo', 2299, 30, 'bk/yl'], ['Symbol', 'Plus Size Pique Polo', 699, 50, 'nv/gr', 'P']],
    'kurta:m': [['Manyavar', 'Cotton Silk Kurta Pyjama Set', 3499, 30, 'cr/mt', 'p'], ['Fabindia', 'Handloom Cotton Kurta', 1990, 15, 'wh/bl'], ['Peter England', 'Straight Cotton Kurta', 1299, 50, 'bl/wh'], ['Jompers', 'Embroidered Festive Kurta', 1799, 50, 'mr/mt'], ['Symbol', 'Plus Size Cotton Kurta', 899, 50, 'sk/wh', 'P']],
    'hoodie:m': [['Puma', 'Essentials Hoodie', 2499, 40, 'gr/bk', 'p'], ['Adidas', 'Trefoil Hoodie', 4599, 20, 'bk/wh', 'p'], ['Nike', 'Club Fleece Hoodie', 3695, 15, 'nv/wh'], ['H&M', 'Regular Fit Hoodie', 1299, 25, 'gr/rd'], ['Jack & Jones', 'Zip-through Sweatshirt', 1799, 50, 'cc/bk'], ['Wrangler', 'Crew Neck Sweatshirt', 1999, 45, 'nv/or', 'p']],
    'jacket:m': [['Levi’s', 'Trucker Denim Jacket', 4299, 35, 'db/dl'], ['Puma', 'Windbreaker Jacket', 2799, 40, 'bk/rd'], ['Allen Solly', 'Bomber Jacket', 3499, 45, 'ol/bk'], ['Nike', 'Windrunner Jacket', 5995, 15, 'bk/wh'], ['Roadster', 'Puffer Jacket', 2499, 55, 'nv/or', 'p'], ['Wildcraft', 'Fleece Jacket', 2299, 40, 'gn/bk']],
    'jeans:m': [['Levi’s', '511 Slim Fit Jeans', 3299, 35, 'dn/db', 'p'], ['Levi’s', '501 Original Fit Jeans', 4499, 20, 'dn/dl'], ['Wrangler', 'Regular Fit Jeans', 2299, 40, 'db/dl', 'p'], ['Lee', 'Rodeo Slim Jeans', 2799, 35, 'dn/bk'], ['Pepe Jeans', 'Slim Fit Stretch Jeans', 2999, 45, 'db/dl'], ['Flying Machine', 'Slim Tapered Jeans', 2199, 50, 'dn/wh'], ['Jack & Jones', 'Glenn Slim Fit Jeans', 2499, 50, 'bk/gr'], ['Roadster', 'Straight Fit Jeans', 1199, 55, 'dl/dn', 'p'], ['Symbol', 'Plus Size Stretch Jeans', 999, 50, 'dn/db', 'P']],
    'trousers:m': [['Van Heusen', 'Slim Fit Formal Trousers', 1799, 45, 'cc/bk', 'p'], ['Peter England', 'Regular Fit Trousers', 1299, 50, 'nv/gr', 'p'], ['Raymond', 'Pleated Formal Trousers', 2499, 35, 'gr/bk'], ['Louis Philippe', 'Slim Fit Trousers', 2299, 40, 'cc/nv'], ['Allen Solly', 'Tapered Formal Trousers', 1699, 45, 'bk/gr'], ['Arrow', 'Mid-rise Formal Trousers', 2199, 40, 'nv/bk'], ['Symbol', 'Plus Size Formal Trousers', 899, 50, 'bk/gr', 'P']],
    'pants:m': [['Levi’s', 'XX Chino Tapered Pants', 2999, 35, 'kh/bk'], ['U.S. Polo Assn.', 'Cotton Chino Pants', 1999, 45, 'bg/nv', 'p'], ['H&M', 'Slim Fit Cotton Chinos', 2299, 30, 'ol/bk'], ['Roadster', 'Cargo Pants', 1299, 55, 'ol/kh', 'p'], ['Wildcraft', 'Quick-dry Hiking Pants', 1799, 40, 'gr/or'], ['Allen Solly', 'Smart Casual Pants', 1599, 50, 'nv/bg'], ['Symbol', 'Plus Size Cotton Pants', 799, 50, 'kh/bk', 'P']],
    'shorts:m': [['Puma', 'Essentials Shorts', 1299, 40, 'bk/rd', 'p'], ['Nike', 'Dri-FIT Training Shorts', 1995, 20, 'bk/wh'], ['Adidas', 'Aeroready Shorts', 1799, 30, 'nv/wh', 'p'], ['H&M', 'Cotton Chino Shorts', 1199, 30, 'bg/nv'], ['U.S. Polo Assn.', 'Cargo Shorts', 1299, 45, 'ol/bk']],
    'joggers:m': [['Puma', 'Essentials Track Pants', 1999, 40, 'bk/wh', 'p'], ['Adidas', 'Tiro Track Pants', 3299, 25, 'nv/wh', 'p'], ['Nike', 'Club Fleece Joggers', 3495, 15, 'gr/bk'], ['HRX', 'Lifestyle Joggers', 999, 50, 'cc/or'], ['Jack & Jones', 'Slim Fit Joggers', 1799, 50, 'bk/gr'], ['Symbol', 'Plus Size Cotton Joggers', 699, 50, 'gr/bk', 'P']],
    'innerwear:m': [['Jockey', 'Cotton Vest (Pack of 2)', 499, 15, 'wh/gr', 'p'], ['Jockey', 'Cotton Brief (Pack of 3)', 799, 15, 'bk/gr', 'p'], ['Van Heusen', 'Boxer Briefs (Pack of 2)', 699, 35, 'nv/bk'], ['Puma', 'Stretch Boxer Briefs (Pack of 2)', 899, 35, 'bk/rd'], ['Lux Cozi', 'Round Neck Vest (Pack of 3)', 399, 30, 'wh/gr', 'p'], ['Calvin Klein', 'Cotton Trunks (Pack of 2)', 1299, 25, 'bk/wh']],
    'nightwear:m': [['Jockey', 'Pyjama Set', 1799, 15, 'nv/gr', 'p'], ['Van Heusen', 'Printed Night Suit', 1299, 40, 'bl/wh'], ['H&M', 'Cotton Pyjama Set', 1499, 25, 'gr/nv'], ['Symbol', 'Plus Size Night Suit', 799, 50, 'cc/bl', 'P']],
    'top:w': [['Vero Moda', 'Relaxed Fit Top', 1299, 45, 'wh/pk'], ['Only', 'Ruffle Sleeve Top', 1499, 50, 'pk/wh'], ['H&M', 'V-neck Blouse', 1299, 30, 'cr/br'], ['Max', 'Printed A-line Top', 799, 40, 'bl/cr', 'p'], ['W', 'Cotton Printed Tunic', 1299, 40, 'mt/mr'], ['Marks & Spencer', 'Jersey Top', 1990, 20, 'bk/wh', 'p'], ['Symbol', 'Plus Size Cotton Tunic', 699, 50, 'tl/wh', 'P']],
    'tshirt:w': [['Puma', 'Essentials Slim Tee', 999, 40, 'pk/wh', 'p'], ['Adidas', 'Trefoil Tee', 1999, 30, 'wh/gn'], ['Nike', 'Sportswear Essential Tee', 1795, 15, 'bk/wh'], ['H&M', 'Cotton Crop T-shirt', 699, 30, 'cr/bk'], ['Bewakoof', 'Oversized Graphic Tee', 599, 45, 'lv/pu', 'p'], ['Symbol', 'Plus Size Crew Neck Tee', 399, 50, 'rs/wh', 'P']],
    'shirt:w': [['Van Heusen Woman', 'Formal Shirt', 1299, 45, 'wh/sk', 'p'], ['Allen Solly Woman', 'Striped Shirt', 1399, 45, 'sk/wh'], ['Max', 'Linen Blend Shirt', 999, 40, 'cr/ol'], ['Vero Moda', 'Oversized Shirt', 1599, 45, 'bl/wh']],
    'kurta:w': [['Biba', 'Straight Cotton Kurta', 1599, 45, 'mr/mt', 'p'], ['W', 'Printed Anarkali Kurta', 2199, 45, 'tl/mt'], ['Libas', 'Embroidered Kurta Set', 2499, 50, 'pk/mt', 'p'], ['Aurelia', 'Floral Print Kurta', 1499, 50, 'bl/cr'], ['Global Desi', 'Printed A-line Kurta', 1899, 45, 'mn/gn'], ['Janasya', 'Cotton Kurti', 899, 55, 'yl/mr', 'p'], ['Rangmanch', 'Cotton Kurta with Palazzo', 1999, 50, 'pu/cr', 'p'], ['Fabindia', 'Handblock Printed Kurta', 2490, 15, 'cr/bl'], ['Anouk', 'Ethnic Motif Kurta', 1799, 50, 'rd/mt'], ['Symbol', 'Plus Size Printed Kurti', 799, 50, 'bl/wh', 'P'], ['Janasya', 'Curve Straight Kurta', 1199, 50, 'mr/cr', 'P']],
    'dress:w': [['Vero Moda', 'Floral Midi Dress', 2299, 45, 'pk/gn'], ['Only', 'Skater Dress', 1999, 50, 'nv/pk'], ['H&M', 'Wrap Dress', 2499, 30, 'rd/wh'], ['Marks & Spencer', 'Jersey Midi Dress', 3500, 20, 'bk/wh', 'p'], ['Max', 'Printed Fit & Flare Dress', 1299, 40, 'bl/cr', 'p'], ['Biba', 'Casual Maxi Dress', 1999, 50, 'mt/br'], ['W', 'Printed Shirt Dress', 2499, 45, 'sk/nv'], ['Libas', 'Ethnic Maxi Dress', 2299, 50, 'mr/mt'], ['Symbol', 'Plus Size A-line Dress', 999, 50, 'pu/lv', 'P'], ['Jam & Honey', 'Printed Dress', 899, 50, 'pc/rs']],
    'hoodie:w': [['Puma', 'Essentials Hoodie', 2299, 40, 'pk/bk', 'p'], ['H&M', 'Oversized Hoodie', 1799, 25, 'lv/gr'], ['Nike', 'Sportswear Club Hoodie', 3695, 15, 'gr/bk'], ['Only', 'Cropped Sweatshirt', 1499, 50, 'cr/br']],
    'jacket:w': [['Levi’s', 'Denim Trucker Jacket', 4299, 35, 'dl/dn'], ['Vero Moda', 'Bomber Jacket', 2999, 50, 'ol/bk'], ['H&M', 'Quilted Jacket', 2999, 30, 'bk/gr', 'p'], ['Puma', 'Windbreaker', 2799, 40, 'pk/wh']],
    'jeans:w': [['Levi’s', '721 High-rise Skinny Jeans', 3499, 35, 'dn/db', 'p'], ['Pepe Jeans', 'Mom Fit High-rise Jeans', 2999, 45, 'dl/dn'], ['Vero Moda', 'Wide Leg Jeans', 2599, 45, 'dn/db'], ['Only', 'Skinny Jeans', 2199, 50, 'bk/gr', 'p'], ['H&M', 'Straight High Jeans', 2299, 30, 'dl/dn'], ['Lee', 'Straight Fit Jeans', 2599, 40, 'db/dl', 'p'], ['Roadster', 'Bootcut Jeans', 1399, 55, 'dn/dl', 'p'], ['Symbol', 'Plus Size Stretch Jeans', 999, 50, 'dn/db', 'P']],
    'trousers:w': [['Van Heusen Woman', 'Formal Trousers', 1799, 45, 'bk/gr', 'p'], ['Allen Solly Woman', 'Slim Fit Trousers', 1699, 45, 'nv/gr'], ['Max', 'Straight Formal Trousers', 999, 40, 'cc/bk', 'p'], ['W', 'Tapered Trousers', 1799, 45, 'bg/br'], ['Symbol', 'Plus Size Formal Trousers', 899, 50, 'bk/gr', 'P']],
    'pants:w': [['Vero Moda', 'Wide Leg Palazzo Pants', 1499, 50, 'bg/br'], ['H&M', 'Paperbag Pants', 1999, 30, 'ol/bk'], ['Max', 'Casual Cargo Pants', 1199, 45, 'kh/ol', 'p'], ['Fabindia', 'Cotton Flax Pants', 1790, 15, 'cr/gn']],
    'shorts:w': [['Puma', 'Training Shorts', 1299, 40, 'bk/pk'], ['H&M', 'Denim Shorts', 1499, 30, 'dl/dn'], ['Max', 'Cotton Shorts', 599, 40, 'cr/bl', 'p']],
    'leggings:w': [['Biba', 'Churidar Leggings', 599, 40, 'mr/mt', 'p'], ['Go Colors', 'Ankle Length Leggings', 499, 35, 'bk/gr', 'p'], ['W', 'Cotton Stretch Leggings', 699, 45, 'nv/gr'], ['Puma', 'High-waist Training Tights', 2299, 40, 'bk/pk', 'p'], ['Nike', 'One Tights', 2995, 15, 'bk/wh'], ['Adidas', 'Techfit Tights', 2799, 35, 'gr/bk', 'p'], ['Max', 'Palazzo Pants', 699, 40, 'pu/lv', 'p'], ['Symbol', 'Plus Size Cotton Leggings', 499, 50, 'bk/gr', 'P']],
    'skirt:w': [['Vero Moda', 'Pleated Midi Skirt', 1799, 45, 'bg/br'], ['Only', 'Denim Mini Skirt', 1499, 50, 'dl/dn'], ['H&M', 'A-line Skirt', 1299, 30, 'bk/wh'], ['Max', 'Floral Maxi Skirt', 999, 40, 'bl/cr', 'p'], ['W', 'Printed Flared Skirt', 1499, 45, 'mt/mr']],
    'joggers:w': [['Puma', 'Essentials Joggers', 1999, 40, 'gr/pk', 'p'], ['Adidas', 'Tiro Track Pants', 3299, 25, 'bk/wh'], ['H&M', 'Cotton Joggers', 1599, 30, 'gr/bk'], ['Bewakoof', 'Women Joggers', 799, 50, 'cc/or', 'p']],
    'innerwear:w': [['Zivame', 'Padded T-shirt Bra', 899, 35, 'bg/pk', 'p'], ['Jockey', 'Wirefree Cotton Bra', 799, 15, 'wh/gr', 'p'], ['Enamor', 'Smooth Everyday Bra', 1099, 30, 'bg/br', 'p'], ['Amante', 'Padded Wired Bra', 1299, 40, 'bk/rd', 'p'], ['Puma', 'Medium-impact Sports Bra', 1699, 40, 'bk/pk', 'p'], ['Jockey', 'Cotton Hipster Briefs (Pack of 3)', 699, 15, 'wh/pk', 'p'], ['Symbol', 'Plus Size Full-coverage Bra', 699, 50, 'bg/br', 'P']],
    'nightwear:w': [['Jockey', 'Pyjama Set', 1799, 15, 'pk/gr', 'p'], ['Zivame', 'Printed Night Suit', 1299, 40, 'lv/pu'], ['H&M', 'Satin Pyjama Set', 2299, 25, 'rs/cr'], ['Max', 'Cotton Nightdress', 799, 40, 'bl/cr', 'p'], ['Symbol', 'Plus Size Night Suit', 799, 50, 'pu/lv', 'P']],
    'tshirt:k': [['Puma', 'Kids Logo Tee', 699, 40, 'rd/wh', 'b'], ['Adidas', 'Kids Essentials Tee', 999, 30, 'bl/wh', 'b'], ['H&M', 'Kids Cotton Tee (Pack of 2)', 899, 25, 'pk/wh', 'g'], ['Max', 'Kids Graphic Tee', 399, 40, 'yl/bk'], ['Gini & Jony', 'Boys Printed Tee', 599, 45, 'sk/nv', 'b'], ['Babyhug', 'Kids Striped Tee', 449, 45, 'nv/wh']],
    'shirt:k': [['Allen Solly Junior', 'Boys Checked Shirt', 999, 45, 'sk/nv', 'b'], ['Peter England Boys', 'Boys Formal Shirt', 799, 45, 'wh/sk', 'b'], ['Max', 'Boys Casual Shirt', 549, 40, 'bl/wh', 'b'], ['Gini & Jony', 'Girls Printed Shirt', 799, 40, 'pk/cr', 'g']],
    'dress:k': [['Biba Girls', 'Girls Floral Frock', 1299, 45, 'pk/yl', 'g'], ['H&M', 'Girls Jersey Dress', 999, 30, 'pu/lv', 'g'], ['Max', 'Girls Party Frock', 899, 40, 'rd/yl', 'g'], ['Gini & Jony', 'Girls Printed Dress', 1099, 45, 'tl/cr', 'g'], ['Mothercare', 'Girls Tutu Dress', 1299, 30, 'pc/rs', 'g'], ['Babyhug', 'Girls A-line Frock', 699, 45, 'bl/wh', 'g']],
    'kurta:k': [['Fabindia Kids', 'Boys Kurta Pyjama Set', 1490, 15, 'cr/gn', 'b'], ['Biba Girls', 'Girls Anarkali Kurta Set', 1599, 45, 'mr/mt', 'g'], ['Max', 'Boys Festive Kurta Set', 999, 40, 'mt/mr', 'b'], ['Gini & Jony', 'Girls Ethnic Set', 1299, 40, 'tl/pk', 'g']],
    'hoodie:k': [['Puma', 'Kids Hoodie', 1799, 40, 'bl/wh', 'b'], ['Nike', 'Kids Club Hoodie', 2495, 15, 'gr/bk'], ['H&M', 'Kids Printed Sweatshirt', 1199, 25, 'lv/gr', 'g'], ['Max', 'Kids Fleece Sweatshirt', 699, 40, 'rd/wh']],
    'jacket:k': [['Puma', 'Kids Windbreaker', 1999, 40, 'nv/or', 'b'], ['H&M', 'Kids Puffer Jacket', 2299, 30, 'pk/wh', 'g'], ['Max', 'Kids Bomber Jacket', 1299, 40, 'ol/bk', 'b']],
    'jeans:k': [['Levi’s Kids', 'Boys Slim Jeans', 1899, 35, 'dn/db', 'b'], ['Wrangler Kids', 'Girls Skinny Jeans', 1499, 40, 'dl/dn', 'g'], ['Gini & Jony', 'Boys Jeans', 999, 45, 'db/dl', 'b'], ['H&M', 'Kids Denim Pull-on Jeans', 1299, 30, 'dn/dl']],
    'pants:k': [['Allen Solly Junior', 'Boys Chinos', 899, 45, 'kh/bk', 'b'], ['Max', 'Boys Cargo Pants', 649, 40, 'ol/kh', 'b'], ['U.S. Polo Assn. Kids', 'Boys Cotton Trousers', 999, 45, 'nv/gr', 'b']],
    'shorts:k': [['Puma', 'Kids Shorts', 799, 40, 'bk/rd', 'b'], ['Adidas', 'Kids Training Shorts', 1199, 30, 'nv/wh'], ['H&M', 'Kids Cotton Shorts', 699, 25, 'sk/nv'], ['Max', 'Girls Denim Shorts', 499, 40, 'dl/dn', 'g']],
    'joggers:k': [['Puma', 'Kids Track Pants', 1299, 40, 'bk/rd', 'b'], ['Adidas', 'Kids Joggers', 1799, 30, 'gr/bk'], ['H&M', 'Kids Cotton Joggers', 1099, 25, 'cc/yl'], ['Max', 'Girls Track Pants', 599, 40, 'pk/gr', 'g']],
    'nightwear:k': [['Babyhug', 'Kids Pyjama Set', 649, 40, 'sk/wh'], ['Max', 'Kids Printed Night Suit', 499, 40, 'pk/yl', 'g'], ['H&M', 'Kids Jersey Pyjama Set', 999, 25, 'bl/gn']],
    'romper:k': [['Mothercare', 'Baby Romper (Pack of 2)', 899, 30, 'wh/sk'], ['Babyhug', 'Baby Bodysuit (Pack of 3)', 599, 40, 'pc/wh'], ['H&M', 'Baby Cotton Bodysuit', 799, 25, 'cr/bg'], ['Max', 'Baby Printed Romper', 399, 40, 'yl/bk']]
  };

  /* ---------- 3. sizes and size charts ---------- */
  const A_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  const AGES = ['2–3 Y', '4–5 Y', '6–7 Y', '8–9 Y', '10–11 Y', '12–13 Y', '14–15 Y'], BABY = ['0–6 M', '6–12 M', '12–18 M', '18–24 M'];
  const MW = [28, 30, 32, 34, 36, 38, 40, 42, 44, 46].map(String), WW = [26, 28, 30, 32, 34, 36, 38, 40, 42, 44].map(String);
  const BRAS = ['32B', '34B', '36B', '38B', '32C', '34C', '36C', '38C', '40C', '38D', '40D', '42D', '44D'];
  const SIZE_ORDER = [...A_SIZES, ...WW.filter(x => !MW.includes(x)).concat(MW).sort((a, b) => a - b), ...BRAS, ...AGES, ...BABY];
  const inch = cm => Math.round(cm / 2.54);
  const rng = (lo, hi) => `${lo}–${hi} cm (${inch(lo)}–${inch(hi)} in)`;
  const CHART = {
    mtop: { key: 'chest', name: 'Men’s tops', head: ['Size', 'Chest'], rows: [['S', 92, 97], ['M', 98, 103], ['L', 104, 109], ['XL', 110, 115], ['XXL', 116, 121], ['3XL', 122, 127], ['4XL', 128, 133], ['5XL', 134, 139]], cell: r => [rng(r[1], r[2])] },
    mbot: { key: 'waist', name: 'Men’s joggers, shorts & briefs', head: ['Size', 'Waist'], rows: [['S', 74, 79], ['M', 80, 85], ['L', 86, 91], ['XL', 92, 97], ['XXL', 98, 103], ['3XL', 104, 109], ['4XL', 110, 115], ['5XL', 116, 121]], cell: r => [rng(r[1], r[2])] },
    mwaist: { key: 'waist', name: 'Men’s jeans, trousers & pants', head: ['Size (waist in)', 'Body waist'], rows: MW.map(n => [n, Math.round(n * 2.54) - 2, Math.round(n * 2.54) + 2]), cell: r => [rng(r[1], r[2])] },
    wtop: { key: 'bust', name: 'Women’s tops & dresses', head: ['Size', 'UK', 'Bust', 'Waist', 'Hip'], rows: [['XS', 6, 80, 84, 62, 66, 86, 90], ['S', 8, 85, 89, 67, 71, 91, 95], ['M', 10, 90, 94, 72, 76, 96, 100], ['L', 12, 95, 99, 77, 81, 101, 105], ['XL', 14, 100, 104, 82, 86, 106, 110], ['XXL', 16, 105, 110, 87, 93, 111, 117], ['3XL', 18, 111, 116, 94, 100, 118, 124], ['4XL', 20, 117, 122, 101, 107, 125, 131], ['5XL', 22, 123, 128, 108, 114, 132, 138]], cell: r => [r[1], `${r[2]}–${r[3]} cm`, `${r[4]}–${r[5]} cm`, `${r[6]}–${r[7]} cm`] },
    wwaist: { key: 'waist', name: 'Women’s jeans', head: ['Size (waist in)', 'Body waist', 'Hip'], rows: WW.map(n => { const c = Math.round(n * 2.54); return [n, c - 2, c + 2, c + 21, c + 27]; }), cell: r => [rng(r[1], r[2]), `${r[3]}–${r[4]} cm`] },
    kid: { key: 'height', name: 'Kids’ sizes', head: ['Age', 'Height', 'Chest'], rows: [['2–3 Y', 92, 98, 54], ['4–5 Y', 104, 110, 58], ['6–7 Y', 116, 122, 63], ['8–9 Y', 128, 134, 68], ['10–11 Y', 140, 146, 73], ['12–13 Y', 152, 158, 78], ['14–15 Y', 158, 164, 83]], cell: r => [`${r[1]}–${r[2]} cm`, `${r[3]} cm`] },
    baby: { key: 'height', name: 'Baby sizes', head: ['Age', 'Height', 'Chest'], rows: [['0–6 M', 56, 68, 43], ['6–12 M', 68, 80, 46], ['12–18 M', 80, 86, 49], ['18–24 M', 86, 92, 51]], cell: r => [`${r[1]}–${r[2]} cm`, `${r[3]} cm`] },
    bra: { key: null, name: 'Bra sizes', head: ['Band', 'Under-bust'], rows: [['30', 63, 67], ['32', 68, 72], ['34', 73, 77], ['36', 78, 82], ['38', 83, 87], ['40', 88, 92], ['42', 93, 97], ['44', 98, 102]], cell: r => [`${r[1]}–${r[2]} cm`] }
  };
  const BASE_SIZES = { mtop: ['S', 'M', 'L', 'XL', 'XXL'], mbot: ['S', 'M', 'L', 'XL', 'XXL'], wtop: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], mwaist: MW.slice(0, 6), wwaist: WW.slice(0, 6), bra: BRAS.slice(0, 8) };
  const EXT_SIZES = { mtop: ['3XL', '4XL'], mbot: ['3XL', '4XL'], wtop: ['3XL', '4XL'], mwaist: ['40', '42', '44'], wwaist: ['38', '40', '42'], bra: ['40C', '40D', '42D'] };
  const PLUS_SIZES = { mtop: ['XXL', '3XL', '4XL', '5XL'], mbot: ['XXL', '3XL', '4XL', '5XL'], wtop: ['XL', 'XXL', '3XL', '4XL', '5XL'], mwaist: ['38', '40', '42', '44', '46'], wwaist: ['34', '36', '38', '40', '42', '44'], bra: ['38C', '38D', '40C', '40D', '42D', '44D'] };
  const classOf = (z, sys) => {
    if (sys === 'kid' || sys === 'baby') return 'Kids';
    if (sys === 'mwaist') return +z <= 30 ? 'Small sizes' : +z >= 40 ? 'Plus sizes' : 'Regular sizes';
    if (sys === 'wwaist') return +z <= 28 ? 'Small sizes' : +z >= 36 ? 'Plus sizes' : 'Regular sizes';
    if (sys === 'bra') { const b = parseInt(z, 10), d = /D$/.test(z); return b <= 32 && !d ? 'Small sizes' : (b >= 40 || d) ? 'Plus sizes' : 'Regular sizes'; }
    return z === 'XS' || z === 'S' ? 'Small sizes' : ['XXL', '3XL', '4XL', '5XL'].includes(z) ? 'Plus sizes' : 'Regular sizes';
  };
  const isPlus = (z, sys) => classOf(z, sys) === 'Plus sizes';
  const BOTTOM_W = ['trousers', 'pants', 'shorts', 'leggings', 'skirt', 'joggers'];
  const systemOf = (type, who, model) => {
    if (who === 'k') return type === 'romper' ? 'baby' : 'kid';
    if (who === 'm') {
      if (['jeans', 'trousers', 'pants'].includes(type)) return 'mwaist';
      if (['joggers', 'shorts'].includes(type) || (type === 'innerwear' && !/vest/i.test(model))) return 'mbot';
      return 'mtop';
    }
    if (type === 'jeans') return 'wwaist';
    if (type === 'innerwear' && /bra/i.test(model)) return 'bra';
    return 'wtop';
  };
  const keyOf = (sys, type, model) => sys === 'kid' || sys === 'baby' ? 'height' : sys === 'bra' ? null : sys === 'mtop' ? 'chest' : sys === 'wtop' ? (BOTTOM_W.includes(type) || /brief/i.test(model) ? 'waist' : 'bust') : 'waist';
  const sizesFor = (sys, flag, type) => {
    if (sys === 'kid') return type === 'dress' ? AGES.slice(0, 6) : AGES;
    if (sys === 'baby') return BABY;
    return flag === 'P' ? PLUS_SIZES[sys] : flag === 'p' ? BASE_SIZES[sys].concat(EXT_SIZES[sys]) : BASE_SIZES[sys];
  };
  const rangeText = (sizes, sys) => {
    if (sys === 'kid' || sys === 'baby') return sizes[0].split('–')[0] + '–' + sizes[sizes.length - 1].split('–')[1];
    if (sys === 'mwaist' || sys === 'wwaist') return `Waist ${sizes[0]}–${sizes[sizes.length - 1]}`;
    return sizes.length === 1 ? sizes[0] : `${sizes[0]}–${sizes[sizes.length - 1]}`;
  };

  /* ---------- 4. build the products ---------- */
  const WHO = { m: 'Men', w: 'Women', k: 'Kids' };
  const whoLabel = (p) => p.cl.who[0] === 'kids' ? (p.cl.gender === 'b' ? 'Boys' : p.cl.gender === 'g' ? 'Girls' : 'Kids') : WHO[p.cl.who[0][0]];
  const fitOf = (model, t, id) => {
    const m = [[/skinny/i, 'Skinny fit'], [/slim/i, 'Slim fit'], [/regular/i, 'Regular fit'], [/oversized/i, 'Oversized'], [/relaxed/i, 'Relaxed fit'], [/wide|palazzo/i, 'Wide leg'], [/straight/i, 'Straight fit'], [/tapered|taper/i, 'Tapered fit'], [/bootcut/i, 'Bootcut'], [/mom/i, 'Mom fit'], [/a-line/i, 'A-line'], [/fit & flare|skater/i, 'Fit & flare'], [/anarkali/i, 'A-line']].find(x => x[0].test(model));
    return m ? m[1] : pick(T[t].fits, id, 6);
  };
  const fabricOf = (model, t, id) => {
    const m = [[/dri-fit|aeroready|training|techfit|windbreaker|windrunner|quick-dry|performance|sports bra|tights/i, 'Quick-dry polyester'], [/denim/i, 'Cotton denim'], [/linen/i, 'Linen blend'], [/satin/i, 'Satin'], [/fleece/i, 'Cotton fleece'], [/puffer|quilted/i, 'Quilted polyester'], [/silk/i, 'Cotton silk'], [/pique/i, 'Cotton pique'], [/flax/i, 'Cotton-flax blend'], [/jersey/i, 'Cotton jersey']].find(x => x[0].test(model));
    return m ? m[1] : pick(T[t].fabrics, id, 5);
  };
  const kindOf = (t, who, model) => {
    let b = { tshirt: 'tee', shirt: 'shirt', polo: 'polo', top: 'top', kurta: 'kurta', dress: 'dress', hoodie: 'hoodie', jacket: 'jacket', jeans: 'jeans', trousers: 'trousers', pants: 'pants', shorts: 'shorts', joggers: 'joggers', leggings: 'leggings', skirt: 'skirt', nightwear: 'pyjama', romper: 'romper' }[t];
    if (t === 'innerwear') b = /bra/i.test(model) ? 'bra' : /vest/i.test(model) ? 'tank' : who === 'm' ? 'boxer' : 'briefs';
    if (t === 'leggings' && /palazzo/i.test(model)) b = 'pants';
    if (t === 'nightwear' && /nightdress/i.test(model)) b = 'dress';
    const v = (VARS[b] || []).find(x => (x === 'chk' && /check|plaid/i.test(model)) || (x === 'str' && /stripe/i.test(model)) || (x === 'dot' && /print|floral|motif|embroider|ethnic/i.test(model)) || (x === 'print' && /logo|badge|graphic|printed/i.test(model)));
    return 'c_' + b + (v ? '_' + v : '');
  };
  const nameOf = c => C[c][0];
  const build = (type, whoK, row) => {
    const [brand, model, price, off, cc, flag = ''] = row;
    const t = T[type], [a, b] = cc.split('/'), A1 = C[a], A2 = C[b];
    const id = slug(brand + ' ' + model) + '-' + type + '-' + whoK;
    if (P.some(x => x.id === id)) return;
    const sys = systemOf(type, whoK, model), key = keyOf(sys, type, model);
    const sizes = sizesFor(sys, flag, type);
    const soldOut = sizes.length > 3 && rnd(id, 20) < .34 ? [sizes[Math.floor(rnd(id, 21) * sizes.length)]] : [];
    const mrp = Math.max(price + 50, Math.round(price / (1 - off / 100) / 100) * 100 - 1);
    const rating = Math.round((3.9 + rnd(id, 1) * .75) * 10) / 10, reviews = Math.round(60 + Math.pow(rnd(id, 2), 2.3) * 24000);
    const bought = reviews > 15000 ? '10K+' : reviews > 6000 ? '5K+' : reviews > 2500 ? '2K+' : reviews > 900 ? '1K+' : reviews > 350 ? '500+' : '100+';
    const stock = rnd(id, 3) < .12 ? 3 + Math.floor(rnd(id, 4) * 7) : 14 + Math.floor(rnd(id, 4) * 70);
    const fit = fitOf(model, type, id), fabric = fabricOf(model, type, id);
    const others = Object.keys(C).filter(k => k !== a && !['dn', 'dl', 'db'].includes(k) === !['dn', 'dl', 'db'].includes(a));
    const colors = [nameOf(a), nameOf(pick(others, id, 8)), nameOf(pick(others.filter(k => nameOf(k) !== nameOf(a)), id, 9))];
    const who = whoK === 'm' ? ['men'] : whoK === 'w' ? ['women'] : ['kids'];
    const gender = whoK === 'k' ? (flag.includes('b') ? 'b' : flag.includes('g') ? 'g' : 'u') : '';
    const p = {
      id, brand, name: model, cat: 'clothing', badge: off >= 40 ? 'Deal' : rating >= 4.4 ? 'Best seller' : 'New', home: false,
      alt: `${brand} ${model}`, price, mrp, rating, reviews, bought, stock,
      photos: ['a', 'b', 'c'], fallback: 'gift', art: { kind: kindOf(type, whoK, model), c1: A1[1], c2: A2[1] }, colors,
      highlights: t.hi, desc: t.desc.map(s => s.replace('{n}', `${brand} ${model}`))
    };
    p.cl = { type, who, gender, system: sys, key, sizes, soldOut, fit, fabric, color: nameOf(a), plusLine: flag === 'P', unisex: false };
    const wl = whoLabel(p);
    p.title = `${model} ${t.one} for ${wl} — ${fabric}, ${fit}`;
    p.who = `${wl} — ${sys === 'kid' || sys === 'baby' ? `ages ${rangeText(sizes, sys)}` : `sizes ${rangeText(sizes, sys)}${flag === 'P' ? ', cut for plus sizes' : flag === 'p' ? ', including plus sizes' : ''}`}.`;
    const sizeRow = { 'Sizes available': rangeText(sizes, sys) + (sys === 'kid' || sys === 'baby' ? '' : ''), 'Size range': flag === 'P' ? 'Plus sizes' : flag === 'p' ? 'Regular and plus sizes' : (sys === 'kid' || sys === 'baby' ? 'Kids' : 'Regular sizes'), Fit: fit };
    p.specs = Object.assign({ Brand: brand, Model: model, Type: t.one, 'Suitable for': wl, Fabric: fabric }, sizeRow, { Colour: nameOf(a), Care: t.care, Warranty: 'Easy 10-day returns on unworn items' });
    p.specGroups = {
      'Size & fit': sizeRow,
      'Fabric & care': { Fabric: fabric, Colour: nameOf(a), Care: t.care },
      'Design': { Type: t.one, 'Suitable for': wl, Fit: fit },
      General: { Brand: brand, Model: model, Colours: colors.join(', '), Returns: 'Easy 10-day returns on unworn items' }
    };
    P.push(p);
  };
  Object.keys(D).forEach(k => { const [type, w] = k.split(':'); D[k].forEach(r => build(type, w, r)); });
  const CLOTHES = P.filter(p => p.cl);
  window.CLOTHES = CLOTHES;

  /* ---------- 5. size helpers used by the product page ---------- */
  const chartOf = c => CHART[c.system];
  const label = (z, p) => (p.cl.system === 'kid' || p.cl.system === 'baby' ? 'Age ' : 'Size ') + z;
  const hintFor = (z, p) => {
    const c = p.cl, ch = CHART[c.system], row = ch.rows.find(r => r[0] === z || (c.system === 'bra' && z.startsWith(r[0])));
    let m = '';
    if (c.system === 'bra') m = `Band ${parseInt(z, 10)}, cup ${z.replace(/\d+/, '')} — under-bust ${row ? row[1] + '–' + row[2] + ' cm' : ''}.`;
    else if (row) m = ch.key === 'height' ? `${label(z, p)} fits children about ${row[1]}–${row[2]} cm tall.` : ch.key === 'chest' ? `${z} fits a chest of ${row[1]}–${row[2]} cm.` : c.system === 'wtop' ? `${z} (UK ${row[1]}) fits ${c.key === 'bust' ? 'a bust of ' + row[2] + '–' + row[3] : 'a waist of ' + row[4] + '–' + row[5]} cm.` : `Waist ${z} in fits a body waist of ${row[1]}–${row[2]} cm.`;
    const fit = /Slim|Skinny|Fit & flare/.test(c.fit) ? ' Cut close to the body — between sizes, go up one.' : /Oversized|Relaxed|Wide/.test(c.fit) ? ' Cut loose — for a closer fit, go down one.' : ' Fits true to size.';
    return m + (c.system === 'kid' || c.system === 'baby' ? ' Kids grow fast — if between sizes, go up one.' : fit);
  };
  const chartTable = (ch, sizes) => `<table class="specs"><thead><tr>${ch.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${ch.rows.filter(r => !sizes || sizes.some(z => z === r[0] || z.startsWith(r[0]))).map(r => `<tr><th scope="row">${r[0]}</th>${ch.cell(r).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const FIND = { chest: 'chest', bust: 'bust', waist: 'waist', height: 'child’s height' };
  function sizeBlock(p) {
    const c = p.cl, ch = chartOf(c), reg = c.sizes.filter(z => !isPlus(z, c.system)), plus = c.sizes.filter(z => isPlus(z, c.system));
    const chips = list => list.map(z => { const out = c.soldOut.includes(z); return `<button type="button" class="opt opt--size" role="radio" aria-checked="false" data-s="${z}"${out ? ' disabled' : ''} title="${out ? 'Out of stock' : label(z, p)}">${z}${out ? '<span class="sr-only"> — out of stock</span>' : ''}</button>`; }).join('');
    const wide = /[–]/.test(c.sizes[0]) ? ' sizes--wide' : '';
    const kn = ch.key ? FIND[ch.key] : '';
    return `<div class="options sizeopt" id="size" role="group" aria-labelledby="sizeL">
      <p id="sizeL">${c.system === 'kid' || c.system === 'baby' ? 'Age' : 'Size'}: <b id="sizeLabel">Select a size</b></p>
      ${reg.length ? `<div class="options__row sizes${wide}">${chips(reg)}</div>` : ''}
      ${plus.length ? `<p class="sizegroup">${reg.length ? 'Plus sizes' : 'Plus sizes — all sizes in this style'}</p><div class="options__row sizes sizes--plus${wide}">${chips(plus)}</div>` : ''}
      <p class="sizehint" id="sizeHint" aria-live="polite"></p>
      ${kn ? `<div class="fsfind"><label>Your ${kn} (${ch.key === 'height' ? 'cm' : 'cm'})<input type="number" inputmode="decimal" min="40" max="220" id="fsIn" placeholder="e.g. ${ch.key === 'height' ? '110' : ch.key === 'chest' ? '100' : ch.key === 'bust' ? '92' : '82'}" autocomplete="off"></label><button type="button" class="btn btn--outline btn--sm" id="fsGo">Find my size</button><p class="fsfind__r" id="fsRes" aria-live="polite"></p></div>` : ''}
      <details class="sizeguide"><summary>Size guide</summary>${chartTable(ch, c.sizes)}<p class="sample-note">Body measurements. ${c.system === 'bra' ? 'Cup size: bust minus under-bust — about 12 cm is A, 14 cm B, 16 cm C, 18 cm D.' : c.system === 'kid' || c.system === 'baby' ? 'Approximate. Choose by height first, age second.' : 'If you are between sizes, choose the larger for a relaxed fit.'}</p></details>
    </div>`;
  }
  const recommend = (p, v) => {
    const c = p.cl, ch = chartOf(c), i = c.key === 'bust' ? 0 : 0;
    const col = c.system === 'wtop' ? { bust: [2, 3], waist: [4, 5], hip: [6, 7] }[c.key] : [1, 2];
    const row = ch.rows.find(r => v <= r[col[1]]) || ch.rows[ch.rows.length - 1];
    let z = row[0], idx = c.sizes.indexOf(z);
    if (idx < 0) { const all = ch.rows.map(r => r[0]), at = all.indexOf(z); let best = -1, bd = 99; c.sizes.forEach((s, k) => { const d = Math.abs(all.indexOf(s) - at); if (d < bd) { bd = d; best = k; } }); idx = best; z = c.sizes[idx]; }
    if (c.soldOut.includes(z)) { const next = c.sizes.slice(idx + 1).find(s => !c.soldOut.includes(s)) || c.sizes.slice(0, idx).reverse().find(s => !c.soldOut.includes(s)); return { z: next, sold: z }; }
    return { z, edge: v < ch.rows[0][col[0]] || v > ch.rows[ch.rows.length - 1][col[1]] };
  };
  const doFind = () => {
    const id = new URLSearchParams(location.search).get('id'), p = P.find(x => x.id === id), inp = document.getElementById('fsIn'), out = document.getElementById('fsRes');
    if (!p || !p.cl || !inp || !out) return;
    const v = parseFloat(inp.value);
    if (!(v >= 40 && v <= 220)) { out.textContent = 'Enter a measurement in centimetres.'; return; }
    const r = recommend(p, v);
    if (!r.z) { out.textContent = 'Sorry — every size is sold out right now.'; return; }
    out.innerHTML = `${r.sold ? `${r.sold} is sold out — closest available: ` : 'Try '}<b>${r.z}</b>. ${r.edge ? 'Your measurement is outside this chart, so this is the nearest size. ' : ''}<button type="button" class="link-btn" data-fs-pick="${r.z}">Select ${r.z}</button>`;
  };
  document.addEventListener('click', e => {
    if (e.target.closest('#fsGo')) doFind();
    const b = e.target.closest('[data-fs-pick]'); if (b) { const chip = document.querySelector(`.opt--size[data-s="${b.dataset.fsPick}"]`); if (chip && chip.getAttribute('aria-checked') !== 'true') chip.click(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'fsIn') { e.preventDefault(); doFind(); } });

  window.CLOTHING = { CLOTHES, T, SHORT, CHART, sizeBlock, label, hint: hintFor, classOf, whoLabel, rangeText, TYPE_ORDER, SIZE_ORDER, AGES, BABY };

  /* ---------- 6. the clothing.html page ---------- */
  const brandsOf = list => [...new Set(list.map(p => p.brand))];
  const find = (type, w) => CLOTHES.find(p => p.cl.type === type && p.cl.who[0] === w && !p.cl.plusLine) || CLOTHES.find(p => p.cl.type === type);
  const REP_WHO = { top: 'women', dress: 'women', leggings: 'women', skirt: 'women', kurta: 'women', romper: 'kids' };
  const COLORS_ORDER = Object.values(C).map(x => x[0]);
  const guide = () => {
    const tab = (open, title, ch, extra = '') => `<details class="fwguide__d"${open ? ' open' : ''}><summary>${title}</summary><div class="fwguide__t">${chartTable(ch)}${extra}</div></details>`;
    return `<p>Measure your body, not a garment you own: chest or bust round the fullest part, waist at the narrowest part, hips round the fullest part. Tops use chest or bust, bottoms use waist. All sizes are shown from small to plus.</p><div class="fwguide__tabs">
      ${tab(true, 'Men’s tops — S to 5XL', CHART.mtop)}${tab(false, 'Men’s jeans & trousers — waist 28 to 46', CHART.mwaist)}${tab(false, 'Women’s tops, dresses & bottoms — XS to 5XL', CHART.wtop)}${tab(false, 'Women’s jeans — waist 26 to 44', CHART.wwaist)}
      ${tab(false, 'Kids — 2 to 15 years', CHART.kid)}${tab(false, 'Babies — 0 to 24 months', CHART.baby)}${tab(false, 'Bras — band size', CHART.bra, '<p class="sample-note">Cup: bust minus under-bust — about 12 cm is A, 14 cm B, 16 cm C, 18 cm D.</p>')}</div>`;
  };
  window.registerShop({
    page: 'clothing', file: 'clothing.html', mountId: 'clothPage', cat: 'clothing', label: 'Clothing', accent: '#ff9900',
    title: 'Clothing — men, women & kids, small to plus size — Amazon.in Redesign Concept',
    items: CLOTHES, typeOf: p => p.cl.type, whoOf: p => p.cl.who,
    who: [['all', 'Everyone'], ['men', 'Men'], ['women', 'Women'], ['kids', 'Kids']],
    types: TYPE_ORDER.map(k => ({ k, pill: T[k].pill, label: T[k].label, rep: (find(k, REP_WHO[k] || 'men') || {}).id, tips: T[k].tips })),
    hero: { kick: 'Clothing store', h1: 'Dressed for every size.', lead: 'Shirts, trousers, pants, jeans, kurtas, dresses and more for men, women and kids — every style in sizes from small to plus size.',
      stat: (items, brands) => `<b>${items.length}</b> styles · <b>${brands.length}</b> brands · XS to 5XL, waist 26–46 and kids 0–15 years`,
      extra: `<div class="cl-quick" role="group" aria-label="Quick filters"><a href="clothing.html?range=Plus%20sizes">Plus size</a><a href="clothing.html?range=Small%20sizes">Small sizes</a><a href="clothing.html?for=kids">Kids</a><a href="clothing.html?type=shirt">Shirts</a><a href="clothing.html?type=trousers">Trousers</a><a href="clothing.html?type=pants">Pants</a></div>`,
      art: [(CLOTHES.find(p => p.id === 'allen-solly-striped-casual-shirt-shirt-m') || find('shirt', 'men')).id, find('dress', 'women').id, find('hoodie', 'kids').id] },
    general: { h: 'All clothing', p: 'Pick who it is for and a type, then narrow by size, brand, fit and colour.', tips: ['Every style lists the sizes it comes in — small to plus', 'Use “Find my size” on any product with your measurement', 'Plus-size styles go up to 5XL, waist 46 and bra size 44D'] },
    facets: [
      { k: 'brand', label: 'Brand', get: p => [p.brand], search: true },
      { k: 'range', label: 'Size range', get: p => p.cl.system === 'kid' || p.cl.system === 'baby' ? [] : [...new Set(p.cl.sizes.filter(z => !p.cl.soldOut.includes(z)).map(z => classOf(z, p.cl.system)))], order: ['Small sizes', 'Regular sizes', 'Plus sizes'] },
      { k: 'size', label: 'Size', get: p => p.cl.sizes.filter(z => !p.cl.soldOut.includes(z)), order: SIZE_ORDER, search: true },
      { k: 'kfor', label: 'Boys or girls', get: p => p.cl.who[0] !== 'kids' ? [] : p.cl.gender === 'b' ? ['Boys'] : p.cl.gender === 'g' ? ['Girls'] : ['Boys', 'Girls'], order: ['Boys', 'Girls'] },
      { k: 'fit', label: 'Fit', get: p => [p.cl.fit], open: false },
      { k: 'fabric', label: 'Fabric', get: p => [p.cl.fabric], open: false },
      { k: 'colour', label: 'Colour', get: p => [p.cl.color], order: COLORS_ORDER, open: false }
    ],
    priceRanges: [['any', 'Any price'], ['0-500', 'Under ₹500'], ['500-1000', '₹500 – ₹1,000'], ['1000-2000', '₹1,000 – ₹2,000'], ['2000-4000', '₹2,000 – ₹4,000'], ['4000-999999', '₹4,000 & above']],
    meta: p => [whoLabel(p), SHORT[p.cl.type], rangeText(p.cl.sizes, p.cl.system)],
    guide: { title: 'Find your size', html: guide() },
    note: 'Prices, ratings, sizes and stock are indicative sample content for this design concept — check the brand’s site before buying. Pictures are drawn in code.'
  });
})();