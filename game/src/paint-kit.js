// paint-kit.js — small canvas drawing helpers shared by every scene painter.
// All coordinates are in panel space: a picture is 590 x 540 units.

export const PANEL_W = 590;
export const PANEL_H = 540;

export function seededRandom(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function skyGradient(ctx, top, middle, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, middle);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = '700', family = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.18) {
  ellipse(ctx, x, y, rx, ry, `rgba(20,24,40,${alpha})`);
}

export function drawCloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, color);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 28 * scale, 13 * scale, color);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 30 * scale, 14 * scale, color);
  ellipse(ctx, x + 4 * scale, y - 12 * scale, 27 * scale, 16 * scale, color);
}

export function drawBird(ctx, x, y, scale, color) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawCat(ctx, x, y, scale, body, dark) {
  ellipse(ctx, x, y, 26 * scale, 15 * scale, body);                    // loaf body
  circle(ctx, x - 20 * scale, y - 14 * scale, 13 * scale, body);       // head
  polygon(ctx, [[x - 31 * scale, y - 22 * scale], [x - 27 * scale, y - 36 * scale], [x - 19 * scale, y - 25 * scale]], body);
  polygon(ctx, [[x - 16 * scale, y - 25 * scale], [x - 10 * scale, y - 37 * scale], [x - 6 * scale, y - 22 * scale]], body);
  circle(ctx, x - 24 * scale, y - 15 * scale, 2.2 * scale, dark);
  circle(ctx, x - 15 * scale, y - 15 * scale, 2.2 * scale, dark);
  ctx.beginPath();                                                      // tail curl
  ctx.arc(x + 28 * scale, y - 4 * scale, 13 * scale, -0.4, 2.4);
  ctx.strokeStyle = body;
  ctx.lineWidth = 7 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
  strokeLine(ctx, x + 34 * scale, y - 14 * scale, x + 40 * scale, y - 10 * scale, dark, 4 * scale);
}

export function drawPerson(ctx, x, y, scale, coat, skin, hat) {
  softShadow(ctx, x, y + 52 * scale, 20 * scale, 6 * scale, 0.16);
  polygon(ctx, [[x - 15 * scale, y + 50 * scale], [x - 10 * scale, y - 6 * scale], [x + 10 * scale, y - 6 * scale], [x + 15 * scale, y + 50 * scale]], coat);
  circle(ctx, x, y - 20 * scale, 12 * scale, skin);
  ellipse(ctx, x, y - 29 * scale, 17 * scale, 5 * scale, hat);
  fillRounded(ctx, x - 10 * scale, y - 42 * scale, 20 * scale, 14 * scale, 5 * scale, hat);
  strokeLine(ctx, x - 11 * scale, y + 4 * scale, x - 22 * scale, y + 28 * scale, coat, 8 * scale);
  strokeLine(ctx, x + 11 * scale, y + 4 * scale, x + 22 * scale, y + 24 * scale, coat, 8 * scale);
}

export function drawLantern(ctx, x, y, scale, color, glow) {
  if (glow) circle(ctx, x, y, 26 * scale, 'rgba(255,214,120,0.30)');
  fillRounded(ctx, x - 11 * scale, y - 15 * scale, 22 * scale, 30 * scale, 9 * scale, color);
  strokeLine(ctx, x - 11 * scale, y - 5 * scale, x + 11 * scale, y - 5 * scale, 'rgba(90,40,20,0.35)', 2 * scale);
  strokeLine(ctx, x - 11 * scale, y + 6 * scale, x + 11 * scale, y + 6 * scale, 'rgba(90,40,20,0.35)', 2 * scale);
  fillRounded(ctx, x - 6 * scale, y - 20 * scale, 12 * scale, 6 * scale, 2 * scale, '#5b3a29');
  strokeLine(ctx, x, y + 15 * scale, x, y + 24 * scale, '#c94f3d', 3 * scale);
}

