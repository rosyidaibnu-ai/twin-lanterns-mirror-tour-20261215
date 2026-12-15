// main.js — Twin Lanterns: The Mirror Tour.
// A spot-the-difference game: two near-identical hand-painted pictures side
// by side; click (either side) or use the keyboard reticle to mark every
// difference before the lantern clock runs out. Six scenes, hints, a
// magnifier lens, streaks and a tour score. All art is code (scenes-*.js).
import { PW, PH, rr, circ, ell, poly, line, grad, glow, text, lantern } from './art.js';
import { SCENES, createTour, createRound, mark, useHint, tick, roundScore, remaining } from './logic.js';
import { sfx, setMuted, isMuted } from './audio.js';

const W = 1280, H = 720;
const PANEL_Y = 108, PANEL_X = [36, 684];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
let viewScale = 1, viewOX = 0, viewOY = 0;
function resize() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  viewScale = Math.min(canvas.width / W, canvas.height / H);
  viewOX = (canvas.width - W * viewScale) / 2;
  viewOY = (canvas.height - H * viewScale) / 2;
}
addEventListener('resize', resize); resize();

// ---- state -------------------------------------------------------------
let screen = 'title'; // title | play | complete | tourComplete
let tour = createTour();
let round = null;
let paused = false;
let magnifier = false;
let mouse = { x: -99, y: -99, panel: -1, sx: 0, sy: 0 };
let reticle = { panel: 0, x: PW / 2, y: PH / 2, visible: false };
let effects = []; // {kind:'ring'|'miss'|'spark', panel,x,y,t,...}
let message = '';
let messageUntil = 0;
let now = 0;
let sceneCache = { id: null, canvases: [null, null] };

function sceneCanvases(scene) {
  if (sceneCache.id === scene.id) return sceneCache.canvases;
  const canvases = [0, 1].map((v) => {
    const cv = document.createElement('canvas');
    cv.width = PW; cv.height = PH;
    scene.paint(cv.getContext('2d'), v);
    return cv;
  });
  sceneCache = { id: scene.id, canvases };
  return canvases;
}

function startScene(i) {
  tour.sceneIndex = i;
  round = createRound(SCENES[i]);
  effects = []; paused = false; screen = 'play';
  reticle = { panel: 0, x: PW / 2, y: PH / 2, visible: false };
  say(`${SCENES[i].name}. Find ${SCENES[i].diffs.length} differences.`);
}
function startTour() { tour = createTour(); startScene(0); }
function say(s) { statusEl.textContent = s; }
function flash(s, secs = 2.2) { message = s; messageUntil = now + secs; }

function finishRound() {
  const pts = roundScore(round);
  tour.score += pts;
  tour.totalFound += round.found.size;
  tour.totalMistakes += round.mistakes;
  tour.results.push({ scene: round.scene.id, won: round.won, found: round.found.size, of: round.scene.diffs.length, pts });
  screen = tour.sceneIndex >= SCENES.length - 1 ? 'tourComplete' : 'complete';
  if (round.won) sfx.win(); else sfx.lose();
  say(round.won ? `Scene complete. ${pts} points.` : `Time up. ${round.found.size} of ${round.scene.diffs.length} found.`);
}

function doMark(panel, sx, sy) {
  if (screen !== 'play' || paused || !round) return;
  const res = mark(round, sx, sy);
  if (res === 'found') {
    const d = round.scene.diffs[[...round.found].pop()];
    for (const p of [0, 1]) effects.push({ kind: 'ring', panel: p, x: d.x, y: d.y, t: 0 });
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, sp = 30 + Math.random() * 90;
      effects.push({ kind: 'spark', panel, x: d.x, y: d.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, t: 0 });
    }
    sfx.found(round.streak);
    flash(`Found: ${d.label}  •  ${remaining(round)} to go`);
    say(`Found. ${remaining(round)} differences remain.`);
    if (round.over) setTimeout(finishRound, 650);
  } else if (res === 'miss') {
    effects.push({ kind: 'miss', panel, x: sx, y: sy, t: 0 });
    sfx.miss();
    flash('Not there — minus 5 seconds');
    if (round.over) setTimeout(finishRound, 450);
  } else {
    flash('Already found that one');
  }
}

