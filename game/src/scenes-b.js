// scenes-b.js — last three pictures of the Mirror Tour (see scenes-a.js).
import { PW, PH, rr, circ, ell, poly, line, grad, glow, rng, cloud, bird, star4, pine, windowLit, text } from './art.js';

export const observatory = {
  id: 'observatory', name: 'Night Observatory', sub: 'Charts, brass and a patient owl', time: 190,
  diffs: [
    { x: 96, y: 78, r: 36, label: 'the moon waxed full' },
    { x: 330, y: 70, r: 34, label: 'a comet appeared' },
    { x: 445, y: 185, r: 50, label: 'the telescope swung round' },
    { x: 150, y: 238, r: 34, label: 'the owl opened its eyes' },
    { x: 292, y: 277, r: 32, label: 'a book changed colour' },
    { x: 428, y: 330, r: 36, label: 'the globe shows another sea' },
    { x: 96, y: 360, r: 32, label: 'the candle went out' },
    { x: 252, y: 396, r: 34, label: 'the cat found a star' },
    { x: 500, y: 380, r: 30, label: 'a plant sprouted a flower' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, PH, [[0, '#141b3d'], [.7, '#26305e'], [1, '#3a3a6e']]);
    c.fillRect(0, 0, PW, PH);
    const r = rng(123);
    for (let i = 0; i < 130; i++) {
      const x = r() * PW, y = r() * 300;
      circ(c, x, y, .7 + r() * 1.6, `rgba(255,248,220,${.3 + r() * .7})`);
    }
    star4(c, 210, 60, 8, '#fff3c4'); star4(c, 520, 44, 7, '#fff3c4'); star4(c, 408, 120, 6, '#ffe9a8');
    // constellation
    const cons = [[196, 140], [232, 118], [268, 132], [296, 104], [330, 122]];
    for (let i = 0; i < cons.length - 1; i++) line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(180,210,255,0.45)', 1.4);
    for (const [x, y] of cons) circ(c, x, y, 3.2, '#dbeafe');
    // moon
    glow(c, 96, 78, 72, 'rgba(255,240,200,0.45)');
    circ(c, 96, 78, 30, '#fdf0c8');
    if (v === 0) circ(c, 112, 68, 26, '#1a2148');
    else { circ(c, 86, 68, 5, '#e8d5a0'); circ(c, 106, 90, 4, '#e8d5a0'); circ(c, 98, 58, 3, '#e8d5a0'); }
    // comet
    if (v === 1) {
      const g = c.createLinearGradient(330, 70, 250, 34);
      g.addColorStop(0, 'rgba(190,240,255,0.9)'); g.addColorStop(1, 'rgba(190,240,255,0)');
      c.fillStyle = g;
      poly(c, [[330, 62], [248, 26], [262, 48], [330, 80]], g);
      glow(c, 330, 70, 30, 'rgba(190,240,255,0.8)');
      circ(c, 330, 70, 8, '#eafcff');
    } else star4(c, 330, 70, 7, '#dbeafe');
    // hill + pines
    poly(c, [[0, 452], [0, 356], [150, 322], [340, 344], [560, 318], [560, 452]], '#1c2b3a');
    pine(c, 36, 392, 1.15, '#14301f', '#1e4d3a'); pine(c, 70, 402, .9, '#14301f', '#1e4d3a');
    pine(c, 532, 384, 1.05, '#14301f', '#1e4d3a');
    // observatory tower + dome
    rr(c, 386, 236, 118, 150, 6); c.fillStyle = '#4a4668'; c.fill();
    rr(c, 386, 236, 118, 16, 6); c.fillStyle = '#5d5884'; c.fill();
    c.beginPath(); c.arc(445, 238, 64, Math.PI, 0); c.closePath();
    c.fillStyle = '#8a94b8'; c.fill();
    c.beginPath(); c.arc(445, 238, 64, Math.PI, 0);
    c.strokeStyle = 'rgba(40,44,80,0.5)'; c.lineWidth = 2; c.stroke();
    for (const dx of [-42, -20, 0, 20, 42]) {
      c.beginPath(); c.moveTo(445 + dx, 238);
      c.quadraticCurveTo(445 + dx * .8, 196, 445, 176);
      c.strokeStyle = 'rgba(40,44,80,0.35)'; c.stroke();
    }
    // dome slit + telescope
    if (v === 0) {
      poly(c, [[452, 238], [478, 238], [500, 168], [482, 158]], '#141b3d');
      c.save(); c.translate(470, 190); c.rotate(-.62);
      rr(c, -14, -11, 96, 22, 9); c.fillStyle = '#c9a03c'; c.fill();
      rr(c, 66, -14, 18, 28, 4); c.fillStyle = '#8a6a24'; c.fill();
      circ(c, 84, 0, 9, '#bfe8ff');
      rr(c, -26, -6, 14, 12, 3); c.fillStyle = '#5d5884'; c.fill();
      c.restore();
    } else {
      poly(c, [[412, 238], [438, 238], [392, 168], [410, 158]], '#141b3d');
      c.save(); c.translate(420, 190); c.rotate(-2.52);
      rr(c, -14, -11, 96, 22, 9); c.fillStyle = '#c9a03c'; c.fill();
      rr(c, 66, -14, 18, 28, 4); c.fillStyle = '#8a6a24'; c.fill();
      circ(c, 84, 0, 9, '#bfe8ff');
      rr(c, -26, -6, 14, 12, 3); c.fillStyle = '#5d5884'; c.fill();
      c.restore();
    }
    windowLit(c, 418, 286, 22, 28, true, '#2e2a4a');
    windowLit(c, 472, 286, 22, 28, false, '#2e2a4a');
    rr(c, 434, 338, 24, 48, 11); c.fillStyle = '#2e2a4a'; c.fill();
    circ(c, 452, 364, 3, '#e8b64c');
    // cottage study left: roof, window, owl on perch
    rr(c, 96, 262, 210, 124, 5); c.fillStyle = '#5d4a68'; c.fill();
    poly(c, [[82, 266], [320, 266], [282, 218], [120, 218]], '#3a2f4e');
    rr(c, 258, 196, 20, 38, 3); c.fillStyle = '#6e5a72'; c.fill();
    ell(c, 268, 186, 12, 7, 'rgba(220,220,240,0.5)');
    ell(c, 278, 170, 16, 9, 'rgba(220,220,240,0.35)');
    windowLit(c, 150, 320, 44, 54, true, '#2e2a4a');
    windowLit(c, 252, 320, 40, 54, true, '#2e2a4a');
    // star chart pinned between windows
    rr(c, 188, 292, 34, 44, 2); c.fillStyle = '#f2e8ce'; c.fill();
    circ(c, 198, 306, 2.4, '#3a4a8a'); circ(c, 212, 316, 2, '#3a4a8a'); circ(c, 202, 328, 2.2, '#3a4a8a');
    line(c, 198, 306, 212, 316, 'rgba(58,74,138,0.6)', 1.2);
    line(c, 212, 316, 202, 328, 'rgba(58,74,138,0.6)', 1.2);
    // owl on the roof ridge
    const ox = 150, oy = 238;
    line(c, ox - 30, oy + 22, ox + 34, oy + 22, '#4a3226', 5);
    ell(c, ox, oy, 19, 24, '#8a6a4a');
    ell(c, ox, oy + 8, 12, 15, '#e8d8b8');
    circ(c, ox - 8, oy - 12, 9, '#e8d8b8'); circ(c, ox + 8, oy - 12, 9, '#e8d8b8');
    if (v === 1) {
      circ(c, ox - 8, oy - 12, 4.6, '#223'); circ(c, ox + 8, oy - 12, 4.6, '#223');
      circ(c, ox - 9.5, oy - 13.5, 1.5, '#fff'); circ(c, ox + 6.5, oy - 13.5, 1.5, '#fff');
    } else {
      c.beginPath(); c.arc(ox - 8, oy - 13, 5, .2, Math.PI - .2); c.strokeStyle = '#4a3226'; c.lineWidth = 2.2; c.stroke();
      c.beginPath(); c.arc(ox + 8, oy - 13, 5, .2, Math.PI - .2); c.stroke();
    }
    poly(c, [[ox - 4, oy - 6], [ox + 4, oy - 6], [ox, oy]], '#e8a03c');
    poly(c, [[ox - 16, oy - 22], [ox - 12, oy - 32], [ox - 6, oy - 23]], '#8a6a4a');
    poly(c, [[ox + 16, oy - 22], [ox + 12, oy - 32], [ox + 6, oy - 23]], '#8a6a4a');
    ell(c, ox - 18, oy + 2, 7, 16, '#75573c', .25); ell(c, ox + 18, oy + 2, 7, 16, '#75573c', -.25);
    // bookshelf stack by the door (drawn on the lawn table)
    rr(c, 262, 300, 76, 8, 3); c.fillStyle = '#4a3226'; c.fill();
    line(c, 272, 308, 268, 340, '#4a3226', 5); line(c, 328, 308, 332, 340, '#4a3226', 5);
    const book = (x, h, col) => { rr(c, x, 300 - h, 15, h, 2); c.fillStyle = col; c.fill(); c.fillStyle = 'rgba(255,240,200,0.7)'; c.fillRect(x + 2, 300 - h + 6, 11, 3); };
    book(268, 40, '#c1502e'); book(285, 46, v === 1 ? '#2a9d8f' : '#7a4a9e'); book(302, 38, '#2a6ea8'); book(317, 44, '#e8b64c');
    // globe on a stand
    line(c, 428, 372, 428, 348, '#8a6a24', 5);
    ell(c, 428, 378, 24, 6, '#5d5884');
    circ(c, 428, 330, 27, '#3a7ab8');
    if (v === 0) {
      ell(c, 418, 320, 13, 9, '#5da86e', -.4); ell(c, 440, 340, 10, 7, '#5da86e', .4); ell(c, 436, 316, 7, 5, '#7fbf7a');
    } else {
      ell(c, 442, 322, 12, 10, '#e8c98a', .3); ell(c, 414, 342, 9, 6, '#e8c98a', -.3); ell(c, 420, 314, 6, 5, '#f2dca8');
    }
    c.beginPath(); c.arc(428, 330, 30, -.4, 2.2); c.strokeStyle = '#c9a03c'; c.lineWidth = 3; c.stroke();
    // candle lantern on a crate, bottom left
    rr(c, 66, 398, 60, 34, 4); c.fillStyle = '#5b4632'; c.fill();
    c.strokeStyle = 'rgba(30,20,12,0.5)'; c.lineWidth = 2; c.strokeRect(66, 398, 60, 34);
    rr(c, 88, 366, 16, 32, 3); c.fillStyle = '#f2e8ce'; c.fill();
    ell(c, 96, 366, 8, 3.4, '#e8d8b0');
    if (v === 0) {
      glow(c, 96, 352, 34, 'rgba(255,190,90,0.65)');
      ell(c, 96, 354, 5.5, 10, '#ffb84d'); ell(c, 96, 357, 3, 6, '#ffe9a8');
    } else {
      c.beginPath(); c.moveTo(96, 362); c.bezierCurveTo(90, 350, 102, 346, 96, 334);
      c.strokeStyle = 'rgba(200,205,230,0.6)'; c.lineWidth = 2.4; c.stroke();
    }
    // cat with (or without) a fallen star
    ell(c, 252, 408, 26, 13, '#5a6488'); circ(c, 276, 400, 12, '#5a6488');
    poly(c, [[268, 392], [271, 382], [276, 391]], '#5a6488');
    poly(c, [[278, 391], [283, 382], [285, 392]], '#5a6488');
    circ(c, 272, 400, 2.4, '#ffd166'); circ(c, 281, 400, 2.4, '#ffd166');
    c.beginPath(); c.arc(226, 402, 12, .3, 2.6); c.strokeStyle = '#5a6488'; c.lineWidth = 5; c.stroke();
    if (v === 1) { glow(c, 252, 396, 26, 'rgba(255,230,150,0.8)'); star4(c, 252, 396, 11, '#ffe9a8'); }
    // potted plant bottom right
    poly(c, [[484, 404], [516, 404], [510, 434], [490, 434]], '#b85a3c');
    rr(c, 482, 396, 36, 10, 3); c.fillStyle = '#c96a48'; c.fill();
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * .42;
      ell(c, 500 + Math.cos(a) * 17, 392 + Math.sin(a) * 17, 13, 5, '#3d8a5a', a);
    }
    if (v === 1) {
      for (let i = 0; i < 5; i++) ell(c, 500 + Math.cos(i * 1.26) * 8, 368 + Math.sin(i * 1.26) * 5, 7, 5, '#f7a8c4', i);
      circ(c, 500, 368, 4, '#ffd166');
      line(c, 500, 374, 500, 392, '#3d8a5a', 3);
    }
    // path stones + fireflies
    ell(c, 446, 404, 20, 6, 'rgba(200,205,230,0.25)'); ell(c, 446, 428, 24, 7, 'rgba(200,205,230,0.2)');
    const r2 = rng(77);
    for (let i = 0; i < 14; i++) { const x = r2() * PW, y = 330 + r2() * 100; glow(c, x, y, 9, 'rgba(255,240,170,0.5)'); circ(c, x, y, 1.8, '#fff3b0'); }
  },
};

