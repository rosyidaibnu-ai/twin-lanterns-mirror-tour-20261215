// art.js — tiny canvas painting helpers shared by every scene.
// All artwork is original vector painting done in code; no image assets.
export const PW = 560, PH = 452; // one picture panel, in scene units

export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
// Deterministic scatter so both pictures share identical decoration.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  ell(c, x, y, 34 * s, 15 * s, fill);
  ell(c, x - 26 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ell(c, x + 27 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ell(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, fill);
}
export function bird(c, x, y, s, stroke) {
  c.beginPath();
  c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  c.strokeStyle = stroke; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.stroke();
}
export function star4(c, x, y, r, fill) {
  poly(c, [[x, y - r], [x + r * .28, y - r * .28], [x + r, y], [x + r * .28, y + r * .28],
           [x, y + r], [x - r * .28, y + r * .28], [x - r, y], [x - r * .28, y - r * .28]], fill);
}
export function lantern(c, x, y, r, body, cap = '#5b3a29') {
  glow(c, x, y, r * 2.6, 'rgba(255,190,90,0.35)');
  ell(c, x, y, r * .82, r, body);
  c.strokeStyle = 'rgba(120,50,20,0.45)'; c.lineWidth = 1.4;
  for (const f of [-.55, -.28, 0, .28, .55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(f) * r * 1.5 + 2, r, 0, 0, Math.PI * 2); c.stroke();
  }
  rr(c, x - r * .42, y - r - 5, r * .84, 7, 2); c.fillStyle = cap; c.fill();
  rr(c, x - r * .42, y + r - 2, r * .84, 7, 2); c.fillStyle = cap; c.fill();
  line(c, x, y + r + 5, x, y + r + 16, '#c94f3d', 2.5);
  circ(c, x, y + r + 19, 3.4, '#e8b64c');
}
export function pine(c, x, y, s, dark = '#1e4d3a', light = '#2c6b4c') {
  rr(c, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2); c.fillStyle = '#5b3a29'; c.fill();
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (58 - i * 4) * s + i * 14 * s;
    poly(c, [[x - w / 2, top + 30 * s], [x + w / 2, top + 30 * s], [x, top]], i % 2 ? light : dark);
  }
}
export function barrel(c, x, y, s, body = '#8a5a34') {
  rr(c, x - 15 * s, y - 30 * s, 30 * s, 32 * s, 7 * s); c.fillStyle = body; c.fill();
  ell(c, x, y - 30 * s, 15 * s, 5 * s, '#a9713f');
  for (const dy of [-22, -8]) { c.fillStyle = 'rgba(60,35,18,0.55)'; c.fillRect(x - 15 * s, y + dy * s, 30 * s, 3.4 * s); }
}
export function crate(c, x, y, s, body = '#b07a42') {
  rr(c, x - 19 * s, y - 30 * s, 38 * s, 30 * s, 2); c.fillStyle = body; c.fill();
  c.strokeStyle = 'rgba(80,48,20,0.6)'; c.lineWidth = 2;
  c.strokeRect(x - 19 * s, y - 30 * s, 38 * s, 30 * s);
  line(c, x - 19 * s, y - 30 * s, x + 19 * s, y, 'rgba(80,48,20,0.45)', 2);
  line(c, x + 19 * s, y - 30 * s, x - 19 * s, y, 'rgba(80,48,20,0.45)', 2);
}
export function windowLit(c, x, y, w, h, lit, frame = '#4a3226') {
  rr(c, x - w / 2 - 3, y - h / 2 - 3, w + 6, h + 6, 3); c.fillStyle = frame; c.fill();
  rr(c, x - w / 2, y - h / 2, w, h, 2);
  c.fillStyle = lit ? '#ffd98a' : '#33455e'; c.fill();
  if (lit) glow(c, x, y, w * 1.5, 'rgba(255,205,110,0.30)');
  line(c, x, y - h / 2, x, y + h / 2, frame, 2.4);
  line(c, x - w / 2, y, x + w / 2, y, frame, 2.4);
}
export function text(c, str, x, y, size, fill, align = 'center', weight = 700, font = 'Georgia, serif') {
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(str, x, y);
}
