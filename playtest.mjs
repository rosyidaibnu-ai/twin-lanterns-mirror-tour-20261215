// playtest.mjs — headless logic test: a careful bot and a mashing bot play
// every scene; also validates difference anchors sit inside the picture and
// are far enough apart that one click cannot claim two.
import { SCENES, createRound, mark, useHint, tick, roundScore, remaining } from './game/src/logic.js';
import { PW, PH } from './game/src/art.js';

let fail = 0;
for (const scene of SCENES) {
  if (scene.diffs.length < 7) { console.error('FAIL too few diffs', scene.id); fail++; }
  for (const d of scene.diffs) {
    if (d.x < 20 || d.x > PW - 20 || d.y < 20 || d.y > PH - 20) { console.error('FAIL anchor outside', scene.id, d.label); fail++; }
  }
  for (let i = 0; i < scene.diffs.length; i++) for (let j = i + 1; j < scene.diffs.length; j++) {
    const a = scene.diffs[i], b = scene.diffs[j];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist < Math.max(a.r, b.r)) { console.error('FAIL anchors overlap', scene.id, a.label, '/', b.label, Math.round(dist)); fail++; }
  }
  // careful bot: clicks every difference centre, one hint, no misses
  const round = createRound(scene);
  useHint(round, 0);
  for (const d of scene.diffs) {
    tick(round, 9);
    if (mark(round, d.x, d.y) !== 'found') { console.error('FAIL careful bot missed', scene.id, d.label); fail++; }
  }
  if (!round.won || remaining(round) !== 0) { console.error('FAIL careful bot did not win', scene.id); fail++; }
  console.log(`${scene.id}: ${scene.diffs.length} diffs, careful bot wins, score ${roundScore(round)}, time left ${Math.round(round.timeLeft)}s`);
  // mashing bot: random clicks should (almost) never clear a scene
  let m = 12345; const rnd = () => { m = (m * 1664525 + 1013904223) >>> 0; return m / 4294967296; };
  const mash = createRound(scene);
  let guard = 0;
  while (!mash.over && guard++ < 500) { tick(mash, 2); mark(mash, rnd() * PW, rnd() * PH); }
  console.log(`  mashing bot: found ${mash.found.size}/${scene.diffs.length}, mistakes ${mash.mistakes}, won=${mash.won}`);
  if (mash.won) { console.error('FAIL mashing bot won', scene.id); fail++; }
  // wrong-tap penalty + already-found handling
  const r2 = createRound(scene);
  const t0 = r2.timeLeft;
  mark(r2, 4, 4);
  if (r2.timeLeft !== t0 - 5) { console.error('FAIL miss penalty', scene.id); fail++; }
  mark(r2, scene.diffs[0].x, scene.diffs[0].y);
  if (mark(r2, scene.diffs[0].x, scene.diffs[0].y) !== 'already') { console.error('FAIL already', scene.id); fail++; }
}
const total = SCENES.reduce((s, x) => s + x.diffs.length, 0);
console.log(`TOTAL ${SCENES.length} scenes, ${total} differences`);
if (fail) { console.error('PLAYTEST FAIL', fail); process.exit(1); }
console.log('PLAYTEST PASS');