export function drawCrate(ctx, x, y, w, h, wood, dark) {
  fillRounded(ctx, x, y, w, h, 4, wood);
  strokeLine(ctx, x + 3, y + h * 0.36, x + w - 3, y + h * 0.36, dark, 3);
  strokeLine(ctx, x + 3, y + h * 0.68, x + w - 3, y + h * 0.68, dark, 3);
  strokeLine(ctx, x + w * 0.5, y + 3, x + w * 0.5, y + h - 3, dark, 3);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 3;
  roundedRect(ctx, x, y, w, h, 4);
  ctx.stroke();
}

export function drawFruitPile(ctx, x, y, cols, rows, r, colors, seed) {
  const rand = seededRandom(seed);
  for (let row = rows - 1; row >= 0; row--) {
    for (let col = 0; col < cols; col++) {
      const fx = x + col * r * 1.72 + (row % 2) * r * 0.8 + (rand() - 0.5) * 3;
      const fy = y - row * r * 1.45;
      circle(ctx, fx, fy, r, colors[Math.floor(rand() * colors.length)]);
      circle(ctx, fx - r * 0.32, fy - r * 0.34, r * 0.30, 'rgba(255,255,255,0.45)');
    }
  }
}

export function drawTree(ctx, x, y, scale, greens, trunk = '#6b4630') {
  fillRounded(ctx, x - 7 * scale, y - 58 * scale, 14 * scale, 62 * scale, 5 * scale, trunk);
  const blobs = [[0, -105, 46], [-36, -78, 34], [36, -78, 34], [-16, -128, 34], [20, -126, 32], [0, -72, 38]];
  blobs.forEach(([dx, dy, r], i) => circle(ctx, x + dx * scale, y + dy * scale, r * scale, greens[i % greens.length]));
}

export function drawPine(ctx, x, y, scale, greens, trunk = '#5a3d2a') {
  fillRounded(ctx, x - 6 * scale, y - 34 * scale, 12 * scale, 38 * scale, 4 * scale, trunk);
  for (let i = 0; i < 4; i++) {
    const w = (58 - i * 11) * scale;
    const baseY = y - 22 * scale - i * 34 * scale;
    polygon(ctx, [[x - w, baseY], [x + w, baseY], [x, baseY - 52 * scale]], greens[i % greens.length]);
  }
}

export function drawFlower(ctx, x, y, scale, petal, center) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 8 * scale, y + Math.sin(a) * 8 * scale, 7 * scale, 5 * scale, petal, a);
  }
  circle(ctx, x, y, 5 * scale, center);
}

export function drawStar(ctx, x, y, r, color, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i / 10) * Math.PI * 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function drawSignBoard(ctx, x, y, w, h, board, edge, text, textColor, size = 24) {
  fillRounded(ctx, x - w / 2, y - h / 2, w, h, 8, board);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  roundedRect(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 6);
  ctx.stroke();
  label(ctx, text, x, y + 1, size, textColor, 'center', '800', 'Arial, sans-serif');
}

export function drawClockFace(ctx, x, y, r, hourAngle, minuteAngle, rim, face) {
  circle(ctx, x, y, r, rim);
  circle(ctx, x, y, r - 6, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13),
      x + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), '#4a3b2c', 2.4);
  }
  strokeLine(ctx, x, y, x + Math.cos(hourAngle) * (r - 20), y + Math.sin(hourAngle) * (r - 20), '#33261a', 5);
  strokeLine(ctx, x, y, x + Math.cos(minuteAngle) * (r - 12), y + Math.sin(minuteAngle) * (r - 12), '#33261a', 3.4);
  circle(ctx, x, y, 4.5, '#c94f3d');
}

export function drawBunting(ctx, x1, y1, x2, y2, sag, colors, count = 9) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(70,45,30,0.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t0 = (i + 0.12) / count;
    const t1 = (i + 0.88) / count;
    const point = (t) => {
      const mx = (x1 + x2) / 2;
      const my = Math.max(y1, y2) + sag;
      return [
        (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2,
        (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2,
      ];
    };
    const [ax, ay] = point(t0);
    const [bx, by] = point(t1);
    polygon(ctx, [[ax, ay], [bx, by], [(ax + bx) / 2, (ay + by) / 2 + 24]], colors[i % colors.length]);
  }
}
