/* Dino Valley: paper cut-out dinosaur puppets.
   Each dinosaur is drawn in its own little space, facing LEFT, standing on the ground at y = 0
   (so everything is drawn at negative y). Moving parts are <g data-p="name" data-o="ox oy">,
   turned around their joint (ox, oy) by the game: legs at the hip, tail at its base, neck and
   head at the shoulders, jaw at the hinge. Eyes have a lid (class "lid") for blinking. */
(function () {
  const INK = '#2a2230', CLAW = '#fff4dc';
  const C = (cx, cy, r, f, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${x}/>`;
  const E = (cx, cy, rx, ry, f, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}/>`;
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const S = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const G = (p, ox, oy, inner) => `<g data-p="${p}" data-o="${ox} ${oy}">${inner}</g>`;
  // a friendly eye looking left, with a lid in the body colour for blinking
  const eye = (x, y, r, lid) => C(x, y, r * 1.35, '#fff') + C(x - r * .3, y + r * .05, r * .82, INK) + C(x - r * .55, y - r * .35, r * .3, '#fff') +
    E(x, y, r * 1.45, r * 1.45, lid, 'class="lid" style="display:none"');
  const cheek = (x, y, r = 6) => C(x, y, r, '#ff7f8a', 'opacity=".35"');
  const smile = (x1, y1, x2, y2, d = 4) => S(`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + d} ${x2} ${y2}`, INK, 2.6);
  // a leg from the hip (x, top) down to the ground, toes pointing forward (left), with little claws
  const leg = (p, x, top, len, w, f, claws = true) => {
    const b = top + len;
    return G(p, x, top,
      P(`M${x - w / 2} ${top} L${x + w / 2} ${top} L${x + w * .42} ${b - 4} Q${x + w * .42} ${b} ${x + w * .2} ${b} L${x - w * .85} ${b} Q${x - w * .95} ${b - w * .4} ${x - w * .48} ${b - w * .45} Z`, f) +
      (claws ? P(`M${x - w * .85} ${b} l-5 -1 l4 -5 Z M${x - w * .5} ${b} l-5 -1 l4 -5 Z`, CLAW) : ''));
  };
  const spots = (pts, f) => pts.map(([x, y, r]) => C(x, y, r, f)).join('');

  const D = {};

  // ---------------- T. REX: big head, tiny arms, stomps ----------------
  D.trex = (() => {
    const b = '#5fae5a', d = '#478c44', belly = '#d6e8a0';
    return {
      name: 'T. rex', lane: 'front', speed: 70, w: 320, h: 235, kind: 'biped', stomp: 1,
      svg:
        G('tail', 45, -130, P('M38 -152 C95 -152 145 -128 182 -96 C145 -106 95 -110 38 -106 Z', b) + P('M90 -146 l8 -10 l4 12 Z M120 -136 l9 -9 l2 12 Z M148 -120 l9 -7 l0 11 Z', d)) +
        leg('legF', 22, -100, 100, 30, d) +
        P('M-52 -150 C-42 -188 40 -192 72 -150 C86 -120 60 -92 20 -92 C-20 -92 -56 -115 -52 -150 Z', b) +
        P('M-46 -134 C-34 -104 10 -94 42 -99 C10 -109 -20 -118 -46 -134 Z', belly) +
        G('legN', 30, -105, E(32, -116, 32, 36, b) + leg('_', 32, -100, 100, 32, b).replace(/<g[^>]*>|<\/g>/g, '')) +
        G('arm', -36, -132, P('M-36 -136 Q-58 -128 -62 -110 Q-54 -112 -50 -118 Q-46 -114 -40 -118 Q-40 -126 -30 -126 Z', b)) +
        G('head', -38, -165,
          P('M-56 -178 C-50 -150 -30 -138 -16 -150 L-30 -188 Z', b) +
          G('jaw', -44, -170, P('M-40 -172 L-140 -176 C-138 -158 -118 -149 -86 -148 C-60 -148 -44 -156 -40 -172 Z', '#c9df92') +
            P('M-128 -175 l5 -7 l5 7 Z M-112 -175 l5 -7 l5 7 Z M-96 -174 l5 -7 l5 7 Z', '#fff')) +
          P('M-30 -196 C-34 -224 -70 -230 -106 -224 C-132 -220 -146 -206 -144 -188 L-142 -176 C-112 -173 -72 -172 -40 -168 Z', b) +
          P('M-136 -176 l5 7 l5 -7 Z M-120 -176 l5 7 l5 -7 Z M-104 -175 l5 7 l5 -7 Z M-88 -174 l5 7 l5 -7 Z', '#fff') +
          P('M-96 -214 C-84 -222 -66 -222 -58 -214', 'none', `stroke="${d}" stroke-width="5" stroke-linecap="round"`) +
          C(-134, -206, 3, d) + eye(-80, -202, 7, b) + cheek(-66, -186, 7)),
    };
  })();

  // ---------------- TRICERATOPS: frill and three horns ----------------
  D.triceratops = (() => {
    const b = '#5b8fd1', d = '#4776b4', fr = '#f29a4a', fr2 = '#f8c86e', horn = '#fff3d6';
    return {
      name: 'Triceratops', lane: 'back', speed: 45, w: 330, h: 175, kind: 'quad', stomp: .7, lake: true,
      svg:
        G('tail', 92, -88, P('M86 -108 C122 -102 152 -80 172 -54 C142 -64 116 -70 86 -68 Z', b)) +
        leg('fF', -38, -55, 55, 30, d) + leg('bF', 62, -55, 55, 32, d) +
        E(20, -88, 86, 50, b) + E(12, -62, 64, 17, '#93b9e8') + spots([[0, -110, 7], [30, -118, 5], [55, -104, 6], [-25, -100, 5]], d) +
        leg('fN', -52, -52, 52, 32, b) + leg('bN', 72, -52, 52, 34, b) +
        G('head', -55, -96,
          P('M-56 -96 C-48 -152 -96 -175 -128 -153 C-144 -140 -142 -110 -122 -95 Z', fr) +
          P('M-66 -100 C-62 -140 -96 -158 -118 -143 C-128 -134 -126 -112 -114 -101 Z', fr2) +
          spots([[-74, -146, 4], [-96, -156, 4], [-118, -146, 4], [-130, -126, 4]], '#e07c32') +
          P('M-60 -102 C-70 -124 -112 -126 -136 -104 L-162 -84 C-152 -72 -136 -68 -120 -66 C-94 -60 -64 -72 -60 -102 Z', b) +
          P('M-152 -88 L-176 -76 L-154 -68 Z', '#e8d6a8') +
          P('M-92 -114 C-98 -142 -116 -162 -136 -170 C-122 -150 -112 -130 -106 -110 Z', '#efe2c2') +
          P('M-106 -110 C-116 -140 -138 -160 -160 -166 C-144 -146 -130 -126 -122 -106 Z', horn) +
          P('M-140 -92 C-146 -104 -152 -110 -160 -112 C-156 -102 -152 -96 -148 -88 Z', horn) +
          eye(-110, -96, 6, b) + cheek(-100, -80, 6) + smile(-148, -76, -132, -74, 2)),
    };
  })();

  // ---------------- STEGOSAURUS: back plates and tail spikes ----------------
  D.stegosaurus = (() => {
    const b = '#a3c14a', d = '#86a33a', pl = '#f07c4a', pl2 = '#d9643a';
    const plate = (x, y, s, f) => P(`M${x - 12 * s} ${y + 10 * s} L${x - 11 * s} ${y - 12 * s} L${x} ${y - 26 * s} L${x + 11 * s} ${y - 12 * s} L${x + 12 * s} ${y + 10 * s} Z`, f);
    return {
      name: 'Stegosaurus', lane: 'front', speed: 40, w: 330, h: 190, kind: 'quad', stomp: .6,
      svg:
        G('tail', 112, -92, P('M104 -112 C150 -106 186 -86 206 -60 C176 -68 140 -76 104 -72 Z', b) +
          P('M184 -82 L196 -114 L194 -78 Z M196 -74 L222 -94 L206 -68 Z M186 -70 L196 -40 L194 -72 Z M200 -64 L226 -52 L206 -62 Z', CLAW)) +
        plate(-30, -128, .8, pl2) + plate(0, -146, 1.05, pl) + plate(32, -152, 1.2, pl2) + plate(64, -146, 1.1, pl) + plate(92, -130, .9, pl2) + plate(-48, -110, .6, pl) +
        leg('fF', -36, -55, 55, 24, d) + leg('bF', 70, -78, 78, 30, d) +
        P('M-72 -70 C-62 -130 0 -160 50 -150 C100 -140 126 -110 120 -80 C116 -55 80 -50 20 -50 C-30 -50 -74 -50 -72 -70 Z', b) +
        P('M-60 -62 C-20 -52 60 -52 110 -66 C80 -56 20 -50 -60 -62 Z', '#dfe99c') + spots([[10, -110, 6], [40, -120, 5], [70, -105, 6], [-20, -95, 5]], d) +
        leg('fN', -46, -55, 55, 26, b) + leg('bN', 80, -78, 78, 32, b) +
        G('head', -60, -76,
          P('M-58 -96 C-76 -86 -92 -66 -102 -55 L-86 -46 C-76 -60 -62 -70 -50 -76 Z', b) +
          E(-112, -52, 24, 15, b) + smile(-132, -46, -118, -44, 2) + eye(-112, -57, 4.6, b) + cheek(-104, -46, 4.5)),
    };
  })();

  // ---------------- BRACHIOSAURUS: so tall it eats from treetops ----------------
  D.brachiosaurus = (() => {
    const b = '#9a8ad6', d = '#7f6fbf', sp = '#b8acec';
    return {
      name: 'Brachiosaurus', lane: 'back', speed: 30, w: 320, h: 420, kind: 'quad', stomp: 1, big: true,
      svg:
        G('tail', 106, -152, P('M100 -168 C140 -162 170 -140 186 -114 C160 -124 134 -132 100 -132 Z', b)) +
        leg('fF', -14, -150, 150, 30, d) + leg('bF', 86, -122, 122, 32, d) +
        E(40, -156, 84, 54, b) + E(34, -124, 62, 17, '#cfc6f2') + spots([[20, -180, 8], [55, -186, 6], [80, -168, 7], [0, -165, 5]], sp) +
        leg('fN', -26, -146, 146, 32, b) + leg('bN', 96, -120, 120, 34, b) +
        G('neck', -14, -178,
          P('M-40 -170 C-54 -260 -58 -330 -68 -376 L-38 -386 C-28 -330 -18 -250 14 -186 Z', b) +
          spots([[-36, -230, 5], [-46, -280, 4.5], [-50, -330, 4]], sp) +
          G('head', -58, -382, E(-76, -388, 28, 16, b) + C(-62, -404, 11, b) + smile(-100, -382, -86, -380, 2) + eye(-76, -394, 4.6, b) + cheek(-68, -382, 4.5))),
    };
  })();

  // ---------------- ANKYLOSAURUS: armour and a club tail ----------------
  D.ankylosaurus = (() => {
    const b = '#c09a62', d = '#9c7a48', ar = '#8a6a3e';
    const bumps = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) bumps.push([-50 + i * 26 + r * 13, -50 - r * 16, 6.5 - r]);
    return {
      name: 'Ankylosaurus', lane: 'front', speed: 30, w: 300, h: 110, kind: 'quad', stomp: .5,
      svg:
        G('tail', 94, -46, P('M88 -56 C128 -56 158 -50 180 -46 L180 -36 C158 -38 128 -36 88 -34 Z', d) + E(190, -42, 17, 13, ar) + spots([[184, -48, 3], [195, -38, 3]], d)) +
        leg('fF', -42, -30, 30, 22, d, false) + leg('bF', 60, -30, 30, 24, d, false) +
        P('M-82 -34 C-82 -80 -32 -100 20 -100 C72 -100 106 -76 100 -34 Z', b) +
        spots(bumps, ar) + P('M-72 -36 L-84 -22 L-60 -36 Z M-40 -34 L-46 -18 L-28 -34 Z M-4 -34 L-8 -18 L8 -34 Z M32 -34 L30 -18 L44 -34 Z M66 -34 L68 -18 L78 -34 Z', CLAW) +
        leg('fN', -52, -30, 30, 24, b, false) + leg('bN', 70, -30, 30, 26, b, false) +
        G('head', -76, -46, E(-100, -42, 26, 18, b) + E(-96, -54, 18, 8, ar) + P('M-82 -58 l8 -10 l2 10 Z M-112 -56 l-6 -9 l10 3 Z', CLAW) +
          smile(-122, -36, -108, -34, 2) + eye(-104, -46, 4.6, b) + cheek(-94, -36, 4.5)),
    };
  })();

  // ---------------- PARASAUROLOPHUS: honks through its crest ----------------
  D.parasaurolophus = (() => {
    const b = '#f0a24a', d = '#d4863a', cr = '#d9534f';
    return {
      name: 'Parasaurolophus', lane: 'back', speed: 55, w: 310, h: 270, kind: 'biped', stomp: .5,
      svg:
        G('tail', 70, -130, P('M64 -146 C110 -146 152 -136 188 -120 C152 -114 110 -112 64 -112 Z', b) + P('M110 -140 l10 3 l-10 4 Z M140 -132 l10 2 l-10 4 Z', d)) +
        leg('legF', 34, -100, 100, 26, d) +
        E(14, -128, 64, 40, b) + E(4, -108, 46, 17, '#fbd79a') + spots([[20, -150, 6], [44, -140, 5], [-6, -146, 5]], d) +
        G('legN', 40, -108, E(42, -116, 26, 30, b) + leg('_', 42, -100, 100, 28, b).replace(/<g[^>]*>|<\/g>/g, '')) +
        G('arm', -32, -118, P('M-34 -122 Q-50 -110 -54 -94 L-46 -96 Q-42 -108 -28 -112 Z', b)) +
        G('head', -34, -150,
          P('M-46 -150 C-56 -176 -60 -196 -62 -206 L-38 -212 C-34 -190 -24 -166 -14 -140 Z', b) +
          S('M-56 -224 C-40 -256 -8 -266 22 -262', cr, 13) + S('M-52 -226 C-38 -252 -10 -260 18 -257', '#ec7c6c', 4) +
          P('M-38 -216 C-54 -234 -90 -230 -108 -212 L-112 -200 C-90 -197 -60 -197 -38 -202 Z', b) +
          P('M-108 -214 L-130 -204 L-110 -196 Z', '#fbd79a') + eye(-72, -214, 5, b) + cheek(-62, -202, 5)),
    };
  })();

  // ---------------- PTERANODON: flies (origin is the middle of its body, not the ground) ----------------
  D.pteranodon = (() => {
    const b = '#e07a5f', w = '#f4a98f', wd = '#c9644a';
    return {
      name: 'Pteranodon', lane: 'sky', speed: 150, w: 220, h: 140, kind: 'fly',
      svg:
        // wings: long and pointed; the game squashes them up and down to flap (seen from the side)
        G('wingF', 4, -4, P('M-8 -4 C0 -40 18 -80 40 -112 C42 -70 48 -30 50 -2 Z', wd)) +
        E(0, 0, 32, 11, b) + P('M26 2 l18 10 l-4 -12 Z', b) +
        G('fish', -100, 2, `<g class="fish" style="display:none">${P('M-112 2 C-104 -6 -92 -6 -86 2 C-92 10 -104 10 -112 2 Z M-86 2 l8 -6 l0 12 Z', '#7fb6e8')}${C(-106, 0, 1.6, INK)}</g>`) +
        G('head', -26, -4, P('M-24 -9 L-100 0 L-24 5 Z', '#f6d26b') + C(-28, -4, 11, b) + P('M-22 -12 L18 -34 L-12 -6 Z', b) + eye(-31, -6, 3.6, b)) +
        G('wingN', 4, -2, P('M-14 -2 C-6 -46 16 -96 44 -134 C46 -84 54 -36 58 2 Z', w) + S('M-8 -6 C0 -50 20 -96 42 -128', '#f8c4b2', 3)),
    };
  })();

  // ---------------- VELOCIRAPTOR: small, fast and feathery ----------------
  D.velociraptor = (() => {
    const b = '#4fa3a0', d = '#3c8784', f = '#8f6fc9';
    return {
      name: 'Velociraptor', lane: 'front', speed: 170, w: 190, h: 135, kind: 'biped', stomp: 0, quick: true,
      svg:
        G('tail', 34, -76, P('M28 -86 C70 -90 106 -86 132 -78 C106 -72 70 -66 28 -64 Z', b) + P('M120 -88 L148 -82 L122 -72 Z', f)) +
        leg('legF', 14, -62, 62, 14, d) +
        E(4, -76, 40, 21, b) + E(0, -64, 28, 9, '#bfe3d9') + P('M-10 -95 l6 -10 l4 10 Z M8 -97 l6 -10 l4 10 Z M26 -94 l6 -9 l3 9 Z', f) +
        G('legN', 18, -66, E(20, -70, 15, 17, b) + leg('_', 20, -62, 62, 16, b).replace(/<g[^>]*>|<\/g>/g, '')) +
        G('arm', -20, -72, P('M-20 -74 Q-36 -64 -42 -56 L-32 -58 Q-28 -66 -14 -68 Z', b) + P('M-22 -76 L-46 -60 L-30 -72 Z', f)) +
        G('head', -24, -86,
          P('M-30 -86 C-34 -96 -38 -104 -38 -110 L-20 -110 C-20 -98 -16 -90 -10 -84 Z', b) +
          P('M-24 -120 C-40 -124 -62 -116 -76 -106 L-74 -98 C-56 -97 -40 -97 -24 -100 Z', b) +
          P('M-24 -120 L-8 -136 L-14 -116 L2 -126 L-12 -106 Z', f) + smile(-72, -100, -60, -99, 1.6) + eye(-46, -111, 4.2, b)),
    };
  })();

  // ---------------- SPINOSAURUS: a sail on its back, loves fish ----------------
  D.spinosaurus = (() => {
    const b = '#c0614a', d = '#a24f3b', sail = '#f2b26b';
    return {
      name: 'Spinosaurus', lane: 'back', speed: 55, w: 380, h: 280, kind: 'biped', stomp: .8, lake: true,
      svg:
        G('tail', 82, -140, P('M76 -162 C132 -160 182 -132 218 -96 C176 -108 126 -118 76 -118 Z', b) + P('M120 -150 C150 -170 180 -150 196 -116 C170 -130 146 -140 120 -150 Z', sail)) +
        leg('legF', 30, -100, 100, 30, d) +
        P('M-38 -164 C-22 -262 72 -274 98 -160 Z', sail) + S('M-20 -170 L-12 -232 M10 -170 L14 -252 M40 -168 L42 -256 M70 -166 L70 -230', '#d98f4a', 4) +
        E(26, -140, 72, 42, b) + E(16, -116, 52, 16, '#f3c9a6') + spots([[30, -162, 6], [60, -150, 5], [0, -156, 5]], d) +
        G('legN', 36, -108, E(38, -114, 30, 34, b) + leg('_', 38, -100, 100, 32, b).replace(/<g[^>]*>|<\/g>/g, '')) +
        G('arm', -30, -134, P('M-32 -138 Q-54 -128 -58 -110 L-50 -112 Q-46 -122 -26 -128 Z', b)) +
        G('head', -40, -166,
          P('M-56 -176 C-48 -152 -30 -142 -16 -150 L-30 -190 Z', b) +
          G('jaw', -50, -172, P('M-46 -172 L-162 -174 C-150 -162 -110 -158 -60 -158 Z', '#f3c9a6') +
            G('fish', -160, -170, `<g class="fish" style="display:none">${P('M-176 -168 C-166 -180 -150 -180 -142 -168 C-150 -156 -166 -156 -176 -168 Z M-142 -168 l10 -8 l0 16 Z', '#7fb6e8')}${C(-168, -170, 2, INK)}</g>`)) +
          P('M-40 -192 C-62 -204 -112 -198 -164 -182 L-164 -174 C-122 -173 -80 -172 -46 -170 Z', b) + P('M-60 -200 C-66 -212 -54 -216 -46 -206 Z', d) +
          eye(-74, -190, 5.2, b) + cheek(-64, -178, 5)),
    };
  })();

  // ---------------- DIPLODOCUS: very long neck, even longer tail ----------------
  D.diplodocus = (() => {
    const b = '#7aa5a8', d = '#628c8f';
    return {
      name: 'Diplodocus', lane: 'back', speed: 35, w: 560, h: 260, kind: 'quad', stomp: .8, big: true,
      svg:
        G('tail', 100, -132, P('M94 -152 C172 -152 244 -120 334 -80 L336 -72 C244 -98 172 -112 94 -112 Z', b) + S('M140 -140 L150 -126 M180 -128 L190 -114 M220 -114 L228 -100', d, 4)) +
        leg('fF', -10, -102, 102, 26, d) + leg('bF', 80, -102, 102, 28, d) +
        E(40, -132, 78, 46, b) + E(32, -104, 58, 15, '#bcd8d6') + S('M10 -170 L18 -150 M40 -176 L46 -154 M70 -170 L74 -150', d, 5) +
        leg('fN', -20, -100, 100, 28, b) + leg('bN', 90, -100, 100, 30, b) +
        G('neck', -14, -152,
          P('M-20 -168 C-80 -192 -140 -216 -196 -242 L-206 -222 C-150 -200 -90 -170 -14 -124 Z', b) + S('M-60 -186 L-56 -172 M-110 -208 L-104 -194 M-160 -228 L-154 -214', d, 4) +
          G('head', -200, -232, E(-216, -232, 24, 13, b) + smile(-238, -228, -224, -226, 1.8) + eye(-216, -237, 4.4, b) + cheek(-208, -228, 4))),
    };
  })();

  // ---------------- PACHYCEPHALOSAURUS: a thick bony dome on its head ----------------
  D.pachycephalosaurus = (() => {
    const b = '#d8a84a', d = '#b98d38', dome = '#e98a8a';
    return {
      name: 'Pachycephalosaurus', lane: 'front', speed: 70, w: 230, h: 175, kind: 'biped', stomp: .3,
      svg:
        G('tail', 40, -92, P('M34 -102 C76 -104 110 -100 136 -92 C110 -86 76 -80 34 -78 Z', b)) +
        leg('legF', 14, -70, 70, 20, d) +
        E(4, -92, 44, 31, b) + E(-2, -76, 30, 11, '#f3dca0') + spots([[10, -110, 5], [30, -100, 4]], d) +
        G('legN', 18, -76, E(20, -80, 18, 22, b) + leg('_', 20, -70, 70, 22, b).replace(/<g[^>]*>|<\/g>/g, '')) +
        G('arm', -26, -88, P('M-28 -92 Q-42 -82 -44 -70 L-37 -72 Q-34 -82 -22 -86 Z', b)) +
        G('head', -26, -106,
          P('M-34 -106 C-40 -118 -40 -126 -40 -130 L-20 -130 C-18 -120 -16 -112 -12 -100 Z', b) +
          P('M-30 -130 C-28 -168 -82 -172 -88 -132 Z', dome) + spots([[-30, -132, 4], [-40, -158, 3.5], [-62, -166, 3.5], [-82, -150, 3.5], [-88, -134, 3.5]], '#c96f6f') +
          P('M-28 -130 C-30 -112 -60 -110 -92 -124 L-96 -116 C-80 -108 -50 -104 -28 -114 Z', b) + P('M-28 -130 L-92 -128 L-92 -120 C-70 -114 -40 -114 -28 -118 Z', b) +
          smile(-94, -120, -80, -117, 1.8) + eye(-62, -126, 4.6, b) + cheek(-52, -116, 4.5)),
    };
  })();

  // ---------------- BABY DINO: hatches from an egg in a nest ----------------
  D.baby = (() => {
    const b = '#8fd16a', d = '#73b553';
    return {
      name: 'baby dinosaur', lane: 'front', speed: 60, w: 90, h: 70, kind: 'biped', stomp: 0, baby: true,
      svg:
        G('tail', 16, -22, P('M14 -28 C30 -28 40 -24 46 -16 C36 -18 26 -18 14 -16 Z', b)) +
        leg('legF', 6, -14, 14, 9, d, false) +
        E(0, -24, 20, 15, b) + E(-2, -16, 13, 6, '#dff3c4') +
        leg('legN', 8, -14, 14, 10, b, false) +
        G('head', -12, -32, C(-24, -46, 16, b) + P('M-20 -62 l4 -8 l4 7 Z M-10 -58 l5 -7 l2 8 Z', d) + smile(-36, -40, -26, -38, 1.8) + eye(-28, -50, 5, b) + cheek(-20, -40, 4)),
      // the nest and egg it hatches from (drawn in front of the baby)
      nest: `<g data-p="eggBot" data-o="0 -20">${P('M-30 -40 C-34 -10 -16 2 0 2 C16 2 34 -10 30 -40 L22 -34 L14 -42 L6 -34 L-2 -42 L-10 -34 L-18 -42 L-26 -34 Z', '#fbf1dc')}${spots([[-14, -18, 3.5], [10, -12, 3], [16, -28, 2.5]], '#e8cfa0')}</g>` +
        `<g data-p="eggTop" data-o="20 -40">${P('M-30 -40 C-30 -78 30 -78 30 -40 L22 -34 L14 -42 L6 -34 L-2 -42 L-10 -34 L-18 -42 L-26 -34 Z', '#fbf1dc')}${spots([[-10, -58, 3.5], [12, -62, 3]], '#e8cfa0')}` +
        `<path class="crack" style="display:none" d="M-12 -60 l6 6 l-4 5 l7 4" fill="none" stroke="#b89a6a" stroke-width="2"/></g>` +
        P('M-52 -10 C-46 10 46 10 52 -10 C30 -1 -30 -1 -52 -10 Z', '#a5773f') + S('M-44 -4 L-20 2 M-10 4 L16 2 M24 0 L44 -6', '#8a6030', 3),
    };
  })();

  window.DINOS = D;
})();