function doHint() {
  if (screen !== 'play' || paused) return;
  const i = useHint(round, now);
  if (i >= 0) { tour.hintsUsed += 1; sfx.hint(); flash('The lantern glows near a difference…'); }
  else flash(round.hintsLeft <= 0 ? 'No hints left in this scene' : 'Nothing left to hint');
}

// ---- buttons ------------------------------------------------------------
const buttons = [
  { id: 'hint', label: 'Hint (H)', x: 36, y: 636, w: 150, h: 46 },
  { id: 'lens', label: 'Magnifier (Z)', x: 200, y: 636, w: 190, h: 46 },
  { id: 'pause', label: 'Pause (P)', x: 404, y: 636, w: 150, h: 46 },
  { id: 'restart', label: 'Restart scene', x: 568, y: 636, w: 180, h: 46 },
  { id: 'menu', label: 'Menu (Esc)', x: 762, y: 636, w: 160, h: 46 },
  { id: 'mute', label: 'Sound (M)', x: 936, y: 636, w: 150, h: 46 },
];
function pressButton(id) {
  sfx.click();
  if (id === 'hint') doHint();
  else if (id === 'lens') { magnifier = !magnifier; flash(magnifier ? 'Magnifier on — move over a picture' : 'Magnifier off'); }
  else if (id === 'pause') { paused = !paused; }
  else if (id === 'restart') startScene(tour.sceneIndex);
  else if (id === 'menu') { screen = 'title'; }
  else if (id === 'mute') { setMuted(!isMuted()); flash(isMuted() ? 'Sound off' : 'Sound on'); }
}

// ---- input --------------------------------------------------------------
function toLogical(e) {
  const r = canvas.getBoundingClientRect();
  const px = (e.clientX - r.left) * devicePixelRatio;
  const py = (e.clientY - r.top) * devicePixelRatio;
  return { x: (px - viewOX) / viewScale, y: (py - viewOY) / viewScale };
}
function panelAt(x, y) {
  for (let p = 0; p < 2; p++) {
    if (x >= PANEL_X[p] && x <= PANEL_X[p] + PW && y >= PANEL_Y && y <= PANEL_Y + PH) {
      return { panel: p, sx: x - PANEL_X[p], sy: y - PANEL_Y };
    }
  }
  return null;
}
canvas.addEventListener('pointermove', (e) => {
  const { x, y } = toLogical(e);
  mouse.x = x; mouse.y = y;
  const hit = panelAt(x, y);
  mouse.panel = hit ? hit.panel : -1;
  if (hit) { mouse.sx = hit.sx; mouse.sy = hit.sy; }
});
canvas.addEventListener('pointerdown', (e) => {
  const { x, y } = toLogical(e);
  if (screen === 'title') {
    if (x > 490 && x < 790 && y > 556 && y < 624) { startTour(); return; }
    for (let i = 0; i < SCENES.length; i++) {
      const bx = 190 + i * 150;
      if (x > bx && x < bx + 138 && y > 640 && y < 684) { tour = createTour(); startScene(i); return; }
    }
    return;
  }
  if (screen === 'complete' || screen === 'tourComplete') {
    if (x > 500 && x < 780 && y > 520 && y < 584) {
      if (screen === 'complete') startScene(tour.sceneIndex + 1);
      else screen = 'title';
    }
    return;
  }
  for (const b of buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { pressButton(b.id); return; }
  }
  const hit = panelAt(x, y);
  if (hit) { reticle.visible = false; doMark(hit.panel, hit.sx, hit.sy); }
});
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (screen === 'title') { if (k === 'enter' || k === ' ') { e.preventDefault(); startTour(); } return; }
  if (screen !== 'play') {
    if (k === 'enter' || k === ' ') {
      e.preventDefault();
      if (screen === 'complete') startScene(tour.sceneIndex + 1); else screen = 'title';
    }
    return;
  }
  const step = e.shiftKey ? 6 : 18;
  if (k.startsWith('arrow')) {
    e.preventDefault(); reticle.visible = true;
    if (k === 'arrowleft') reticle.x = Math.max(8, reticle.x - step);
    if (k === 'arrowright') reticle.x = Math.min(PW - 8, reticle.x + step);
    if (k === 'arrowup') reticle.y = Math.max(8, reticle.y - step);
    if (k === 'arrowdown') reticle.y = Math.min(PH - 8, reticle.y + step);
  } else if (k === 'tab') { e.preventDefault(); reticle.visible = true; reticle.panel = 1 - reticle.panel; }
  else if (k === 'enter' || k === ' ') { e.preventDefault(); reticle.visible = true; doMark(reticle.panel, reticle.x, reticle.y); }
  else if (k === 'h') doHint();
  else if (k === 'z') pressButton('lens');
  else if (k === 'p') paused = !paused;
  else if (k === 'm') pressButton('mute');
  else if (k === 'escape') screen = 'title';
});

