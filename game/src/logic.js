// logic.js — pure game state for Twin Lanterns (no DOM, unit-testable).
import { harbor, market, garden } from './scenes-a.js';
import { observatory, train, reef } from './scenes-b.js';

export const SCENES = [harbor, market, garden, train, observatory, reef];

export function createTour() {
  return {
    sceneIndex: 0, score: 0, totalFound: 0, totalMistakes: 0,
    hintsUsed: 0, finished: false, results: [],
  };
}

export function createRound(scene) {
  return {
    scene, found: new Set(), mistakes: 0, hintsLeft: 3,
    timeLeft: scene.time, elapsed: 0, streak: 0, bestStreak: 0,
    hintIndex: -1, hintUntil: 0, over: false, won: false,
  };
}

// Mark a point in scene units. Returns 'found' | 'already' | 'miss'.
export function mark(round, x, y) {
  if (round.over) return 'miss';
  const diffs = round.scene.diffs;
  for (let i = 0; i < diffs.length; i++) {
    const d = diffs[i];
    if (Math.hypot(x - d.x, y - d.y) <= d.r) {
      if (round.found.has(i)) return 'already';
      round.found.add(i);
      round.streak += 1;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      if (round.hintIndex === i) round.hintIndex = -1;
      if (round.found.size === diffs.length) { round.over = true; round.won = true; }
      return 'found';
    }
  }
  round.mistakes += 1;
  round.streak = 0;
  round.timeLeft = Math.max(0, round.timeLeft - 5); // a wrong tap costs 5 seconds
  if (round.timeLeft <= 0) { round.over = true; round.won = false; }
  return 'miss';
}

export function useHint(round, now) {
  if (round.over || round.hintsLeft <= 0) return -1;
  const remaining = round.scene.diffs.map((_, i) => i).filter((i) => !round.found.has(i));
  if (!remaining.length) return -1;
  round.hintsLeft -= 1;
  round.hintIndex = remaining[0];
  round.hintUntil = now + 2.6;
  return round.hintIndex;
}

export function tick(round, dt) {
  if (round.over) return;
  round.elapsed += dt;
  round.timeLeft -= dt;
  if (round.timeLeft <= 0) { round.timeLeft = 0; round.over = true; round.won = false; }
}

export function roundScore(round) {
  const foundPts = round.found.size * 100;
  const streakPts = round.bestStreak * 25;
  const timePts = round.won ? Math.round(round.timeLeft) * 2 : 0;
  const cleanPts = round.won && round.mistakes === 0 ? 150 : 0;
  return Math.max(0, foundPts + streakPts + timePts + cleanPts - round.mistakes * 15);
}

export function remaining(round) {
  return round.scene.diffs.length - round.found.size;
}