export const train = {
  id: 'train', name: 'Mountain Station', sub: 'The little train is almost ready', time: 180,
  diffs: [
    { x: 448, y: 92, r: 34, label: 'the station clock tells another time' },
    { x: 120, y: 84, r: 32, label: 'a flag flies on the peak' },
    { x: 262, y: 196, r: 34, label: 'the signal turned green' },
    { x: 150, y: 300, r: 38, label: 'a passenger is waving' },
    { x: 255, y: 300, r: 36, label: 'the carriage changed colour' },
    { x: 84, y: 404, r: 34, label: 'a suitcase is missing' },
    { x: 500, y: 396, r: 34, label: 'the snowman lost his hat' },
    { x: 452, y: 262, r: 30, label: 'steam puffs from the engine' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#a8d8f0'], [.7, '#dff2f8'], [1, '#fdf3d8']]);
    c.fillRect(0, 0, PW, PH);
    glow(c, 66, 62, 80, 'rgba(255,236,170,0.6)');
    circ(c, 66, 62, 26, '#ffdf8e');
    cloud(c, 300, 56, .8, 'rgba(255,255,255,0.95)');
    cloud(c, 500, 130, .6, 'rgba(255,255,255,0.85)');
    bird(c, 210, 96, .9, '#33566b'); bird(c, 244, 116, .7, '#33566b');
    // mountains
    poly(c, [[-20, 300], [120, 92], [270, 300]], '#7a94b8');
    poly(c, [[120, 92], [86, 150], [108, 142], [126, 158], [142, 140], [156, 152]], '#ffffff');
    poly(c, [[170, 300], [330, 128], [480, 300]], '#5d7ea6');
    poly(c, [[330, 128], [300, 176], [322, 166], [338, 182], [354, 164], [366, 178]], '#ffffff');
    poly(c, [[380, 300], [500, 168], [580, 300]], '#8aa8c4');
    poly(c, [[500, 168], [478, 204], [496, 196], [508, 210], [520, 196]], '#ffffff');
    if (v === 1) {
      line(c, 120, 92, 120, 62, '#5b3a29', 3);
      poly(c, [[120, 62], [146, 69], [120, 78]], '#d94f3d');
    }
    // pine slopes
    const r = rng(55);
    for (let i = 0; i < 16; i++) pine(c, 16 + r() * 528, 282 + r() * 26, .55 + r() * .5);
    // snow ground + platform
    c.fillStyle = grad(c, 0, 300, 0, PH, [[0, '#ffffff'], [1, '#dceaf4']]);
    c.fillRect(0, 300, PW, PH - 300);
    c.fillStyle = '#c9b8a0'; c.fillRect(0, 372, PW, 26);
    for (let x = 6; x < PW; x += 44) { c.fillStyle = 'rgba(110,88,60,0.4)'; c.fillRect(x, 372, 3, 26); }
    // tracks
    c.fillStyle = '#8a94a4'; c.fillRect(0, 344, PW, 5); c.fillRect(0, 362, PW, 5);
    for (let x = 4; x < PW; x += 30) { c.fillStyle = '#6e5638'; c.fillRect(x, 340, 16, 30); }
    c.fillStyle = '#aab6c4'; c.fillRect(0, 344, PW, 3); c.fillRect(0, 362, PW, 3);
    // station building right with clock
    rr(c, 396, 150, 140, 152, 5); c.fillStyle = '#f2e0c0'; c.fill();
    poly(c, [[384, 154], [548, 154], [516, 112], [416, 112]], '#8a4b3a');
    poly(c, [[384, 154], [548, 154], [540, 142], [392, 142]], '#ffffff');
    circ(c, 466, 196, 30, '#fdf6e3');
    c.beginPath(); c.arc(466, 196, 30, 0, Math.PI * 2); c.strokeStyle = '#5b3a29'; c.lineWidth = 5; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line(c, 466 + Math.cos(a) * 23, 196 + Math.sin(a) * 23, 466 + Math.cos(a) * 27, 196 + Math.sin(a) * 27, '#5b3a29', 2.4);
    }
    if (v === 0) { line(c, 466, 196, 466, 176, '#223', 4); line(c, 466, 196, 482, 204, '#223', 3.4); }
    else { line(c, 466, 196, 452, 184, '#223', 4); line(c, 466, 196, 466, 218, '#223', 3.4); }
    circ(c, 466, 196, 3.6, '#c1502e');
    // (clock diff centre is nudged in diffs list via label anchor below)
    windowLit(c, 424, 248, 24, 30, true, '#5b3a29');
    rr(c, 486, 262, 28, 40, 12); c.fillStyle = '#5b3a29'; c.fill();
    rr(c, 402, 158, 128, 20, 4); c.fillStyle = '#3a5a6e'; c.fill();
    text(c, 'PINEWOOD', 466, 168, 14, '#fdf6e3');
    // signal gantry
    line(c, 262, 340, 262, 216, '#44546a', 6);
    rr(c, 246, 176, 32, 46, 7); c.fillStyle = '#22344a'; c.fill();
    circ(c, 262, 190, 8, v === 1 ? '#5a2a2a' : '#ff5a4d');
    if (v === 0) glow(c, 262, 190, 20, 'rgba(255,90,77,0.55)');
    circ(c, 262, 210, 8, v === 1 ? '#4dd97a' : '#274a34');
    if (v === 1) glow(c, 262, 210, 20, 'rgba(77,217,122,0.55)');
    // train: two carriages + engine
    const carriage = (x, body, roof) => {
      rr(c, x, 272, 118, 58, 8); c.fillStyle = body; c.fill();
      rr(c, x - 4, 258, 126, 18, 8); c.fillStyle = roof; c.fill();
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(x - 4, 256, 126, 6);
      for (let i = 0; i < 3; i++) windowLit(c, x + 24 + i * 36, 298, 24, 26, true, 'rgba(40,30,30,0.85)');
      circ(c, x + 26, 340, 13, '#33455e'); circ(c, x + 26, 340, 5.5, '#aab6c4');
      circ(c, x + 92, 340, 13, '#33455e'); circ(c, x + 92, 340, 5.5, '#aab6c4');
    };
    carriage(58, '#2a7f9e', '#1d5a72');
    carriage(196, v === 1 ? '#7a4a9e' : '#c1502e', v === 1 ? '#5a3578' : '#96402a');
    if (v === 1) {
      // waving passenger in first carriage window
      circ(c, 150, 292, 9, '#f2c49b');
      poly(c, [[141, 284], [159, 284], [150, 274]], '#e8b64c');
      line(c, 157, 298, 170, 284, '#f2c49b', 5);
      circ(c, 171, 282, 4, '#f2c49b');
      circ(c, 147, 291, 1.6, '#223'); circ(c, 153, 291, 1.6, '#223');
    }
    // engine
    const ex = 330;
    rr(c, ex, 292, 96, 40, 8); c.fillStyle = '#2e5a4a'; c.fill();
    rr(c, ex + 62, 252, 40, 80, 6); c.fillStyle = '#35705a'; c.fill();
    rr(c, ex + 56, 242, 52, 14, 6); c.fillStyle = '#22344a'; c.fill();
    windowLit(c, ex + 82, 276, 24, 26, true, '#1d3a2e');
    rr(c, ex + 8, 258, 20, 38, 4); c.fillStyle = '#22344a'; c.fill();
    ell(c, ex + 18, 256, 15, 7, '#33455e');
    circ(c, ex + 44, 282, 11, '#e8b64c'); circ(c, ex + 44, 282, 6, '#c9a03c');
    poly(c, [[ex - 2, 332], [ex - 24, 352], [ex + 2, 352]], '#8a94a4');
    circ(c, ex + 30, 338, 16, '#c1502e'); circ(c, ex + 30, 338, 6, '#fdf6e3');
    circ(c, ex + 78, 338, 16, '#c1502e'); circ(c, ex + 78, 338, 6, '#fdf6e3');
    circ(c, ex + 2, 346, 9, '#33455e');
    if (v === 1) {
      ell(c, ex + 18, 232, 17, 12, 'rgba(255,255,255,0.95)');
      ell(c, ex + 4, 212, 22, 15, 'rgba(255,255,255,0.85)');
      ell(c, ex - 16, 190, 27, 18, 'rgba(255,255,255,0.7)');
      ell(c, ex - 40, 166, 32, 20, 'rgba(255,255,255,0.5)');
    }
    // luggage on platform
    const suitcase = (x, y, col) => {
      rr(c, x - 24, y - 32, 48, 32, 6); c.fillStyle = col; c.fill();
      c.fillStyle = 'rgba(60,40,20,0.55)'; c.fillRect(x - 24, y - 19, 48, 4);
      rr(c, x - 9, y - 40, 18, 9, 4); c.strokeStyle = '#5b3a29'; c.lineWidth = 3.4; c.stroke();
      circ(c, x + 12, y - 10, 5, '#fdf6e3');
    };
    suitcase(150, 430, '#c1502e');
    if (v === 0) suitcase(84, 430, '#2a7f9e');
    suitcase(84, 398, '#e8b64c');
    // bench + lamp
    rr(c, 238, 404, 84, 9, 3); c.fillStyle = '#8a5a34'; c.fill();
    rr(c, 238, 388, 84, 8, 3); c.fillStyle = '#9a6a3c'; c.fill();
    line(c, 250, 413, 246, 434, '#5b3a29', 5); line(c, 310, 413, 314, 434, '#5b3a29', 5);
    line(c, 368, 434, 368, 386, '#33455e', 5);
    glow(c, 368, 376, 30, 'rgba(255,220,140,0.55)');
    circ(c, 368, 376, 10, '#ffe9a8');
    poly(c, [[354, 370], [382, 370], [368, 356]], '#33455e');
    // snowman
    ell(c, 500, 428, 27, 8, 'rgba(160,190,220,0.5)');
    circ(c, 500, 410, 21, '#ffffff'); circ(c, 500, 380, 15, '#ffffff');
    circ(c, 495, 377, 2.2, '#223'); circ(c, 505, 377, 2.2, '#223');
    poly(c, [[500, 380], [516, 384], [500, 387]], '#f28c3c');
    circ(c, 500, 404, 2.6, '#33455e'); circ(c, 500, 414, 2.6, '#33455e');
    line(c, 482, 402, 462, 388, '#6e4a26', 3.6); line(c, 518, 402, 538, 386, '#6e4a26', 3.6);
    rr(c, 486, 390, 28, 8, 4); c.fillStyle = '#c1502e'; c.fill();
    if (v === 0) {
      rr(c, 484, 364, 32, 6, 3); c.fillStyle = '#22344a'; c.fill();
      rr(c, 490, 342, 20, 24, 3); c.fillStyle = '#22344a'; c.fill();
      c.fillStyle = '#c1502e'; c.fillRect(490, 358, 20, 6);
    }
    // falling snow
    const r2 = rng(88);
    for (let i = 0; i < 60; i++) circ(c, r2() * PW, r2() * PH, 1.4 + r2() * 2.2, 'rgba(255,255,255,0.85)');
  },
};
// clock centre fix: diff anchor must sit on the clock face
train.diffs[0].x = 466; train.diffs[0].y = 196;
train.diffs[7].x = 348; train.diffs[7].y = 222;