// ---- drawing ------------------------------------------------------------
function backdrop(c) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#241a45'], [.6, '#322257'], [1, '#1d1436']]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) {
    const x = (i * 173) % W, y = (i * 97) % 120;
    circ(c, x, y, 1.3, 'rgba(255,240,205,0.5)');
  }
  lantern(c, 52, 46, 15, '#ff9e5e');
}
function chip(c, x, y, w, label, value, accent = '#ffd166') {
  rr(c, x, y, w, 52, 12); c.fillStyle = 'rgba(255,244,220,0.10)'; c.fill();
  c.strokeStyle = 'rgba(255,209,102,0.35)'; c.lineWidth = 1.4; c.stroke();
  text(c, label, x + w / 2, y + 15, 12.5, '#cdbfe8', 'center', 700, 'Verdana, sans-serif');
  text(c, value, x + w / 2, y + 37, 21, accent, 'center', 800, 'Verdana, sans-serif');
}
function drawPanels(c, scene, opts = {}) {
  const imgs = sceneCanvases(scene);
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p];
    rr(c, x - 7, PANEL_Y - 7, PW + 14, PH + 14, 16);
    c.fillStyle = '#f2e3c2'; c.fill();
    rr(c, x - 7, PANEL_Y - 7, PW + 14, PH + 14, 16);
    c.strokeStyle = '#8a6a3c'; c.lineWidth = 2.4; c.stroke();
    c.save();
    rr(c, x, PANEL_Y, PW, PH, 10); c.clip();
    c.drawImage(imgs[p], x, PANEL_Y);
    // found markers on BOTH pictures
    if (round && !opts.bare) {
      for (const i of round.found) {
        const d = scene.diffs[i];
        glow(c, x + d.x, PANEL_Y + d.y, 40, 'rgba(255,209,102,0.35)');
        c.beginPath(); c.arc(x + d.x, PANEL_Y + d.y, 27, 0, Math.PI * 2);
        c.strokeStyle = '#ffd166'; c.lineWidth = 4.4; c.stroke();
        c.beginPath(); c.arc(x + d.x, PANEL_Y + d.y, 27, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(120,70,10,0.85)'; c.lineWidth = 1.6; c.stroke();
        circ(c, x + d.x + 21, PANEL_Y + d.y - 21, 11, '#2a9d5f');
        line(c, x + d.x + 15.5, PANEL_Y + d.y - 21, x + d.x + 19.5, PANEL_Y + d.y - 16.5, '#fff', 3);
        line(c, x + d.x + 19.5, PANEL_Y + d.y - 16.5, x + d.x + 27, PANEL_Y + d.y - 26.5, '#fff', 3);
      }
      // hint pulse
      if (round.hintIndex >= 0 && now < round.hintUntil) {
        const d = scene.diffs[round.hintIndex];
        const pr = 52 + Math.sin(now * 7) * 10;
        c.beginPath(); c.arc(x + d.x, PANEL_Y + d.y, pr, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,240,180,0.95)'; c.lineWidth = 3.6;
        c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
        glow(c, x + d.x, PANEL_Y + d.y, 70, 'rgba(255,230,150,0.30)');
      }
    }
    c.restore();
    // picture label
    rr(c, x + 12, PANEL_Y + 12, p === 0 ? 118 : 132, 30, 15);
    c.fillStyle = 'rgba(29,20,54,0.78)'; c.fill();
    text(c, p === 0 ? '◐ ORIGINAL' : '◑ MIRROR TWIN', x + (p === 0 ? 71 : 78), PANEL_Y + 28, 14, '#ffe9bd', 'center', 800, 'Verdana, sans-serif');
  }
  // centre divider medallion
  circ(c, W / 2, PANEL_Y + PH / 2, 25, '#322257');
  c.beginPath(); c.arc(W / 2, PANEL_Y + PH / 2, 25, 0, Math.PI * 2);
  c.strokeStyle = '#ffd166'; c.lineWidth = 2.4; c.stroke();
  text(c, '≠', W / 2, PANEL_Y + PH / 2 + 1, 30, '#ffd166');
}
function drawEffects(c) {
  for (const ef of effects) {
    const x = PANEL_X[ef.panel] + ef.x, y = PANEL_Y + ef.y;
    if (ef.kind === 'ring') {
      const r = 14 + ef.t * 90, a = Math.max(0, 1 - ef.t * 1.6);
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,209,102,${a})`; c.lineWidth = 4; c.stroke();
    } else if (ef.kind === 'miss') {
      const a = Math.max(0, 1 - ef.t * 1.4), s = 13;
      line(c, x - s, y - s, x + s, y + s, `rgba(255,90,80,${a})`, 5);
      line(c, x + s, y - s, x - s, y + s, `rgba(255,90,80,${a})`, 5);
      c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,90,80,${a * .8})`; c.lineWidth = 3; c.stroke();
    } else if (ef.kind === 'spark') {
      const a = Math.max(0, 1 - ef.t * 1.8);
      circ(c, x, y, 3.4, `rgba(255,225,150,${a})`);
    }
  }
}
function drawMagnifier(c) {
  if (!magnifier || mouse.panel < 0 || screen !== 'play') return;
  const img = sceneCanvases(round.scene)[mouse.panel];
  const R = 92, zoom = 2.1;
  const cx = mouse.x, cy = mouse.y;
  c.save();
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
  c.fillStyle = '#1d1436'; c.fillRect(cx - R, cy - R, R * 2, R * 2);
  c.drawImage(img,
    mouse.sx - R / zoom, mouse.sy - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    cx - R, cy - R, R * 2, R * 2);
  c.restore();
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2);
  c.strokeStyle = '#e8b64c'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(cx, cy, R - 5, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(90,58,20,0.8)'; c.lineWidth = 2; c.stroke();
  line(c, cx + R * .72, cy + R * .72, cx + R * 1.18, cy + R * 1.18, '#8a5a34', 13);
  circ(c, cx, cy, 3, 'rgba(255,209,102,0.9)');
}
function drawPlay(c) {
  const scene = round.scene;
  text(c, 'TWIN LANTERNS', 110, 34, 25, '#ffe9bd', 'left', 800);
  text(c, `Scene ${tour.sceneIndex + 1} of ${SCENES.length} — ${scene.name}`, 110, 64, 19, '#cdbfe8', 'left', 600);
  text(c, scene.sub, 110, 88, 14.5, '#9d8fc4', 'left', 500, 'Verdana, sans-serif');
  const total = scene.diffs.length, left = remaining(round);
  chip(c, 470, 18, 300, 'DIFFERENCES', `${round.found.size} / ${total} found  •  ${left} remain`);
  // progress pips under the counter
  for (let i = 0; i < total; i++) {
    circ(c, 640 + (i - (total - 1) / 2) * 24, 86, 7.5, i < round.found.size ? '#ffd166' : 'rgba(255,244,220,0.18)');
    if (i < round.found.size) text(c, '✓', 640 + (i - (total - 1) / 2) * 24, 87, 10, '#5a3a10', 'center', 900, 'Verdana, sans-serif');
  }
  const t = Math.max(0, Math.ceil(round.timeLeft));
  const mm = Math.floor(t / 60), ss = String(t % 60).padStart(2, '0');
  chip(c, 800, 18, 150, 'LANTERN CLOCK', `${mm}:${ss}`, round.timeLeft < 30 ? '#ff8a7a' : '#ffd166');
  chip(c, 970, 18, 150, 'SCORE', String(tour.score + roundScore(round)));
  chip(c, 1140, 18, 104, 'HINTS', '✦'.repeat(round.hintsLeft) + '·'.repeat(3 - round.hintsLeft));
  drawPanels(c, scene);
  drawEffects(c);
  // keyboard reticle
  if (reticle.visible && screen === 'play') {
    const x = PANEL_X[reticle.panel] + reticle.x, y = PANEL_Y + reticle.y;
    c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2);
    c.strokeStyle = '#7bd8c9'; c.lineWidth = 3; c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
    line(c, x - 32, y, x - 14, y, '#7bd8c9', 3); line(c, x + 14, y, x + 32, y, '#7bd8c9', 3);
    line(c, x, y - 32, x, y - 14, '#7bd8c9', 3); line(c, x, y + 14, x, y + 32, '#7bd8c9', 3);
  }
  drawMagnifier(c);
  // footer: message + buttons + tour progress
  if (message && now < messageUntil) text(c, message, W / 2, 592, 20, '#ffe9bd', 'center', 700);
  else text(c, 'Click a difference in either picture — wrong taps cost 5 seconds.  Arrows + Enter work too; Tab switches picture.', W / 2, 592, 16.5, '#cdbfe8', 'center', 500, 'Verdana, sans-serif');
  for (const b of buttons) {
    const active = (b.id === 'lens' && magnifier) || (b.id === 'pause' && paused) || (b.id === 'mute' && isMuted());
    rr(c, b.x, b.y, b.w, b.h, 12);
    c.fillStyle = active ? '#e8b64c' : 'rgba(255,244,220,0.10)'; c.fill();
    c.strokeStyle = 'rgba(255,209,102,0.45)'; c.lineWidth = 1.6; c.stroke();
    text(c, b.id === 'pause' && paused ? 'Resume (P)' : b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 16.5, active ? '#3a2a10' : '#ffe9bd', 'center', 700, 'Verdana, sans-serif');
  }
  // tour progress lanterns
  for (let i = 0; i < SCENES.length; i++) {
    const x = 1150 + (i % 3) * 36, y = 648 + Math.floor(i / 3) * 34;
    const done = tour.results[i]?.won, current = i === tour.sceneIndex;
    circ(c, x, y, current ? 13 : 10, done ? '#ffd166' : current ? '#ff9e5e' : 'rgba(255,244,220,0.16)');
    text(c, String(i + 1), x, y + 1, 12, done || current ? '#3a2a10' : '#9d8fc4', 'center', 800, 'Verdana, sans-serif');
  }
  if (paused) {
    c.fillStyle = 'rgba(20,14,44,0.72)'; c.fillRect(0, 0, W, H);
    text(c, 'Paused', W / 2, H / 2 - 24, 54, '#ffe9bd', 'center', 800);
    text(c, 'Press P or Resume to keep looking', W / 2, H / 2 + 26, 20, '#cdbfe8');
  }
}
function drawTitle(c) {
  text(c, 'TWIN LANTERNS', W / 2, 84, 64, '#ffe9bd', 'center', 800);
  text(c, '—  T H E   M I R R O R   T O U R  —', W / 2, 132, 21, '#ffd166', 'center', 700, 'Verdana, sans-serif');
  text(c, 'Six painted places, each with a mirror twin. Spot every difference before the lantern clock burns down.', W / 2, 168, 19, '#cdbfe8');
  // preview pair (market), scaled into the middle
  const imgs = sceneCanvases(SCENES[1]);
  for (let p = 0; p < 2; p++) {
    const x = p === 0 ? 196 : 684, y = 196, w = 400, h = w * PH / PW;
    rr(c, x - 6, y - 6, w + 12, h + 12, 14); c.fillStyle = '#f2e3c2'; c.fill();
    c.save(); rr(c, x, y, w, h, 9); c.clip(); c.drawImage(imgs[p], x, y, w, h); c.restore();
  }
  circ(c, W / 2, 196 + 161, 22, '#322257');
  c.beginPath(); c.arc(W / 2, 196 + 161, 22, 0, Math.PI * 2); c.strokeStyle = '#ffd166'; c.lineWidth = 2.2; c.stroke();
  text(c, '≠', W / 2, 196 + 162, 27, '#ffd166');
  rr(c, 490, 556, 300, 68, 16); c.fillStyle = '#e8b64c'; c.fill();
  c.strokeStyle = '#fff0c8'; c.lineWidth = 2; c.stroke();
  text(c, '▶  Start the tour', W / 2, 591, 27, '#3a2a10', 'center', 800, 'Verdana, sans-serif');
  for (let i = 0; i < SCENES.length; i++) {
    const bx = 190 + i * 150;
    rr(c, bx, 640, 138, 44, 11); c.fillStyle = 'rgba(255,244,220,0.10)'; c.fill();
    c.strokeStyle = 'rgba(255,209,102,0.4)'; c.lineWidth = 1.4; c.stroke();
    text(c, `${i + 1}. ${SCENES[i].name.split(' ')[0]}`, bx + 69, 663, 15.5, '#ffe9bd', 'center', 700, 'Verdana, sans-serif');
  }
}
function drawComplete(c) {
  drawPlay(c);
  c.fillStyle = 'rgba(20,14,44,0.66)'; c.fillRect(0, 0, W, H);
  const tourDone = screen === 'tourComplete';
  rr(c, 390, 150, 500, 450, 22); c.fillStyle = '#2e2154'; c.fill();
  c.strokeStyle = '#ffd166'; c.lineWidth = 2.6; c.stroke();
  lantern(c, 440, 205, 16, '#ff9e5e'); lantern(c, 840, 205, 16, '#ff7b7b');
  if (tourDone) {
    text(c, 'Tour complete!', W / 2, 212, 44, '#ffe9bd', 'center', 800);
    const wonCount = tour.results.filter((r) => r.won).length;
    text(c, `${wonCount} of ${SCENES.length} scenes solved`, W / 2, 258, 21, '#cdbfe8');
    text(c, `${tour.totalFound} differences found  •  ${tour.totalMistakes} wrong taps  •  ${tour.hintsUsed} hints`, W / 2, 292, 17, '#9d8fc4', 'center', 500, 'Verdana, sans-serif');
    text(c, 'FINAL SCORE', W / 2, 348, 15, '#9d8fc4', 'center', 700, 'Verdana, sans-serif');
    text(c, String(tour.score), W / 2, 396, 64, '#ffd166', 'center', 800, 'Verdana, sans-serif');
    const grade = wonCount === 6 && tour.totalMistakes <= 3 ? '★ Lantern Keeper — flawless eyes!'
      : wonCount >= 5 ? '★ Sharp-eyed traveller' : wonCount >= 3 ? '★ Keen observer' : '★ The twins keep some secrets…';
    text(c, grade, W / 2, 452, 20, '#ffe9bd');
  } else {
    text(c, round.won ? 'Scene complete!' : 'The lantern burned out', W / 2, 212, 40, '#ffe9bd', 'center', 800);
    text(c, `${round.scene.name} — ${round.found.size} of ${round.scene.diffs.length} differences found`, W / 2, 260, 20, '#cdbfe8');
    if (!round.won) {
      const missed = round.scene.diffs.filter((_, i) => !round.found.has(i)).map((d) => d.label);
      text(c, 'Still hiding: ' + missed.slice(0, 2).join('; ') + (missed.length > 2 ? '…' : ''), W / 2, 294, 16.5, '#9d8fc4', 'center', 500, 'Verdana, sans-serif');
    } else {
      text(c, `${Math.ceil(round.timeLeft)}s to spare  •  best streak ${round.bestStreak}  •  ${round.mistakes} wrong taps`, W / 2, 294, 17, '#9d8fc4', 'center', 500, 'Verdana, sans-serif');
    }
    text(c, 'SCENE SCORE', W / 2, 348, 15, '#9d8fc4', 'center', 700, 'Verdana, sans-serif');
    text(c, String(tour.results[tour.results.length - 1].pts), W / 2, 396, 58, '#ffd166', 'center', 800, 'Verdana, sans-serif');
    text(c, `Tour score so far: ${tour.score}`, W / 2, 452, 19, '#ffe9bd');
  }
  rr(c, 500, 520, 280, 64, 15); c.fillStyle = '#e8b64c'; c.fill();
  text(c, tourDone ? 'Back to menu' : `Next: ${SCENES[tour.sceneIndex + 1].name} ▶`, W / 2, 553, 21, '#3a2a10', 'center', 800, 'Verdana, sans-serif');
}

