// hints.js — the hint lantern: one unfound difference pulses for a moment,
// then the lantern needs time to recharge before it can glow again.

export const HINT_COOLDOWN_SECONDS = 20;
export const HINT_PULSE_SECONDS = 2.6;

export function createHintState() {
  return { readyAt: 0, pulseId: null, pulseUntil: 0, used: 0 };
}

export function hintReady(hint, nowSeconds) {
  return nowSeconds >= hint.readyAt;
}

export function hintCooldownLeft(hint, nowSeconds) {
  return Math.max(0, Math.ceil(hint.readyAt - nowSeconds));
}

// Light the lantern on a random unfound difference; returns it, or null
// while the lantern is still recharging.
export function requestHint(hint, active, foundIds, nowSeconds, random = Math.random) {
  if (!hintReady(hint, nowSeconds)) return null;
  const unfound = active.filter((candidate) => !foundIds.has(candidate.id));
  if (unfound.length === 0) return null;
  const chosen = unfound[Math.floor(random() * unfound.length)];
  hint.pulseId = chosen.id;
  hint.pulseUntil = nowSeconds + HINT_PULSE_SECONDS;
  hint.readyAt = nowSeconds + HINT_COOLDOWN_SECONDS;
  hint.used += 1;
  return chosen;
}

export function hintPulseActive(hint, nowSeconds) {
  return hint.pulseId !== null && nowSeconds < hint.pulseUntil;
}
