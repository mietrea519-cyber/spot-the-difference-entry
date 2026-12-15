// scoring.js — points, streaks, time penalties and star ratings.

export const POINTS_PER_FIND = 100;
export const STREAK_STEP = 25;
export const WRONG_CLICK_SECONDS = 5;
export const WRONG_CLICK_POINTS = 30;
export const HINT_POINTS = 50;

export function pointsForFind(streak) {
  return POINTS_PER_FIND + Math.max(0, streak - 1) * STREAK_STEP;
}

export function timeBonusPoints(secondsLeft) {
  return Math.max(0, Math.floor(secondsLeft)) * 2;
}

// Three stars for a clean, quick hunt; hints and mistakes cost stars.
export function starRating({ mistakes, hintsUsed, secondsLeft, timeLimit }) {
  let stars = 3;
  if (mistakes >= 2 || hintsUsed >= 1) stars -= 1;
  if (mistakes >= 5 || hintsUsed >= 3 || secondsLeft < timeLimit * 0.12) stars -= 1;
  return Math.max(1, stars);
}

export function formatClock(totalSeconds) {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function streakLabel(streak) {
  if (streak >= 5) return 'ON FIRE';
  if (streak >= 3) return 'STREAK';
  if (streak >= 2) return 'COMBO';
  return '';
}
