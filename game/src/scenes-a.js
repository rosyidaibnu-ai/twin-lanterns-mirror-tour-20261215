// scenes-a.js — first three pictures of the Mirror Tour.
// paint(c, v): v=0 is the original, v=1 is its mirror twin with the
// differences applied. Difference centres are listed in `diffs` and the
// conditional branches below are the only places the two pictures part.
import { PW, PH, rr, circ, ell, poly, line, grad, glow, rng, cloud, bird, lantern, barrel, crate, windowLit, text } from './art.js';

export const harbor = {
  id: 'harbor', name: 'Harbour Dawn', sub: 'First light over the fishing pier', time: 150,
  diffs: [
    { x: 118, y: 74, r: 42, label: 'a cloud has drifted away' },
    { x: 306, y: 62, r: 30, label: 'one extra gull' },
    { x: 482, y: 118, r: 34, label: 'the lighthouse lamp is lit' },
    { x: 168, y: 268, r: 40, label: 'the sail changed colour' },
    { x: 368, y: 376, r: 30, label: 'a cottage window glows' },
    { x: 84, y: 398, r: 36, label: 'a barrel is missing' },
    { x: 516, y: 392, r: 30, label: 'the buoy turned green' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#7ec8e3'], [.55, '#cdeef2'], [1, '#ffe3b3']]);
    c.fillRect(0, 0, PW, PH);
    glow(c, 86, 150, 120, 'rgba(255,214,130,0.55)');
    circ(c, 86, 150, 34, '#ffdf8e'); circ(c, 86, 150, 27, '#fff3c4');
    if (v === 0) cloud(c, 118, 74, 1, 'rgba(255,255,255,0.95)');
    cloud(c, 330, 118, .8, 'rgba(255,255,255,0.85)');
    cloud(c, 452, 52, .65, 'rgba(255,255,255,0.8)');
    bird(c, 238, 84, 1, '#33566b'); bird(c, 272, 104, .8, '#33566b');
    if (v === 1) bird(c, 306, 62, 1.05, '#33566b');
    bird(c, 196, 128, .7, '#4a7186');
    // far headland
    poly(c, [[0, 268], [90, 214], [190, 244], [300, 206], [430, 248], [560, 222], [560, 300], [0, 300]], '#7fa8a0');
    poly(c, [[0, 286], [140, 240], [300, 272], [460, 244], [560, 268], [560, 310], [0, 310]], '#5d8f83');
    // sea
    c.fillStyle = grad(c, 0, 292, 0, PH, [[0, '#3d9db8'], [1, '#1d6f8e']]);
    c.fillRect(0, 292, PW, PH - 292);
    const r = rng(41);
    for (let i = 0; i < 90; i++) {
      const x = r() * PW, y = 300 + r() * 140, w = 8 + r() * 22;
      c.fillStyle = `rgba(255,255,255,${0.10 + r() * 0.22})`;
      rr(c, x, y, w, 2.4, 1.2); c.fill();
    }
    ell(c, 86, 330, 46, 7, 'rgba(255,223,142,0.35)');
    ell(c, 86, 356, 34, 5, 'rgba(255,223,142,0.25)');
    // lighthouse on its rock
    poly(c, [[432, 330], [452, 288], [512, 288], [534, 330], [524, 344], [442, 344]], '#6b7a85');
    poly(c, [[460, 292], [466, 150], [498, 150], [504, 292]], '#f4efe4');
    c.save(); c.beginPath(); c.moveTo(460, 292); c.lineTo(466, 150); c.lineTo(498, 150); c.lineTo(504, 292); c.closePath(); c.clip();
    c.fillStyle = '#d94f3d';
    c.fillRect(458, 196, 50, 26); c.fillRect(458, 252, 50, 26);
    c.restore();
    rr(c, 458, 138, 48, 14, 3); c.fillStyle = '#33455e'; c.fill();
    rr(c, 466, 104, 32, 36, 3); c.fillStyle = '#22344a'; c.fill();
    if (v === 1) {
      glow(c, 482, 122, 66, 'rgba(255,220,120,0.75)');
      circ(c, 482, 122, 11, '#ffe9a8');
      poly(c, [[482, 122], [380, 92], [380, 152]], 'rgba(255,232,160,0.30)');
    } else circ(c, 482, 122, 9, '#8fb6c9');
    poly(c, [[462, 104], [502, 104], [482, 82]], '#d94f3d');
    circ(c, 482, 80, 4, '#33455e');
    windowLit(c, 482, 232, 13, 18, false);
    // fishing boat
    const bx = 168, by = 330;
    line(c, bx, by - 118, bx, by - 8, '#5b3a29', 4);
    poly(c, [[bx + 4, by - 114], [bx + 4, by - 22], [bx + 58, by - 22]], v === 1 ? '#2a9d8f' : '#e76f51');
    poly(c, [[bx - 4, by - 104], [bx - 4, by - 22], [bx - 42, by - 22]], '#fdf6e3');
    poly(c, [[bx, by - 118], [bx + 26, by - 110], [bx, by - 100]], '#e8b64c');
    poly(c, [[bx - 62, by - 12], [bx + 68, by - 12], [bx + 48, by + 16], [bx - 40, by + 16]], '#8a4b2a');
    c.fillStyle = '#a9713f'; c.fillRect(bx - 62, by - 16, 130, 7);
    circ(c, bx - 22, by - 2, 6, '#f4efe4'); circ(c, bx + 8, by - 2, 6, '#f4efe4'); circ(c, bx + 36, by - 2, 6, '#f4efe4');
    ell(c, bx, by + 24, 66, 6, 'rgba(255,255,255,0.25)');
    // little rowboat
    poly(c, [[286, 386], [348, 386], [334, 404], [298, 404]], '#2a7f9e');
    line(c, 312, 384, 340, 366, '#8a5a34', 3.4);
    circ(c, 306, 378, 7, '#e8b64c');
    // pier + cottages
    c.fillStyle = '#9a6a3c'; c.fillRect(0, 408, 420, 14);
    for (let x = 8; x < 420; x += 34) { c.fillStyle = 'rgba(70,42,18,0.5)'; c.fillRect(x, 408, 3, 14); }
    for (const x of [30, 130, 240, 360]) { c.fillStyle = '#6e4a26'; c.fillRect(x, 420, 10, 32); }
    const cottage = (x, wall, roof) => {
      rr(c, x, 344, 86, 66, 3); c.fillStyle = wall; c.fill();
      poly(c, [[x - 8, 348], [x + 94, 348], [x + 43, 312]], roof);
      rr(c, x + 60, 322, 12, 24, 2); c.fillStyle = '#8a5a4a'; c.fill();
    };
    cottage(300, '#fdf0d5', '#c1502e');
    windowLit(c, 326, 376, 20, 24, false);
    windowLit(c, 368, 376, 20, 24, v === 1);
    rr(c, 342, 382, 18, 28, 8); c.fillStyle = '#5b3a29'; c.fill();
    cottage(196, '#d9edf2', '#2a7f9e');
    windowLit(c, 222, 376, 20, 24, false);
    windowLit(c, 260, 376, 20, 24, false);
    // bunting over the pier
    line(c, 196, 318, 392, 318, 'rgba(60,40,30,0.6)', 1.6);
    const cols = ['#e76f51', '#e8b64c', '#2a9d8f', '#4a90c4', '#e88bb0'];
    for (let i = 0; i < 12; i++) {
      const x = 202 + i * 16, sag = Math.sin(i / 11 * Math.PI) * 12;
      poly(c, [[x, 318 + sag], [x + 12, 318 + sag + 1], [x + 6, 332 + sag]], cols[i % 5]);
    }
    // crates & barrels on the pier
    crate(c, 44, 408, 1); crate(c, 44, 378, .82, '#c08a4e'); crate(c, 118, 408, .9);
    barrel(c, 150, 408, .95);
    if (v === 0) barrel(c, 84, 408, 1);
    circ(c, 44, 356, 9, '#e76f51'); circ(c, 60, 360, 8, '#e8b64c'); circ(c, 30, 362, 7, '#f2a65a');
    // buoy
    ell(c, 516, 414, 26, 5, 'rgba(255,255,255,0.3)');
    poly(c, [[502, 408], [530, 408], [524, 382], [508, 382]], v === 1 ? '#2a9d5f' : '#d94f3d');
    c.fillStyle = '#fdf6e3'; c.fillRect(505, 394, 22, 6);
    circ(c, 516, 376, 5, '#33455e');
    // cat asleep on a crate
    ell(c, 118, 372, 17, 8, '#4a4a5a'); circ(c, 132, 366, 8, '#4a4a5a');
    poly(c, [[127, 360], [130, 352], [134, 360]], '#4a4a5a');
    poly(c, [[134, 360], [138, 353], [140, 361]], '#4a4a5a');
    c.beginPath(); c.arc(102, 368, 9, .4, 2.4); c.strokeStyle = '#4a4a5a'; c.lineWidth = 4; c.stroke();
  },
};

export const market = {
  id: 'market', name: 'Lantern Market', sub: 'Dusk stalls under a string of lights', time: 170,
  diffs: [
    { x: 112, y: 96, r: 34, label: 'a lantern changed colour' },
    { x: 452, y: 66, r: 30, label: 'the moon is fuller' },
    { x: 280, y: 150, r: 34, label: 'the sign shows a star' },
    { x: 128, y: 252, r: 38, label: 'the awning lost a stripe' },
    { x: 430, y: 252, r: 34, label: 'a jar lid is missing' },
    { x: 245, y: 320, r: 34, label: 'one melon vanished' },
    { x: 492, y: 392, r: 36, label: 'the cat woke up' },
    { x: 70, y: 360, r: 32, label: 'the teapot stopped steaming' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, PH, [[0, '#2b2350'], [.6, '#5a3a6e'], [1, '#8a4a5e']]);
    c.fillRect(0, 0, PW, PH);
    const r = rng(7);
    for (let i = 0; i < 70; i++) { const x = r() * PW, y = r() * 190; circ(c, x, y, .8 + r() * 1.4, `rgba(255,244,214,${.35 + r() * .6})`); }
    // moon
    glow(c, 452, 66, 58, 'rgba(255,240,200,0.4)');
    circ(c, 452, 66, 24, '#fdf0c8');
    if (v === 0) circ(c, 464, 58, 21, '#332a5c');
    else { circ(c, 444, 60, 4, '#e8d5a0'); circ(c, 460, 76, 3, '#e8d5a0'); }
    // rooftops silhouette
    poly(c, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#241d42');
    poly(c, [[400, 210], [400, 142], [480, 108], [560, 142], [560, 210]], '#241d42');
    poly(c, [[170, 210], [170, 164], [280, 128], [390, 164], [390, 210]], '#2e2450');
    windowLit(c, 70, 176, 16, 20, true, '#1a1430');
    windowLit(c, 480, 172, 16, 20, true, '#1a1430');
    windowLit(c, 230, 182, 14, 18, false, '#1a1430');
    windowLit(c, 332, 182, 14, 18, true, '#1a1430');
    // lantern strings
    const string = (x0, x1, y, sag, cols, special) => {
      c.beginPath(); c.moveTo(x0, y);
      c.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y);
      c.strokeStyle = 'rgba(20,14,40,0.8)'; c.lineWidth = 2; c.stroke();
      const n = 7;
      for (let i = 0; i < n; i++) {
        const t = (i + .5) / n;
        const x = x0 + (x1 - x0) * t, yy = y + sag * 2 * t * (1 - t) * 2 + 16;
        const col = special && i === special.i ? special.col : cols[i % cols.length];
        line(c, x, yy - 16, x, yy - 8, 'rgba(20,14,40,0.8)', 1.6);
        lantern(c, x, yy + 6, 13, col);
      }
    };
    string(8, 300, 56, 20, ['#ff9e5e', '#ffd166', '#ff7b7b', '#ffb3c7'], { i: 2, col: v === 1 ? '#7bd8c9' : '#ff7b7b' });
    string(260, 552, 96, 18, ['#ffd166', '#ff9e5e', '#c3a6ff', '#ff7b7b'], null);
    string(30, 530, 196, 14, ['#ffb3c7', '#ffd166', '#7bd8c9'], null);
    // ground
    c.fillStyle = grad(c, 0, 372, 0, PH, [[0, '#4a3358'], [1, '#2e2140']]);
    c.fillRect(0, 372, PW, PH - 372);
    const r2 = rng(19);
    for (let i = 0; i < 46; i++) ell(c, r2() * PW, 382 + r2() * 62, 14 + r2() * 20, 4.5, 'rgba(255,214,170,0.07)');
    // central sign arch
    rr(c, 196, 128, 168, 46, 10); c.fillStyle = '#3a2a1e'; c.fill();
    rr(c, 202, 134, 156, 34, 7); c.fillStyle = '#6e4a26'; c.fill();
    if (v === 1) {
      poly(c, [[280, 138], [285, 148], [296, 149], [287, 156], [290, 167], [280, 160], [270, 167], [273, 156], [264, 149], [275, 148]], '#ffd166');
    } else {
      circ(c, 280, 151, 13, '#ffd166'); circ(c, 286, 146, 11, '#6e4a26');
    }
    text(c, 'NIGHT', 232, 152, 15, '#ffe9bd');
    text(c, 'MARKET', 330, 152, 15, '#ffe9bd');
    line(c, 216, 128, 216, 104, '#241d42', 4); line(c, 344, 128, 344, 104, '#241d42', 4);
    // left stall
    const stall = (x, awnA, awnB, stripeSkip) => {
      rr(c, x, 286, 168, 88, 4); c.fillStyle = '#5b3a4a'; c.fill();
      rr(c, x, 286, 168, 16, 4); c.fillStyle = '#8a5a34'; c.fill();
      line(c, x + 8, 286, x + 8, 232, '#4a3226', 5); line(c, x + 160, 286, x + 160, 232, '#4a3226', 5);
      for (let i = 0; i < 8; i++) {
        const sx = x - 6 + i * 22.5;
        c.fillStyle = (stripeSkip && i === 3) ? awnA : (i % 2 ? awnB : awnA);
        poly(c, [[sx, 232], [sx + 22.5, 232], [sx + 19, 258], [sx + 3.5, 258]], c.fillStyle);
        circ(c, sx + 11.25, 258, 6, c.fillStyle);
      }
    };
    stall(44, '#d94f3d', '#fdf0d5', v === 1);
    stall(348, '#2a7f9e', '#fdf0d5', false);
    // stall counter detail: planks, hanging pouches, bowls, price tags
    for (const sx of [44, 348]) {
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(30,16,34,0.35)'; c.fillRect(sx + 6, 312 + i * 16, 156, 3); }
      for (let i = 0; i < 5; i++) {
        const px2 = sx + 24 + i * 30;
        line(c, px2, 302, px2, 316, 'rgba(255,233,189,0.6)', 1.6);
        ell(c, px2, 326, 10, 12, ['#e8b64c', '#7bd8c9', '#f28bb4', '#ff9e5e', '#c3a6ff'][i]);
        circ(c, px2, 314, 3.4, '#5b3a29');
      }
      for (let i = 0; i < 3; i++) {
        ell(c, sx + 36 + i * 48, 362, 17, 7, '#fdf0d5');
        ell(c, sx + 36 + i * 48, 358, 13, 5, ['#c94f6d', '#f2a65a', '#7bd8c9'][i]);
      }
    }
    // left stall goods: fruit pyramids + teapot
    const fruit = (x, y, col) => { circ(c, x, y, 10, col); circ(c, x - 13, y + 2, 9, col); circ(c, x + 13, y + 2, 9, col); circ(c, x - 6, y - 11, 9, col); circ(c, x + 7, y - 11, 9, col); circ(c, x, y - 21, 8, col); };
    fruit(92, 272, '#f28c3c'); fruit(152, 272, '#c94f6d');
    ell(c, 92, 246, 5, 3, '#3d7a4a', -.6); ell(c, 152, 246, 5, 3, '#3d7a4a', .6);
    // teapot on a little stove, bottom left
    rr(c, 44, 404, 54, 30, 4); c.fillStyle = '#3a2f4a'; c.fill();
    glow(c, 70, 414, 26, 'rgba(255,150,80,0.35)');
    ell(c, 70, 392, 20, 14, '#2a9d8f');
    poly(c, [[50, 388], [34, 380], [50, 398]], '#2a9d8f');
    c.beginPath(); c.arc(92, 390, 10, -1.2, 1.2); c.strokeStyle = '#2a9d8f'; c.lineWidth = 4; c.stroke();
    circ(c, 70, 376, 5, '#e8b64c');
    if (v === 0) {
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.6; c.lineCap = 'round';
      for (const dx of [-8, 2]) {
        c.beginPath(); c.moveTo(70 + dx, 366);
        c.bezierCurveTo(62 + dx, 354, 78 + dx, 348, 70 + dx, 336); c.stroke();
      }
    }
    // centre melon cart
    rr(c, 196, 356, 150, 14, 4); c.fillStyle = '#8a5a34'; c.fill();
    circ(c, 222, 384, 15, '#4a3226'); circ(c, 222, 384, 6, '#c9a06a');
    circ(c, 322, 384, 15, '#4a3226'); circ(c, 322, 384, 6, '#c9a06a');
    line(c, 196, 362, 172, 384, '#8a5a34', 5);
    const melon = (x, y) => {
      ell(c, x, y, 21, 16, '#3d8a4f');
      c.strokeStyle = 'rgba(20,70,35,0.55)'; c.lineWidth = 2.4;
      for (const f of [-.5, 0, .5]) { c.beginPath(); c.ellipse(x + f * 16, y, 7, 15, 0, 0, Math.PI * 2); c.stroke(); }
    };
    melon(222, 340); melon(268, 342); melon(314, 340);
    if (v === 0) melon(245, 320);
    melon(292, 320);
    // right stall jars
    const jar = (x, y, col, lid) => {
      rr(c, x - 15, y - 34, 30, 36, 8); c.fillStyle = col; c.fill();
      ell(c, x, y - 34, 15, 5, 'rgba(255,255,255,0.25)');
      if (lid) { ell(c, x, y - 38, 16, 6, '#e8b64c'); circ(c, x, y - 44, 4, '#c94f3d'); }
      circ(c, x - 5, y - 18, 4, 'rgba(255,255,255,0.5)');
    };
    jar(386, 284, '#7bd8c9', true);
    jar(430, 284, '#ff9e5e', v === 0);
    jar(474, 284, '#c3a6ff', true);
    // hanging dried fish + scales on right stall
    line(c, 500, 258, 500, 282, '#c9a06a', 2);
    ell(c, 500, 296, 7, 15, '#d9c9a8'); poly(c, [[494, 308], [506, 308], [500, 320]], '#d9c9a8');
    circ(c, 497, 288, 2, '#33455e');
    // cat bottom right
    if (v === 0) {
      ell(c, 492, 404, 26, 13, '#2e2e3e'); circ(c, 516, 396, 12, '#2e2e3e');
      poly(c, [[508, 388], [511, 378], [516, 387]], '#2e2e3e');
      poly(c, [[518, 387], [523, 378], [525, 388]], '#2e2e3e');
      line(c, 510, 397, 516, 397, '#e8b64c', 2);
      c.beginPath(); c.arc(466, 398, 12, .3, 2.6); c.strokeStyle = '#2e2e3e'; c.lineWidth = 5; c.stroke();
      text(c, 'z', 534, 376, 15, 'rgba(255,240,214,0.8)');
      text(c, 'z', 544, 362, 11, 'rgba(255,240,214,0.55)');
    } else {
      ell(c, 492, 398, 17, 20, '#2e2e3e'); circ(c, 492, 372, 14, '#2e2e3e');
      poly(c, [[482, 362], [485, 350], [491, 361]], '#2e2e3e');
      poly(c, [[494, 361], [500, 350], [503, 362]], '#2e2e3e');
      circ(c, 487, 372, 2.6, '#ffd166'); circ(c, 498, 372, 2.6, '#ffd166');
      ell(c, 492, 416, 20, 6, '#2e2e3e');
      c.beginPath(); c.arc(516, 402, 14, -.6, 1.8); c.strokeStyle = '#2e2e3e'; c.lineWidth = 5; c.stroke();
    }
    // paper fan + coins on the ground
    poly(c, [[150, 424], [176, 398], [196, 420]], '#ffb3c7');
    circ(c, 150, 424, 4, '#e8b64c');
    circ(c, 356, 428, 7, '#e8b64c'); circ(c, 372, 432, 6, '#d9a03c');
  },
};

export const garden = {
  id: 'garden', name: 'Tea Garden', sub: 'Koi, blossom and a red bridge', time: 170,
  diffs: [
    { x: 452, y: 96, r: 36, label: 'the pagoda bell is gone' },
    { x: 118, y: 110, r: 38, label: 'a blossom cluster bloomed' },
    { x: 300, y: 196, r: 30, label: 'a dragonfly arrived' },
    { x: 168, y: 258, r: 34, label: 'the parasol changed colour' },
    { x: 408, y: 344, r: 32, label: 'the stone lantern is lit' },
    { x: 238, y: 392, r: 36, label: 'a koi changed colour' },
    { x: 478, y: 404, r: 32, label: 'a frog is sitting there' },
    { x: 84, y: 410, r: 30, label: 'a lily flower opened' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, PH, [[0, '#bfe8d8'], [.55, '#e6f4d8'], [1, '#cfe8c0']]);
    c.fillRect(0, 0, PW, PH);
    glow(c, 510, 54, 90, 'rgba(255,240,180,0.6)');
    circ(c, 510, 54, 24, '#fff3c4');
    cloud(c, 250, 58, .75, 'rgba(255,255,255,0.9)');
    cloud(c, 60, 44, .55, 'rgba(255,255,255,0.8)');
    // distant hills + bamboo
    poly(c, [[0, 220], [110, 150], [240, 200], [380, 142], [560, 196], [560, 260], [0, 260]], '#8fc49a');
    const bamboo = (x, h) => {
      c.fillStyle = '#4a8a5a'; c.fillRect(x, 260 - h, 7, h);
      c.fillStyle = 'rgba(30,80,45,0.6)';
      for (let y = 260 - h + 26; y < 258; y += 30) c.fillRect(x, y, 7, 3);
      for (let i = 0; i < 5; i++) ell(c, x + (i % 2 ? 16 : -12), 262 - h + i * 22, 15, 4.5, '#5da86e', i % 2 ? .5 : -.5);
    };
    bamboo(24, 150); bamboo(44, 118); bamboo(528, 140); bamboo(508, 104);
    // pagoda right
    const px = 452;
    rr(c, px - 34, 236, 68, 74, 3); c.fillStyle = '#f2e4c8'; c.fill();
    rr(c, px - 26, 168, 52, 70, 3); c.fillStyle = '#f7ecd4'; c.fill();
    rr(c, px - 18, 116, 36, 54, 3); c.fillStyle = '#f2e4c8'; c.fill();
    const roof = (y, w) => {
      poly(c, [[px - w / 2, y], [px + w / 2, y], [px + w / 2 - 16, y - 20], [px - w / 2 + 16, y - 20]], '#3a5a6e');
      poly(c, [[px - w / 2, y], [px - w / 2 + 14, y - 8], [px - w / 2 + 16, y - 20]], '#3a5a6e');
      poly(c, [[px + w / 2, y], [px + w / 2 - 14, y - 8], [px + w / 2 - 16, y - 20]], '#3a5a6e');
    };
    roof(240, 104); roof(172, 84); roof(120, 62);
    line(c, px, 100, px, 78, '#8a5a34', 3.4);
    if (v === 0) { circ(c, px, 92, 8, '#e8b64c'); ell(c, px, 100, 9, 4, '#d9a03c'); }
    windowLit(c, px, 142, 18, 24, false, '#5b3a29');
    windowLit(c, px, 202, 20, 26, true, '#5b3a29');
    rr(c, px - 13, 272, 26, 38, 10); c.fillStyle = '#8a4b2a'; c.fill();
    // cherry tree left
    c.beginPath(); c.moveTo(104, 300); c.quadraticCurveTo(96, 220, 118, 168);
    c.strokeStyle = '#5b3a2e'; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    c.beginPath(); c.moveTo(112, 210); c.quadraticCurveTo(70, 176, 44, 150);
    c.lineWidth = 8; c.stroke();
    c.beginPath(); c.moveTo(116, 190); c.quadraticCurveTo(160, 160, 196, 148);
    c.lineWidth = 8; c.stroke();
    const blossom = (x, y, r, col) => {
      const rr2 = rng(x * 3 + y);
      for (let i = 0; i < 16; i++) {
        const a = rr2() * Math.PI * 2, d = rr2() * r;
        circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .72, 9 + rr2() * 10, col);
      }
    };
    blossom(70, 138, 44, '#f7c8d8'); blossom(150, 118, 48, '#f9d3e0');
    blossom(196, 152, 34, '#f4b8cc'); blossom(104, 168, 36, '#fbe0ea');
    if (v === 1) blossom(118, 104, 30, '#f28bb4');
    const r = rng(31);
    for (let i = 0; i < 26; i++) ell(c, 40 + r() * 220, 196 + r() * 130, 4.5, 3, 'rgba(247,180,205,0.8)', r() * 3);
    // lawn + stepping stones
    c.fillStyle = grad(c, 0, 296, 0, PH, [[0, '#7fbf7a'], [1, '#4a8a52']]);
    c.fillRect(0, 296, PW, PH - 296);
    for (let i = 0; i < 5; i++) ell(c, 330 + i * 26, 330 + i * 24, 17, 7, '#b8c4b0');
    // pond
    ell(c, 230, 398, 218, 52, '#7fc8c0');
    ell(c, 230, 394, 204, 46, '#9adcd2');
    const r3 = rng(53);
    for (let i = 0; i < 30; i++) {
      c.fillStyle = `rgba(255,255,255,${.12 + r3() * .2})`;
      rr(c, 40 + r3() * 380, 362 + r3() * 66, 10 + r3() * 20, 2.4, 1.2); c.fill();
    }
    // red bridge over pond right side
    c.beginPath(); c.arc(392, 392, 74, Math.PI * 1.12, Math.PI * 1.88);
    c.strokeStyle = '#c1502e'; c.lineWidth = 13; c.stroke();
    c.beginPath(); c.arc(392, 380, 74, Math.PI * 1.12, Math.PI * 1.88);
    c.strokeStyle = '#d96a44'; c.lineWidth = 5; c.stroke();
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.16 + i * .115);
      const x = 392 + Math.cos(a) * 74, y = 392 + Math.sin(a) * 74;
      line(c, x, y - 4, x, y - 22, '#a83e22', 4);
      circ(c, x, y - 24, 3.6, '#e8b64c');
    }
    // koi
    const koi = (x, y, col, flip) => {
      ell(c, x, y, 24, 9, col, flip ? .25 : -.2);
      poly(c, flip ? [[x - 22, y - 4], [x - 36, y - 12], [x - 34, y + 8]] : [[x + 22, y - 4], [x + 36, y - 12], [x + 34, y + 8]], col);
      circ(c, x + (flip ? 14 : -14), y - 2, 2.4, '#223');
      circ(c, x + (flip ? -4 : 4), y + 1, 5, 'rgba(255,255,255,0.55)');
    };
    koi(238, 392, v === 1 ? '#f2f2f2' : '#f28c3c', false);
    koi(140, 416, '#e85d75', true);
    koi(322, 418, '#fdf6e3', false);
    // lily pads
    const lily = (x, y, flower) => {
      ell(c, x, y, 21, 9, '#3d8a5a');
      poly(c, [[x, y], [x + 20, y - 4], [x + 18, y + 5]], '#9adcd2');
      if (flower) {
        for (let i = 0; i < 5; i++) ell(c, x + Math.cos(i * 1.26) * 7, y - 6 + Math.sin(i * 1.26) * 3, 6, 4, '#f7a8c4', i);
        circ(c, x, y - 6, 3.4, '#ffd166');
      }
    };
    lily(84, 410, v === 1); lily(368, 384, true); lily(196, 366, false);
    // tea table + parasol left-centre
    line(c, 168, 330, 168, 262, '#5b3a29', 4);
    poly(c, [[104, 268], [232, 268], [196, 236], [140, 236]], v === 1 ? '#2a9d8f' : '#e85d75');
    poly(c, [[140, 236], [196, 236], [168, 222]], v === 1 ? '#238276' : '#d94f6d');
    circ(c, 168, 220, 4, '#e8b64c');
    rr(c, 128, 322, 84, 9, 3); c.fillStyle = '#8a5a34'; c.fill();
    line(c, 140, 331, 136, 356, '#6e4a26', 5); line(c, 200, 331, 204, 356, '#6e4a26', 5);
    ell(c, 156, 314, 13, 9, '#fdf6e3'); circ(c, 156, 304, 3.6, '#c1502e');
    rr(c, 182, 308, 16, 12, 3); c.fillStyle = '#7fc8c0'; c.fill();
    rr(c, 204, 310, 13, 10, 3); c.fillStyle = '#f7c8d8'; c.fill();
    // stone lantern
    rr(c, 398, 356, 20, 34, 3); c.fillStyle = '#9aa5a0'; c.fill();
    rr(c, 392, 330, 32, 28, 4); c.fillStyle = '#aeb8b2'; c.fill();
    if (v === 1) { glow(c, 408, 344, 40, 'rgba(255,214,130,0.7)'); circ(c, 408, 344, 9, '#ffe9a8'); }
    else circ(c, 408, 344, 8, '#5a6a66');
    poly(c, [[386, 332], [430, 332], [408, 312]], '#8a9690');
    circ(c, 408, 308, 5, '#8a9690');
    rr(c, 390, 388, 36, 9, 3); c.fillStyle = '#8a9690'; c.fill();
    // dragonfly
    if (v === 1) {
      ell(c, 288, 188, 17, 5, 'rgba(190,230,255,0.75)', -.5);
      ell(c, 312, 188, 17, 5, 'rgba(190,230,255,0.75)', .5);
      line(c, 300, 182, 300, 214, '#2a7f9e', 4.4);
      circ(c, 300, 180, 5.5, '#2a9d8f');
      circ(c, 296, 178, 2.2, '#223'); circ(c, 304, 178, 2.2, '#223');
    } else bird(c, 300, 196, .85, '#4a7186');
    // frog on a rock / plain rock
    ell(c, 478, 416, 34, 13, '#9aa5a0'); ell(c, 478, 408, 26, 10, '#aeb8b2');
    if (v === 1) {
      ell(c, 478, 396, 17, 12, '#5da86e');
      circ(c, 468, 384, 6.5, '#5da86e'); circ(c, 488, 384, 6.5, '#5da86e');
      circ(c, 468, 383, 3, '#fff'); circ(c, 488, 383, 3, '#fff');
      circ(c, 468, 383, 1.7, '#223'); circ(c, 488, 383, 1.7, '#223');
      ell(c, 478, 402, 10, 6, '#d8f0c8');
      c.beginPath(); c.arc(478, 394, 8, .3, Math.PI - .3); c.strokeStyle = '#2e5a3a'; c.lineWidth = 2; c.stroke();
    }
    // grass tufts + flowers
    const r4 = rng(97);
    for (let i = 0; i < 40; i++) {
      const x = r4() * PW, y = 308 + r4() * 130;
      if (y > 350 && x < 440) continue;
      line(c, x, y, x - 3, y - 9, '#3d7a4a', 2); line(c, x, y, x + 3, y - 10, '#3d7a4a', 2);
      if (r4() > .72) circ(c, x, y - 11, 3, ['#f7a8c4', '#ffd166', '#fff'][i % 3]);
    }
  },
};
