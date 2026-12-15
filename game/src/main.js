// main.js — Double Take: The Twinlight Gallery.
// Six hand-drawn pictures hang beside their twins. Somewhere between the
// two, a handful of details have quietly changed: a sign repainted, a cat
// slipped away, a lantern gone. Click a difference in either picture to
// ring it. Find them all before the clock runs out — wrong clicks cost
// five seconds, streaks earn bonus points, and the hint lantern glows
// near one secret at a time, then needs twenty seconds to recharge.

import { SCENES, sceneById, chooseDifferences, differenceAtPoint, alreadyFoundAtPoint } from './differences.js';
import {
  pointsForFind, timeBonusPoints, starRating,
  WRONG_CLICK_SECONDS, WRONG_CLICK_POINTS, HINT_POINTS,
} from './scoring.js';
import { createHintState, requestHint } from './hints.js';
import { createProgress, recordSceneResult, seedDemoProgress } from './progress.js';
import {
  renderGame, VIEW_W, VIEW_H, PLAY_BUTTONS, COMPLETE_BUTTONS,
  buttonAtPoint, galleryCardAtPoint,
} from './renderer.js';
import { attachInput, panelPointAt, moveAimCursor } from './input.js';
import {
  playFindChime, playMissBuzz, playHintSparkle, playCompleteFanfare,
  playTimeUp, toggleMuted,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shotMode = params.get('shot');

const state = {
  screen: 'gallery',
  scene: SCENES[0],
  sceneIndex: 0,
  active: [],
  found: new Set(),
  foundAt: new Map(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  secondsLeft: 0,
  elapsed: 0,
  hint: createHintState(),
  progress: createProgress(),
  message: '',
  effects: [],
  cursor: { active: false, panel: 'left', x: 295, y: 270 },
  hoverCard: -1,
  shakeUntil: 0,
  shakePanel: 'left',
  endedAt: 0,
  earnedStars: 0,
  nowMs: 0,
  seed: 1,
};

function announce(text) {
  statusLine.textContent = text;
}

function startScene(index, seed = (Date.now() % 2147483647)) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.scene = SCENES[state.sceneIndex];
  state.seed = seed;
  state.active = chooseDifferences(state.scene, seed);
  state.found = new Set();
  state.foundAt = new Map();
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.secondsLeft = state.scene.timeLimit;
  state.elapsed = 0;
  state.hint = createHintState();
  state.effects = [];
  state.cursor.active = false;
  state.screen = 'playing';
  state.message = `Find ${state.active.length} differences hiding in the twin`;
  announce(`${state.scene.name}. Find ${state.active.length} differences.`);
}

function finishScene() {
  state.score += timeBonusPoints(state.secondsLeft);
  state.earnedStars = starRating({
    mistakes: state.mistakes,
    hintsUsed: state.hint.used,
    secondsLeft: state.secondsLeft,
    timeLimit: state.scene.timeLimit,
  });
  recordSceneResult(state.progress, state.scene.id, state.earnedStars, state.score);
  state.screen = 'complete';
  state.endedAt = state.nowMs;
  state.message = '';
  playCompleteFanfare();
  announce(`Scene complete. ${state.earnedStars} stars, score ${state.score}.`);
}

function guessAt(panel, x, y) {
  if (state.screen !== 'playing') return;
  const hit = differenceAtPoint(state.active, state.found, x, y);
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, state.nowMs);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = pointsForFind(state.streak);
    state.score += points;
    state.effects.push({ kind: 'sparkle', panel, x: hit.x, y: hit.y, startedAt: state.nowMs });
    state.effects.push({ kind: 'points', panel, x: hit.x, y: hit.y, text: `+${points}`, startedAt: state.nowMs });
    const remaining = state.active.length - state.found.size;
    state.message = remaining > 0 ? `${hit.label} — ${remaining} to go` : hit.label;
    playFindChime(state.streak);
    announce(`${hit.label}. ${remaining} of ${state.active.length} left.`);
    if (remaining === 0) finishScene();
    return;
  }
  if (alreadyFoundAtPoint(state.active, state.found, x, y)) {
    state.message = 'Already ringed — keep hunting';
    return;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_CLICK_SECONDS);
  state.score = Math.max(0, state.score - WRONG_CLICK_POINTS);
  state.effects.push({ kind: 'wrong', panel, x, y, startedAt: state.nowMs });
  state.shakeUntil = state.nowMs + 320;
  state.shakePanel = panel;
  state.message = `Not there — ${WRONG_CLICK_SECONDS} seconds gone`;
  playMissBuzz();
  announce(`Wrong spot. ${state.active.length - state.found.size} still hidden.`);
  if (state.secondsLeft <= 0) timeUp();
}

function timeUp() {
  state.screen = 'timeup';
  state.endedAt = state.nowMs;
  state.message = '';
  playTimeUp();
  announce(`Time up. Found ${state.found.size} of ${state.active.length}.`);
}

function useHint() {
  if (state.screen !== 'playing') return;
  const chosen = requestHint(state.hint, state.active, state.found, state.elapsed);
  if (chosen) {
    state.score = Math.max(0, state.score - HINT_POINTS);
    state.message = 'The lantern glows near a secret…';
    playHintSparkle();
    announce('Hint lantern lit. Watch for the golden pulse.');
  } else {
    state.message = 'The hint lantern is still recharging';
  }
}

