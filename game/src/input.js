// input.js — mouse and keyboard, translated into gallery coordinates.
// Click either twin to guess; arrow keys move an aiming ring and Enter
// guesses with it, so the whole hunt is playable from the keyboard too.

import { VIEW_W, VIEW_H, PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_Y } from './renderer.js';
import { PANEL_W, PANEL_H } from './paint-kit.js';

// The canvas letterboxes the 1280x800 stage; this maps a browser event
// back into stage coordinates.
export function stagePointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const offsetX = (rect.width - VIEW_W * scale) / 2;
  const offsetY = (rect.height - VIEW_H * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}

// Which twin (if any) a stage point falls in, and where inside it.
export function panelPointAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= PANEL_LEFT_X && x <= PANEL_LEFT_X + PANEL_W) {
    return { panel: 'left', x: x - PANEL_LEFT_X, y: y - PANEL_Y };
  }
  if (x >= PANEL_RIGHT_X && x <= PANEL_RIGHT_X + PANEL_W) {
    return { panel: 'right', x: x - PANEL_RIGHT_X, y: y - PANEL_Y };
  }
  return null;
}

export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = stagePointFromEvent(canvas, event);
    handlers.onStageClick(point.x, point.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = stagePointFromEvent(canvas, event);
    handlers.onStageHover(point.x, point.y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    handlers.onKey(key, event.shiftKey);
  });
}

export const AIM_STEP = 26;
export const AIM_STEP_FINE = 7;

export function moveAimCursor(cursor, key, fine) {
  const step = fine ? AIM_STEP_FINE : AIM_STEP;
  cursor.active = true;
  if (key === 'arrowleft') cursor.x -= step;
  if (key === 'arrowright') cursor.x += step;
  if (key === 'arrowup') cursor.y -= step;
  if (key === 'arrowdown') cursor.y += step;
  if (cursor.x < 0 && cursor.panel === 'right') { cursor.panel = 'left'; cursor.x += PANEL_W; }
  if (cursor.x > PANEL_W && cursor.panel === 'left') { cursor.panel = 'right'; cursor.x -= PANEL_W; }
  cursor.x = Math.max(8, Math.min(PANEL_W - 8, cursor.x));
  cursor.y = Math.max(8, Math.min(PANEL_H - 8, cursor.y));
  return cursor;
}