// ---- screenshot staging -------------------------------------------------
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const setups = {
    1: { scene: 1, found: [0, 2, 5], timeLeft: 118, score: 340, lens: { panel: 1, sx: 430, sy: 262 } },
    2: { scene: 0, found: [2, 3], timeLeft: 96, score: 0 },
    3: { scene: 4, found: [0, 3, 5, 7], timeLeft: 132, score: 1150 },
    4: { scene: 5, found: [0, 3, 6], timeLeft: 141, score: 1980 },
    5: { scene: 2, found: [1, 4], timeLeft: 104, score: 700 },
    6: { scene: 3, found: [2, 4], timeLeft: 112, score: 1500 },
  };
  const s = setups[shot] || setups[1];
  tour = createTour(); tour.score = s.score;
  startScene(s.scene);
  for (const i of s.found) round.found.add(i);
  round.timeLeft = s.timeLeft; round.streak = s.found.length; round.bestStreak = s.found.length;
  flash(`Found: ${round.scene.diffs[s.found[s.found.length - 1]].label}  •  ${remaining(round)} to go`, 999);
  if (s.lens) {
    magnifier = true;
    mouse = { panel: s.lens.panel, sx: s.lens.sx, sy: s.lens.sy, x: PANEL_X[s.lens.panel] + s.lens.sx, y: PANEL_Y + s.lens.sy };
  }
}

// ---- main loop ----------------------------------------------------------
let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000); last = t; now += dt;
  if (screen === 'play' && !paused && round && !round.over && !shot) {
    tick(round, dt);
    if (round.over) finishRound();
  }
  for (const ef of effects) {
    ef.t += dt;
    if (ef.kind === 'spark') { ef.x += ef.vx * dt; ef.y += ef.vy * dt; ef.vy += 160 * dt; }
  }
  effects = effects.filter((ef) => ef.t < 0.85);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#171126'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(viewScale, 0, 0, viewScale, viewOX, viewOY);
  backdrop(ctx);
  if (screen === 'title') drawTitle(ctx);
  else if (screen === 'play') drawPlay(ctx);
  else drawComplete(ctx);
  if (shot) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
