// renderer.js — everything on screen: the gallery wall, the twin framed
// pictures, found markers with their pop and sparkle, the remaining counter,
// timer, score, hint lantern button, level cards and the complete card.

import {
  PANEL_W, PANEL_H, fillRounded, roundedRect, circle, ring, ellipse, polygon,
  strokeLine, label, drawStar,
} from './paint-kit.js';
import { formatClock, streakLabel } from './scoring.js';
import { hintCooldownLeft, hintPulseActive } from './hints.js';
import { starsForScene, totalStars } from './progress.js';
import { SCENES } from './differences.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_LEFT_X = 28;
export const PANEL_RIGHT_X = 662;
export const PANEL_Y = 118;

export const PLAY_BUTTONS = [
  { id: 'hint', x: 796, y: 690, w: 196, h: 62 },
  { id: 'gallery', x: 1006, y: 690, w: 120, h: 62 },
  { id: 'restart', x: 1140, y: 690, w: 112, h: 62 },
];

export const COMPLETE_BUTTONS = [
  { id: 'next', x: 452, y: 588, w: 176, h: 58 },
  { id: 'replay', x: 642, y: 588, w: 132, h: 58 },
  { id: 'gallery', x: 788, y: 588, w: 132, h: 58 },
];

export function buttonAtPoint(buttons, x, y) {
  return buttons.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

export function galleryCardAtPoint(x, y) {
  for (let i = 0; i < SCENES.length; i++) {
    const card = galleryCardRect(i);
    if (x >= card.x && x <= card.x + card.w && y >= card.y && y <= card.y + card.h) return i;
  }
  return -1;
}

function galleryCardRect(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return { x: 36 + col * 412, y: 146 + row * 312, w: 392, h: 296 };
}

function drawGalleryWall(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#1b2440');
  grad.addColorStop(0.6, '#232f52');
  grad.addColorStop(1, '#171f38');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // faint gilt dots, like wallpaper in a quiet gallery
  ctx.fillStyle = 'rgba(232,182,76,0.10)';
  for (let x = 24; x < VIEW_W; x += 48) {
    for (let y = 22; y < VIEW_H; y += 48) {
      circle(ctx, x + ((y / 48) % 2) * 24, y, 2.2, 'rgba(232,182,76,0.10)');
    }
  }
  const vignette = ctx.createRadialGradient(640, 380, 320, 640, 400, 900);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(5,8,20,0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

function drawPill(ctx, x, y, w, h, fill, stroke) {
  fillRounded(ctx, x, y, w, h, h / 2, fill);
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    roundedRect(ctx, x, y, w, h, h / 2);
    ctx.stroke();
  }
}

function drawHud(ctx, state) {
  label(ctx, 'DOUBLE TAKE', 36, 40, 37, '#fdf3dc', 'left', '800', 'Georgia, serif');
  label(ctx, `${state.scene.name} — ${state.scene.place}`,
    38, 78, 19, '#b9c4e2', 'left', '600', 'Arial, sans-serif');

  // the remaining counter: the heart of the game, big and centre stage
  const remaining = state.active.length - state.found.size;
  drawPill(ctx, 452, 18, 376, 74, '#fdf3dc', '#e8b64c');
  label(ctx, `${remaining} of ${state.active.length} left`, 640, 46, 36, '#26304f', 'center', '800', 'Arial, sans-serif');
  const dotGap = 26;
  const dotsWidth = (state.active.length - 1) * dotGap;
  state.active.forEach((candidate, i) => {
    const dx = 640 - dotsWidth / 2 + i * dotGap;
    if (state.found.has(candidate.id)) {
      circle(ctx, dx, 76, 8, '#e4572e');
      label(ctx, '✓', dx, 77, 11, '#ffffff', 'center', '800', 'Arial, sans-serif');
    } else {
      ring(ctx, dx, 76, 7.5, '#8a93ad', 2.6);
    }
  });

  // timer and score boxes
  const lowTime = state.secondsLeft <= 30 && state.screen === 'playing';
  const pulse = lowTime ? 0.5 + 0.5 * Math.sin(state.nowMs * 0.008) : 0;
  drawPill(ctx, 856, 18, 150, 74, lowTime ? `rgba(190,50,40,${0.75 + pulse * 0.25})` : '#2c3a63', '#46578c');
  label(ctx, 'TIME', 931, 36, 14, '#9fb0d8', 'center', '800', 'Arial, sans-serif');
  label(ctx, formatClock(state.secondsLeft), 931, 66, 34, '#ffffff', 'center', '800', 'Arial, sans-serif');
  drawPill(ctx, 1020, 18, 232, 74, '#2c3a63', '#46578c');
  label(ctx, 'SCORE', 1136, 36, 14, '#9fb0d8', 'center', '800', 'Arial, sans-serif');
  label(ctx, String(state.score), 1104, 66, 34, '#ffd98a', 'center', '800', 'Arial, sans-serif');
  const streak = streakLabel(state.streak);
  if (streak) label(ctx, `${streak} ×${state.streak}`, 1196, 66, 17, '#ff9d76', 'center', '800', 'Arial, sans-serif');
}

function markerRadius(candidate) {
  return Math.max(27, Math.min(44, candidate.radius * 0.84));
}

function drawFoundMarkers(ctx, state, panelX) {
  for (const candidate of state.active) {
    if (!state.found.has(candidate.id)) continue;
    const foundAt = state.foundAt.get(candidate.id) || 0;
    const age = Math.min(1, (state.nowMs - foundAt) / 380);
    const pop = 1 + Math.sin(age * Math.PI) * 0.38 * (1 - age * 0.4);
    const r = markerRadius(candidate) * pop;
    const x = panelX + candidate.x;
    const y = PANEL_Y + candidate.y;
    ctx.save();
    ctx.shadowColor = 'rgba(20,20,40,0.45)';
    ctx.shadowBlur = 7;
    ring(ctx, x, y, r, '#ffffff', 8);
    ctx.restore();
    ring(ctx, x, y, r, '#e4572e', 4.6);
    // a small tick badge on the ring
    const bx = x + r * 0.72;
    const by = y - r * 0.72;
    circle(ctx, bx, by, 12, '#e4572e');
    ring(ctx, bx, by, 12, '#ffffff', 3);
    label(ctx, '✓', bx, by + 1, 14, '#ffffff', 'center', '800', 'Arial, sans-serif');
  }
}

function drawHintPulse(ctx, state, panelX) {
  if (!hintPulseActive(state.hint, state.elapsed)) return;
  const target = state.active.find((c) => c.id === state.hint.pulseId);
  if (!target || state.found.has(target.id)) return;
  const phase = (state.nowMs % 900) / 900;
  const x = panelX + target.x;
  const y = PANEL_Y + target.y;
  ring(ctx, x, y, 22 + phase * 34, `rgba(246,201,63,${(0.95 - phase * 0.8).toFixed(3)})`, 5);
  ring(ctx, x, y, 16 + phase * 20, `rgba(255,255,255,${(0.9 - phase * 0.75).toFixed(3)})`, 3);
  drawStar(ctx, x, y - 46 - Math.sin(state.nowMs * 0.006) * 4, 13, '#f6c93f');
}

function drawEffects(ctx, state) {
  for (const effect of state.effects) {
    const age = (state.nowMs - effect.startedAt) / 850;
    if (age < 0 || age > 1) continue;
    const panelX = effect.panel === 'right' ? PANEL_RIGHT_X : PANEL_LEFT_X;
    const x = panelX + effect.x;
    const y = PANEL_Y + effect.y;
    if (effect.kind === 'sparkle') {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + age * 0.7;
        const dist = 14 + age * 52;
        drawStar(ctx, x + Math.cos(a) * dist, y + Math.sin(a) * dist - age * 14,
          8 * (1 - age) + 2, i % 2 ? '#f6c93f' : '#ffffff');
      }
    } else if (effect.kind === 'wrong') {
      const fade = 1 - age;
      ctx.globalAlpha = fade;
      strokeLine(ctx, x - 17, y - 17, x + 17, y + 17, '#e23b3b', 8);
      strokeLine(ctx, x + 17, y - 17, x - 17, y + 17, '#e23b3b', 8);
      ring(ctx, x, y, 27, '#ffffff', 4);
      ctx.globalAlpha = 1;
    } else if (effect.kind === 'points') {
      ctx.globalAlpha = 1 - age * age;
      label(ctx, effect.text, x, y - 44 - age * 46, 27, '#ffe9a8', 'center', '800', 'Arial, sans-serif');
      ctx.globalAlpha = 1;
    }
  }
}

function drawPanel(ctx, state, side) {
  const panelX = side === 'right' ? PANEL_RIGHT_X : PANEL_LEFT_X;
  const shake = state.shakeUntil > state.nowMs && state.shakePanel === side
    ? Math.sin(state.nowMs * 0.09) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  // gilt frame with a soft drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  fillRounded(ctx, panelX - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 18, '#e8b64c');
  ctx.restore();
  fillRounded(ctx, panelX - 3, PANEL_Y - 3, PANEL_W + 6, PANEL_H + 6, 15, '#8a6538');
  ctx.save();
  roundedRect(ctx, panelX, PANEL_Y, PANEL_W, PANEL_H, 12);
  ctx.clip();
  ctx.translate(panelX, PANEL_Y);
  const activeIds = new Set(state.active.map((c) => c.id));
  state.scene.paint(ctx, (id) => side === 'right' && activeIds.has(id), state.nowMs);
  ctx.restore();
  drawFoundMarkers(ctx, state, panelX);
  drawHintPulse(ctx, state, panelX);
  // corner tag naming each twin
  const tag = side === 'right' ? 'THE TWIN' : 'ORIGINAL';
  drawPill(ctx, panelX + 14, PANEL_Y + 12, 118, 32, 'rgba(23,31,56,0.82)', 'rgba(232,182,76,0.8)');
  label(ctx, tag, panelX + 73, PANEL_Y + 29, 15, '#fdf3dc', 'center', '800', 'Arial, sans-serif');
  if (state.cursor.active && state.cursor.panel === side && state.screen === 'playing') {
    const cx = panelX + state.cursor.x;
    const cy = PANEL_Y + state.cursor.y;
    ring(ctx, cx, cy, 24, '#ffffff', 3.4);
    ring(ctx, cx, cy, 24, 'rgba(38,48,79,0.55)', 1.6);
    strokeLine(ctx, cx - 32, cy, cx - 14, cy, '#ffffff', 3.4);
    strokeLine(ctx, cx + 14, cy, cx + 32, cy, '#ffffff', 3.4);
    strokeLine(ctx, cx, cy - 32, cx, cy - 14, '#ffffff', 3.4);
    strokeLine(ctx, cx, cy + 14, cx, cy + 32, '#ffffff', 3.4);
  }
  ctx.restore();
}

function drawButton(ctx, button, text, options = {}) {
  const { fill = '#2c3a63', stroke = '#46578c', color = '#fdf3dc', size = 20, disabled = false } = options;
  ctx.save();
  if (disabled) ctx.globalAlpha = 0.55;
  fillRounded(ctx, button.x, button.y, button.w, button.h, 16, fill);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;
  roundedRect(ctx, button.x, button.y, button.w, button.h, 16);
  ctx.stroke();
  label(ctx, text, button.x + button.w / 2, button.y + button.h / 2 + 1, size, color, 'center', '800', 'Arial, sans-serif');
  ctx.restore();
}

function drawBottomBar(ctx, state) {
  label(ctx, 'Click a difference in either picture', 36, 706, 20, '#dbe4f7', 'left', '700', 'Arial, sans-serif');
  label(ctx, 'H hint  ·  arrows + Enter  ·  L gallery',
    36, 738, 16.5, '#93a5cc', 'left', '600', 'Arial, sans-serif');
  if (state.message) {
    drawPill(ctx, 386, 688, 392, 66, 'rgba(253,243,220,0.96)', '#e8b64c');
    label(ctx, state.message, 582, 722, 19, '#4a3a20', 'center', '700', 'Georgia, serif');
  }
  const cooldown = hintCooldownLeft(state.hint, state.elapsed);
  const hintButton = PLAY_BUTTONS[0];
  drawButton(ctx, hintButton, cooldown > 0 ? `Hint lantern ${cooldown}s` : '✦ Hint lantern  (H)', {
    fill: cooldown > 0 ? '#2c3a63' : '#b5791f', stroke: '#e8b64c', disabled: cooldown > 0, size: 19,
  });
  if (cooldown > 0) {
    const frac = 1 - cooldown / 20;
    fillRounded(ctx, hintButton.x + 10, hintButton.y + hintButton.h - 11,
      (hintButton.w - 20) * frac, 5, 3, '#f6c93f');
  }
  drawButton(ctx, PLAY_BUTTONS[1], 'Gallery', { size: 19 });
  drawButton(ctx, PLAY_BUTTONS[2], 'Restart', { size: 19 });
  label(ctx, isMuted() ? 'M sound off' : 'M sound on', 582, 772, 14, '#6f81ab', 'center', '600', 'Arial, sans-serif');
}

function drawStarsRow(ctx, cx, cy, earned, size, gap) {
  for (let i = 0; i < 3; i++) {
    drawStar(ctx, cx + (i - 1) * gap, cy, size, i < earned ? '#f6c93f' : 'rgba(200,208,230,0.32)');
    if (i < earned) drawStar(ctx, cx + (i - 1) * gap, cy, size * 0.55, '#ffe9a8');
  }
}

function drawGallery(ctx, state) {
  label(ctx, 'DOUBLE TAKE', 640, 52, 52, '#fdf3dc', 'center', '800', 'Georgia, serif');
  label(ctx, 'The Twinlight Gallery — six pictures, each with a twin that is not quite true',
    640, 96, 21, '#b9c4e2', 'center', '600', 'Arial, sans-serif');
  drawPill(ctx, 1052, 30, 192, 52, '#2c3a63', '#46578c');
  drawStar(ctx, 1086, 56, 15, '#f6c93f');
  label(ctx, `${totalStars(state.progress)} / 18 stars`, 1158, 57, 20, '#fdf3dc', 'center', '800', 'Arial, sans-serif');

  SCENES.forEach((scene, index) => {
    const card = galleryCardRect(index);
    const hovered = state.hoverCard === index;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = hovered ? 26 : 14;
    ctx.shadowOffsetY = 8;
    fillRounded(ctx, card.x, card.y, card.w, card.h, 18, hovered ? '#fdf3dc' : '#f3ead6');
    ctx.restore();
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = hovered ? 5 : 3;
    roundedRect(ctx, card.x, card.y, card.w, card.h, 18);
    ctx.stroke();
    // thumbnail: the real scene, cropped to a band
    ctx.save();
    roundedRect(ctx, card.x + 12, card.y + 12, card.w - 24, 168, 12);
    ctx.clip();
    ctx.translate(card.x + 12, card.y + 12 - 92);
    const scale = (card.w - 24) / PANEL_W;
    ctx.scale(scale, scale);
    scene.paint(ctx, () => false, state.nowMs);
    ctx.restore();
    drawPill(ctx, card.x + 22, card.y + 22, 104, 32, scene.accent, null);
    label(ctx, scene.grade.toUpperCase(), card.x + 74, card.y + 39, 15, '#ffffff', 'center', '800', 'Arial, sans-serif');
    label(ctx, `${index + 1}. ${scene.name}`, card.x + 20, card.y + 206, 25, '#26304f', 'left', '800', 'Georgia, serif');
    label(ctx, scene.blurb, card.x + 20, card.y + 234, 16.5, '#5d6a8c', 'left', '600', 'Arial, sans-serif');
    label(ctx, `Find ${scene.findCount}  ·  ${formatClock(scene.timeLimit)}`,
      card.x + 20, card.y + 266, 17, '#8a5a20', 'left', '800', 'Arial, sans-serif');
    drawStarsRow(ctx, card.x + card.w - 74, card.y + 262, starsForScene(state.progress, scene.id), 17, 40);
  });
  label(ctx, 'Click a picture — or press 1–6 — to start hunting. Every visit hides a fresh set of differences.',
    640, 782, 17, '#93a5cc', 'center', '600', 'Arial, sans-serif');
}

function drawEndCard(ctx, state) {
  ctx.fillStyle = 'rgba(10,14,30,0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const card = { x: 380, y: 168, w: 520, h: 492 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  fillRounded(ctx, card.x, card.y, card.w, card.h, 26, '#fdf3dc');
  ctx.restore();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 4;
  roundedRect(ctx, card.x, card.y, card.w, card.h, 26);
  ctx.stroke();

  if (state.screen === 'complete') {
    label(ctx, 'Scene Complete!', 640, 228, 44, '#26304f', 'center', '800', 'Georgia, serif');
    label(ctx, `${state.scene.name} — every difference found`, 640, 268, 20, '#5d6a8c', 'center', '600', 'Arial, sans-serif');
    const reveal = Math.min(3, Math.floor((state.nowMs - state.endedAt) / 260) + 1);
    drawStarsRow(ctx, 640, 330, Math.min(state.earnedStars, reveal), 40, 96);
  } else {
    label(ctx, "Time's Up", 640, 228, 44, '#26304f', 'center', '800', 'Georgia, serif');
    label(ctx, `${state.scene.name} — ${state.found.size} of ${state.active.length} found`,
      640, 268, 20, '#5d6a8c', 'center', '600', 'Arial, sans-serif');
    drawStarsRow(ctx, 640, 330, 0, 40, 96);
    label(ctx, 'The twin keeps its secrets… this time.', 640, 384, 19, '#8a5a20', 'center', '700', 'Georgia, serif');
  }

  const rows = [
    ['Time left', formatClock(state.secondsLeft)],
    ['Mistakes', String(state.mistakes)],
    ['Hints used', String(state.hint.used)],
    ['Best streak', `×${state.bestStreak}`],
    ['Score', String(state.score)],
  ];
  rows.forEach(([name, value], i) => {
    const y = 420 + i * 34;
    if (i === rows.length - 1) strokeLine(ctx, 452, y - 18, 828, y - 18, '#e3d3ae', 2.4);
    label(ctx, name, 452, y, 19, '#5d6a8c', 'left', '600', 'Arial, sans-serif');
    label(ctx, value, 828, y, 20, i === rows.length - 1 ? '#b5791f' : '#26304f', 'right', '800', 'Arial, sans-serif');
  });

  drawButton(ctx, COMPLETE_BUTTONS[0], state.screen === 'complete' ? 'Next scene ▸' : 'Try again', {
    fill: '#e4572e', stroke: '#c94f3d', color: '#ffffff', size: 21,
  });
  drawButton(ctx, COMPLETE_BUTTONS[1], 'Replay', { fill: '#fffaf0', stroke: '#d8c9a8', color: '#4a3a20', size: 19 });
  drawButton(ctx, COMPLETE_BUTTONS[2], 'Gallery', { fill: '#fffaf0', stroke: '#d8c9a8', color: '#4a3a20', size: 19 });
}

export function renderGame(ctx, state) {
  drawGalleryWall(ctx);
  if (state.screen === 'gallery') {
    drawGallery(ctx, state);
    return;
  }
  drawHud(ctx, state);
  drawPanel(ctx, state, 'left');
  drawPanel(ctx, state, 'right');
  drawEffects(ctx, state);
  drawBottomBar(ctx, state);
  if (state.screen === 'complete' || state.screen === 'timeup') drawEndCard(ctx, state);
}