function goToGallery() {
  state.screen = 'gallery';
  state.message = '';
  announce('The Twinlight Gallery. Choose a picture.');
}

function onStageClick(x, y) {
  if (state.screen === 'gallery') {
    const card = galleryCardAtPoint(x, y);
    if (card >= 0) startScene(card);
    return;
  }
  if (state.screen === 'complete' || state.screen === 'timeup') {
    const button = buttonAtPoint(COMPLETE_BUTTONS, x, y);
    if (!button) return;
    if (button.id === 'next') {
      if (state.screen === 'complete') startScene(state.sceneIndex + 1);
      else startScene(state.sceneIndex);
    } else if (button.id === 'replay') startScene(state.sceneIndex);
    else if (button.id === 'gallery') goToGallery();
    return;
  }
  const button = buttonAtPoint(PLAY_BUTTONS, x, y);
  if (button) {
    if (button.id === 'hint') useHint();
    else if (button.id === 'gallery') goToGallery();
    else if (button.id === 'restart') startScene(state.sceneIndex);
    return;
  }
  const point = panelPointAt(x, y);
  if (point) guessAt(point.panel, point.x, point.y);
}

function onStageHover(x, y) {
  state.hoverCard = state.screen === 'gallery' ? galleryCardAtPoint(x, y) : -1;
  canvas.style.cursor = state.screen === 'gallery'
    ? (state.hoverCard >= 0 ? 'pointer' : 'default')
    : 'crosshair';
}

function onKey(key, shiftKey) {
  if (key === 'm') { toggleMuted(); return; }
  if (state.screen === 'gallery') {
    const number = Number(key);
    if (number >= 1 && number <= SCENES.length) startScene(number - 1);
    return;
  }
  if (key === 'l' || key === 'escape') { goToGallery(); return; }
  if (state.screen !== 'playing') {
    if (key === 'enter') {
      if (state.screen === 'complete') startScene(state.sceneIndex + 1);
      else startScene(state.sceneIndex);
    }
    if (key === 'r') startScene(state.sceneIndex);
    return;
  }
  if (key === 'h') useHint();
  else if (key === 'r') startScene(state.sceneIndex);
  else if (key.startsWith('arrow')) moveAimCursor(state.cursor, key, shiftKey);
  else if ((key === 'enter' || key === ' ') && state.cursor.active) {
    guessAt(state.cursor.panel, state.cursor.x, state.cursor.y);
  }
}

attachInput(canvas, { onStageClick, onStageHover, onKey });

// ---- staged states for the maker's screenshots (?shot=cover etc.) ----
// These drive the real game into honest mid-play states: real differences
// ringed, real counter, timer and score showing.
function stageShotState(shot) {
  state.nowMs = 14000;
  if (shot === 'levels') {
    seedDemoProgress(state.progress);
    state.screen = 'gallery';
    state.hoverCard = 0;
    return;
  }
  if (shot === 'scene') {
    startScene(1, 36);
    preFind(['lighthouse-stripe', 'sail-emblem']);
    state.score = 225;
    state.streak = 2;
    state.bestStreak = 2;
    state.secondsLeft = 164;
    state.elapsed = 51;
    state.message = 'The sail emblem changed shape — 5 to go';
    return;
  }
  if (shot === 'complete') {
    seedDemoProgress(state.progress);
    startScene(4, 777);
    preFind(state.active.map((c) => c.id));
    state.score = 1185;
    state.streak = 7;
    state.bestStreak = 7;
    state.mistakes = 1;
    state.secondsLeft = 74;
    state.elapsed = 111;
    state.earnedStars = 3;
    state.screen = 'complete';
    state.endedAt = state.nowMs - 2400;
    state.message = '';
    return;
  }
  // cover: Market Morning, three ringed, four still hiding
  startScene(0, 20);
  preFind(['fruit-sign', 'awning-stripe', 'market-cat']);
  state.score = 375;
  state.streak = 3;
  state.bestStreak = 3;
  state.secondsLeft = 187;
  state.elapsed = 53;
  state.message = 'The crate cat slipped away — 4 to go';
}

function preFind(ids) {
  for (const id of ids) {
    if (state.active.some((c) => c.id === id)) {
      state.found.add(id);
      state.foundAt.set(id, state.nowMs - 2000);
    }
  }
}

if (shotMode) stageShotState(shotMode);
else if (params.get('play') !== null) startScene(Number(params.get('play')) || 0);

// ---- frame loop: letterboxed stage, countdown while playing ----
let lastFrameMs = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (!shotMode) {
    state.nowMs = nowMs;
    if (state.screen === 'playing') {
      state.elapsed += dt;
      state.secondsLeft -= dt;
      if (state.secondsLeft <= 0) {
        state.secondsLeft = 0;
        timeUp();
      }
    }
    state.effects = state.effects.filter((e) => nowMs - e.startedAt < 900);
  }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  const scale = Math.min(width / VIEW_W, height / VIEW_H);
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr,
    ((width - VIEW_W * scale) / 2) * dpr, ((height - VIEW_H * scale) / 2) * dpr);
  renderGame(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A small handle for automated play-testing of the real game logic.
window.__doubleTake = { state, startScene, guessAt, useHint, goToGallery, sceneById };