export const reef = {
  id: 'reef', name: 'Coral Reef', sub: 'A turtle leads the morning swim', time: 190,
  diffs: [
    { x: 205, y: 98, r: 38, label: 'the turtle wears a flower' },
    { x: 400, y: 96, r: 36, label: 'one fish left the school' },
    { x: 482, y: 220, r: 34, label: 'the seahorse turned pink' },
    { x: 96, y: 330, r: 36, label: 'the chest is open' },
    { x: 280, y: 330, r: 34, label: 'a starfish appeared' },
    { x: 452, y: 378, r: 36, label: 'the anemone bloomed' },
    { x: 196, y: 404, r: 32, label: 'a shell opened its pearl' },
    { x: 330, y: 180, r: 30, label: 'extra bubbles rise' },
  ],
  paint(c, v) {
    c.fillStyle = grad(c, 0, 0, 0, PH, [[0, '#7fd4e8'], [.5, '#3aa8c8'], [1, '#1d6f9e']]);
    c.fillRect(0, 0, PW, PH);
    // sun rays through water
    for (let i = 0; i < 5; i++) {
      poly(c, [[60 + i * 110, 0], [110 + i * 110, 0], [60 + i * 110, 300], [0 + i * 110, 300]], 'rgba(255,255,220,0.10)');
    }
    ell(c, 280, 6, 300, 22, 'rgba(255,255,255,0.35)');
    const r = rng(201);
    for (let i = 0; i < 50; i++) circ(c, r() * PW, r() * PH, .8 + r() * 1.8, 'rgba(255,255,255,0.35)');
    // far reef silhouettes
    poly(c, [[0, 452], [0, 330], [70, 300], [140, 344], [210, 452]], 'rgba(24,90,120,0.55)');
    poly(c, [[560, 452], [560, 320], [486, 292], [420, 350], [400, 452]], 'rgba(24,90,120,0.55)');
    // sand
    c.fillStyle = grad(c, 0, 392, 0, PH, [[0, '#f2dfae'], [1, '#e0c184']]);
    c.beginPath(); c.moveTo(0, 410);
    c.quadraticCurveTo(140, 386, 280, 406);
    c.quadraticCurveTo(420, 426, 560, 400);
    c.lineTo(560, 452); c.lineTo(0, 452); c.closePath(); c.fill();
    const r2 = rng(202);
    for (let i = 0; i < 40; i++) ell(c, r2() * PW, 406 + r2() * 40, 8 + r2() * 14, 3, 'rgba(190,155,95,0.35)');
    // turtle
    const tx = 150, ty = 120;
    ell(c, tx - 52, ty + 22, 22, 10, '#5da86e', .7);
    ell(c, tx + 46, ty + 26, 22, 10, '#5da86e', -.6);
    ell(c, tx + 52, ty - 20, 20, 9, '#6cb87e', .5);
    ell(c, tx, ty, 62, 40, '#3d8a5a');
    ell(c, tx, ty - 4, 52, 32, '#4a9e68');
    for (const [dx, dy, s] of [[-26, -12, 15], [4, -18, 17], [30, -6, 14], [-10, 8, 15], [22, 12, 12], [-36, 6, 11]]) {
      poly(c, [[tx + dx, ty + dy - s * .7], [tx + dx + s * .7, ty + dy - s * .3], [tx + dx + s * .55, ty + dy + s * .55], [tx + dx - s * .55, ty + dy + s * .55], [tx + dx - s * .7, ty + dy - s * .3]], 'rgba(24,80,48,0.5)');
    }
    circ(c, tx + 72, ty - 8, 17, '#6cb87e');
    circ(c, tx + 78, ty - 13, 3.2, '#16302a'); circ(c, tx + 79, ty - 14, 1.2, '#fff');
    c.beginPath(); c.arc(tx + 76, ty - 2, 7, .2, 1.9); c.strokeStyle = '#2e5a3a'; c.lineWidth = 2.2; c.stroke();
    circ(c, tx + 66, ty - 2, 4.5, 'rgba(247,168,196,0.7)');
    if (v === 1) {
      for (let i = 0; i < 5; i++) ell(c, tx + 62 + Math.cos(i * 1.26) * 9, ty - 30 + Math.sin(i * 1.26) * 6, 8, 5.5, '#f7a8c4', i);
      circ(c, tx + 62, ty - 30, 4.4, '#ffd166');
    }
    // fish school
    const fish = (x, y, col, s = 1) => {
      ell(c, x, y, 16 * s, 8 * s, col);
      poly(c, [[x + 14 * s, y], [x + 26 * s, y - 9 * s], [x + 26 * s, y + 9 * s]], col);
      circ(c, x - 9 * s, y - 2 * s, 2.2 * s, '#16302a');
      c.beginPath(); c.arc(x - 3 * s, y, 6 * s, -1.1, 1.1); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.stroke();
    };
    fish(360, 76, '#f2a65a'); fish(404, 60, '#f28c3c'); fish(448, 78, '#f2a65a');
    fish(382, 108, '#e85d75'); fish(428, 112, '#f28c3c');
    if (v === 0) fish(400, 92, '#ffd166', 1.1);
    fish(300, 64, '#7bd8c9', .85); fish(492, 116, '#7bd8c9', .85);
    // bubbles
    const bubbles = (x, y, n) => {
      for (let i = 0; i < n; i++) {
        const bx = x + Math.sin(i * 1.7) * 7, by = y - i * 17;
        c.beginPath(); c.arc(bx, by, 3.4 + (i % 3) * 1.7, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.6; c.stroke();
        circ(c, bx - 2, by - 2, 1.3, 'rgba(255,255,255,0.9)');
      }
    };
    bubbles(238, 150, 4);
    if (v === 1) bubbles(330, 210, 5); else bubbles(330, 210, 1);
    bubbles(96, 330, 3);
    // seahorse on coral right
    const coralBranch = (x, y, col, s) => {
      c.strokeStyle = col; c.lineCap = 'round';
      const branch = (bx, by, ang, len, w, depth) => {
        if (depth === 0 || len < 6) { circ(c, bx, by, w * .9, col); return; }
        const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
        line(c, bx, by, nx, ny, col, w);
        branch(nx, ny, ang - .45, len * .72, w * .72, depth - 1);
        branch(nx, ny, ang + .4, len * .74, w * .72, depth - 1);
      };
      branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 4);
    };
    coralBranch(512, 416, '#e85d75', 1.15);
    coralBranch(52, 424, '#f28c8c', .95);
    coralBranch(356, 428, '#c97bb8', .8);
    const shx = 482, shy = 220, shCol = v === 1 ? '#f28bb4' : '#f2c94c';
    c.beginPath(); c.arc(shx, shy + 26, 20, .4, 4.4);
    c.strokeStyle = shCol; c.lineWidth = 13; c.lineCap = 'round'; c.stroke();
    ell(c, shx, shy, 15, 22, shCol, .25);
    ell(c, shx + 6, shy + 8, 10, 16, 'rgba(255,255,255,0.35)', .25);
    circ(c, shx + 4, shy - 26, 11, shCol);
    rr(c, shx + 12, shy - 30, 20, 8, 4); c.fillStyle = shCol; c.fill();
    circ(c, shx + 2, shy - 29, 2.8, '#16302a');
    poly(c, [[shx - 6, shy - 36], [shx - 2, shy - 48], [shx + 4, shy - 37]], shCol);
    ell(c, shx - 16, shy - 4, 13, 6, 'rgba(255,255,255,0.55)', -.7);
    for (let i = 0; i < 4; i++) line(c, shx - 8, shy - 12 + i * 13, shx + 14, shy - 16 + i * 13, 'rgba(140,90,20,0.35)', 2.4);
    // treasure chest left
    const cx = 96, cy = 362;
    rr(c, cx - 44, cy - 26, 88, 52, 6); c.fillStyle = '#8a5a34'; c.fill();
    c.fillStyle = 'rgba(60,38,18,0.55)';
    c.fillRect(cx - 44, cy - 8, 88, 5); c.fillRect(cx - 6, cy - 26, 12, 52);
    if (v === 0) {
      c.beginPath(); c.arc(cx, cy - 26, 44, Math.PI, 0); c.closePath();
      c.fillStyle = '#9a6a3c'; c.fill();
      c.fillStyle = 'rgba(60,38,18,0.55)'; c.fillRect(cx - 6, cy - 70, 12, 44);
      rr(c, cx - 10, cy - 34, 20, 24, 4); c.fillStyle = '#e8b64c'; c.fill();
      circ(c, cx, cy - 24, 4.4, '#5b3a29');
    } else {
      glow(c, cx, cy - 30, 52, 'rgba(255,220,130,0.65)');
      circ(c, cx - 26, cy - 30, 11, '#ffd166'); circ(c, cx, cy - 38, 13, '#ffe08a'); circ(c, cx + 26, cy - 30, 11, '#ffd166');
      circ(c, cx - 12, cy - 46, 7, '#f7a8c4'); circ(c, cx + 14, cy - 48, 6, '#7bd8c9');
      c.save(); c.translate(cx - 44, cy - 26); c.rotate(-.85);
      c.beginPath(); c.arc(44, 0, 44, Math.PI, 0); c.closePath();
      c.fillStyle = '#9a6a3c'; c.fill();
      c.restore();
      star4(c, cx + 20, cy - 62, 8, '#fff3c4'); star4(c, cx - 30, cy - 56, 6, '#fff3c4');
    }
    // starfish
    if (v === 1) {
      const sx = 280, sy = 330;
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
        ell(c, sx + Math.cos(a) * 17, sy + Math.sin(a) * 17, 17, 8.5, '#f28c3c', a);
      }
      circ(c, sx, sy, 12, '#f2a65a');
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; circ(c, sx + Math.cos(a) * 20, sy + Math.sin(a) * 20, 2.4, '#ffe0b8'); }
      circ(c, sx, sy, 3, '#ffe0b8');
    } else {
      ell(c, 280, 336, 26, 10, 'rgba(24,90,120,0.4)');
      ell(c, 262, 328, 14, 8, '#5da8a0'); ell(c, 298, 330, 12, 7, '#4a9690');
    }
    // anemone + clownfish bottom right
    ell(c, 452, 408, 40, 16, '#8a5a9e');
    const tent = (bloomed) => {
      const rr3 = rng(303);
      for (let i = 0; i < 26; i++) {
        const x = 420 + rr3() * 64, h = bloomed ? 30 + rr3() * 22 : 12 + rr3() * 8;
        c.beginPath(); c.moveTo(x, 402);
        c.quadraticCurveTo(x + (rr3() - .5) * 14, 402 - h * .6, x + (rr3() - .5) * 18, 402 - h);
        c.strokeStyle = bloomed ? '#f28bb4' : '#b88ac4'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
        circ(c, x + (rr3() - .5) * 18, 402 - h, 3.4, bloomed ? '#ffd3e4' : '#c9a6d4');
      }
    };
    tent(v === 1);
    fish(452, 356, '#f28c3c', .8);
    c.fillStyle = '#fff'; c.fillRect(444, 349, 6, 14);
    // shell with pearl
    const sh2x = 196, sh2y = 414;
    if (v === 1) {
      glow(c, sh2x, sh2y - 8, 34, 'rgba(255,244,220,0.8)');
      circ(c, sh2x, sh2y - 8, 11, '#fff8ec'); circ(c, sh2x - 4, sh2y - 12, 3.6, '#ffffff');
      c.beginPath(); c.arc(sh2x, sh2y + 4, 30, Math.PI * 1.05, Math.PI * 1.95);
      c.strokeStyle = '#f2b8c6'; c.lineWidth = 13; c.stroke();
    }
    c.beginPath(); c.arc(sh2x, sh2y + 6, 30, Math.PI * .08, Math.PI * .92);
    c.strokeStyle = '#f7c8d8'; c.lineWidth = 15; c.stroke();
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (.18 + i * .16);
      line(c, sh2x, sh2y + 6, sh2x + Math.cos(a) * 34, sh2y + 6 + Math.sin(a) * 34, 'rgba(190,110,140,0.5)', 2.4);
    }
    // seaweed + small shells
    const weed = (x, h, col) => {
      c.beginPath(); c.moveTo(x, 428);
      c.bezierCurveTo(x - 12, 428 - h * .4, x + 12, 428 - h * .7, x - 4, 428 - h);
      c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    };
    weed(24, 96, '#2a8a6e'); weed(40, 70, '#35a87e'); weed(536, 88, '#2a8a6e'); weed(322, 58, '#35a87e');
    ell(c, 120, 434, 13, 7, '#f7d8e0'); ell(c, 388, 440, 11, 6, '#ffe9bd');
    circ(c, 258, 438, 5, '#f2b8c6');
  },
};
