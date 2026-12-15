// scenes-more.js — the second shelf of the Twinlight Gallery: the workshop,
// the lantern-lit night street and the garden tea party. Same contract as
// scenes.js: paint(ctx, has, t), has(id) marks the altered right-hand panel.

import {
  PANEL_W, PANEL_H, seededRandom, fillRounded, roundedRect, circle, ring,
  ellipse, polygon, strokeLine, skyGradient, label, softShadow, drawCloud,
  drawBird, drawCat, drawPerson, drawLantern, drawCrate, drawFruitPile,
  drawTree, drawFlower, drawStar, drawSignBoard, drawClockFace, drawBunting,
} from './paint-kit.js';

function drawGear(ctx, x, y, r, teeth, color, hub, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    fillRounded(ctx, -r * 0.16, -r * 1.18, r * 0.32, r * 0.34, 3, color);
    ctx.restore();
  }
  circle(ctx, 0, 0, r, color);
  circle(ctx, 0, 0, r * 0.42, hub);
  circle(ctx, 0, 0, r * 0.18, color);
  ctx.restore();
}

export function paintClockWorkshop(ctx, has, t) {
  // warm plaster wall and floorboards
  skyGradient(ctx, '#e8d3ae', '#e2c491', '#caa06b');
  const rand = seededRandom(53);
  for (let i = 0; i < 26; i++) {
    ellipse(ctx, rand() * PANEL_W, rand() * 400, 26 + rand() * 40, 10 + rand() * 14, 'rgba(190,150,100,0.18)');
  }
  ctx.fillStyle = '#9a6b42';
  ctx.fillRect(0, 448, PANEL_W, 92);
  for (let x = 0; x < PANEL_W; x += 74) strokeLine(ctx, x, 448, x - 26, 540, 'rgba(90,55,30,0.5)', 4);
  strokeLine(ctx, 0, 448, PANEL_W, 448, '#6f4c2c', 5);
  ellipse(ctx, 295, 508, 210, 30, '#b5524a');
  ellipse(ctx, 295, 508, 176, 23, '#c96a5e');
  ellipse(ctx, 295, 508, 130, 16, '#d98a76');

  // arched window with rooftops and a bird that may leave
  fillRounded(ctx, 416, 52, 132, 196, 60, '#8a5a3b');
  fillRounded(ctx, 426, 62, 112, 176, 52, '#a8d4e6');
  circle(ctx, 506, 104, 18, '#ffd968');
  drawCloud(ctx, 466, 96, 0.45, 'rgba(255,255,255,0.9)');
  polygon(ctx, [[426, 238], [470, 186], [514, 238]], '#c96f4a');
  polygon(ctx, [[478, 238], [516, 198], [538, 238]], '#b5524a');
  strokeLine(ctx, 482, 62, 482, 238, '#8a5a3b', 6);
  strokeLine(ctx, 426, 150, 538, 150, '#8a5a3b', 6);
  if (!has('window-bird')) drawBird(ctx, 452, 118, 0.8, '#33506b');
  const curtain = has('curtain-color') ? '#2e8c9e' : '#c94f7c';
  polygon(ctx, [[426, 62], [458, 62], [446, 168], [426, 190]], curtain);
  polygon(ctx, [[538, 62], [506, 62], [518, 168], [538, 190]], curtain);

  // shelves of jars, books and tins (left wall)
  for (const shelfY of [150, 238]) {
    fillRounded(ctx, 34, shelfY, 216, 12, 4, '#8a5a3b');
    strokeLine(ctx, 52, shelfY + 12, 52, shelfY + 30, '#6f4c2c', 6);
    strokeLine(ctx, 232, shelfY + 12, 232, shelfY + 30, '#6f4c2c', 6);
  }
  const jarColors = ['#7bc96f', '#f2b134', '#c94f7c', '#5db8c9', '#e8763a'];
  jarColors.forEach((c, i) => {
    const x = 48 + i * 42;
    fillRounded(ctx, x, 104, 30, 46, 8, 'rgba(235,245,248,0.75)');
    fillRounded(ctx, x + 3, 122, 24, 25, 6, c);
    fillRounded(ctx, x + 4, 96, 22, 10, 3, '#8a5a3b');
  });
  const bookColors = ['#b5524a', '#2e7d8c', '#e8a13a', '#5f8c4a', '#7b5ea7', '#c94f7c', '#3a6ea5'];
  bookColors.forEach((c, i) => {
    const h = 52 + ((i * 13) % 18);
    const col = i === 3 && has('book-spine') ? '#e23b3b' : c;
    fillRounded(ctx, 44 + i * 27, 238 - h, 22, h, 3, col);
    fillRounded(ctx, 48 + i * 27, 238 - h + 8, 14, 5, 2, 'rgba(255,243,220,0.8)');
  });
  if (!has('brass-key')) { // a key hanging by the shelf
    ring(ctx, 238, 196, 10, '#c9962e', 5);
    strokeLine(ctx, 238, 206, 238, 238, '#c9962e', 6);
    strokeLine(ctx, 238, 228, 250, 228, '#c9962e', 5);
    strokeLine(ctx, 238, 238, 248, 238, '#c9962e', 5);
  }

  // great wall clock, centre
  drawClockFace(ctx, 330, 128, 62, has('workshop-clock') ? Math.PI / 2 : -Math.PI * 0.72,
    has('workshop-clock') ? -Math.PI / 2 : Math.PI * 0.16, '#7a4a2e', '#fff6e0');
  fillRounded(ctx, 312, 190, 36, 74, 8, '#8a5a3b');
  const swing = Math.sin(t * 0.0022) * 0.32;
  strokeLine(ctx, 330, 196, 330 + Math.sin(swing) * 52, 196 + Math.cos(swing) * 52, '#c9962e', 4);
  circle(ctx, 330 + Math.sin(swing) * 56, 196 + Math.cos(swing) * 56, 13, '#e8b64c');
  drawSignBoard(ctx, 330, 292, 118, 40, '#fff6e0', '#8a5a3b', has('tick-sign') ? 'TOCK' : 'TICK', '#7a4a2e', 25);

  // gears turning on the wall (same motion both panels)
  drawGear(ctx, 96, 322, 34, 9, '#c9962e', '#e8d3ae', t * 0.00035);
  drawGear(ctx, 162, 348, 24, 8, has('gear-color') ? '#5db8c9' : '#a97a4c', '#e8d3ae', -t * 0.0005);
  if (!has('missing-gear')) drawGear(ctx, 62, 386, 20, 8, '#8a8fa3', '#e8d3ae', t * 0.0006);

  // workbench with tools, lamp and a half-mended clock
  fillRounded(ctx, 150, 402, 400, 20, 5, '#8a5a3b');
  fillRounded(ctx, 168, 422, 18, 72, 4, '#6f4c2c');
  fillRounded(ctx, 512, 422, 18, 72, 4, '#6f4c2c');
  fillRounded(ctx, 196, 432, 300, 12, 4, '#7a5233');
  drawClockFace(ctx, 256, 368, 34, -Math.PI / 3, Math.PI * 0.7, '#5d4a6b', '#fdf3dc');
  fillRounded(ctx, 238, 398, 36, 8, 3, '#5d4a6b');
  for (let i = 0; i < 5; i++) { // screwdrivers in a row
    const x = 322 + i * 26;
    strokeLine(ctx, x, 398, x + 8, 366, '#9aa5b1', 4);
    fillRounded(ctx, x - 4, 392, 12, 14, 5, ['#e4572e', '#2e8c9e', '#f2b134', '#7bc96f', '#c94f7c'][i]);
  }
  // blueprint sheet
  ctx.save();
  ctx.translate(452, 382);
  ctx.rotate(-0.06);
  fillRounded(ctx, -52, -34, 104, 68, 4, '#33507a');
  ring(ctx, -18, 0, 20, '#cfe4f2', 3);
  ring(ctx, 24, -10, 12, '#cfe4f2', 3);
  strokeLine(ctx, -44, 24, 44, 24, '#cfe4f2', 3);
  strokeLine(ctx, -44, -26, 10, -26, '#cfe4f2', 3);
  ctx.restore();
  // desk lamp
  strokeLine(ctx, 540, 402, 516, 330, '#3a3f55', 7);
  strokeLine(ctx, 516, 330, 484, 306, '#3a3f55', 7);
  polygon(ctx, [[458, 322], [486, 288], [512, 314], [488, 336]], has('lamp-shade') ? '#2e8c9e' : '#e8a13a');
  circle(ctx, 484, 326, 30, 'rgba(255,220,140,0.30)');
  circle(ctx, 484, 326, 9, '#ffe9a8');
  ellipse(ctx, 540, 404, 24, 7, '#3a3f55');

  // stool, toolbox, sleeping cat
  ellipse(ctx, 206, 452, 34, 11, '#a97a4c');
  strokeLine(ctx, 186, 458, 178, 498, '#7a5233', 7);
  strokeLine(ctx, 226, 458, 234, 498, '#7a5233', 7);
  fillRounded(ctx, 36, 462, 104, 46, 8, '#b5524a');
  fillRounded(ctx, 36, 462, 104, 14, 7, '#96423c');
  ctx.beginPath();
  ctx.arc(88, 462, 24, Math.PI, 0);
  ctx.strokeStyle = '#6f4c2c';
  ctx.lineWidth = 6;
  ctx.stroke();
  fillRounded(ctx, 78, 478, 20, 14, 3, '#e8b64c');
  if (!has('workshop-cat')) drawCat(ctx, 492, 492, 1.1, '#d98a4a', '#8a5228');
  drawPerson(ctx, 392, 372, 0.9, '#5f8c4a', '#f2c49b', '#8a5a3b');
}

export function paintLanternRow(ctx, has, t) {
  skyGradient(ctx, '#1c2447', '#2e3a68', '#4a4a78');
  const rand = seededRandom(71);
  for (let i = 0; i < 56; i++) circle(ctx, rand() * PANEL_W, rand() * 190, 1.7, 'rgba(255,246,214,0.8)');
  circle(ctx, 72, 64, 24, '#fdf3d8');
  circle(ctx, 84, 56, 20, '#232c52');

  // shopfront buildings
  const shops = [
    { x: 6, w: 150, h: 330, wall: '#4a3a5e', roof: '#33264a' },
    { x: 162, w: 158, h: 368, wall: '#5e3a44', roof: '#40262e' },
    { x: 326, w: 140, h: 318, wall: '#33506b', roof: '#22384c' },
    { x: 472, w: 118, h: 356, wall: '#5e4a2e', roof: '#40321e' },
  ];
  const litWindows = new Set(['0-1', '0-3', '1-0', '1-2', '1-4', '2-1', '2-3', '3-0', '3-2']);
  shops.forEach((shop, si) => {
    const top = 448 - shop.h;
    fillRounded(ctx, shop.x, top, shop.w, shop.h, 4, shop.wall);
    polygon(ctx, [[shop.x - 6, top + 4], [shop.x + shop.w / 2, top - 40], [shop.x + shop.w + 6, top + 4]], shop.roof);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        const wx = shop.x + 22 + col * (shop.w - 74);
        const wy = top + 34 + row * 62;
        let lit = litWindows.has(`${si}-${row * 2 + col}`);
        if (si === 1 && row === 1 && col === 0 && has('dark-window')) lit = false;
        fillRounded(ctx, wx, wy, 34, 44, 4, lit ? '#ffd98a' : '#232c4a');
        strokeLine(ctx, wx + 17, wy, wx + 17, wy + 44, 'rgba(40,30,50,0.55)', 3);
        strokeLine(ctx, wx, wy + 22, wx + 34, wy + 22, 'rgba(40,30,50,0.55)', 3);
        if (lit && (si + row + col) % 3 === 0) { // a plant on the sill
          fillRounded(ctx, wx + 9, wy + 34, 16, 10, 3, '#b5524a');
          circle(ctx, wx + 17, wy + 30, 9, '#3f7d4e');
        }
      }
    }
  });

  // noodle shop sign and awning, centre
  drawSignBoard(ctx, 241, 300, 150, 46, '#fff3dc', '#c94f3d', has('noodle-sign') ? 'DUMPLING' : 'NOODLES', '#a83a2e', has('noodle-sign') ? 24 : 27);
  const awn = has('street-awning') ? '#2e8c9e' : '#c94f3d';
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[176 + i * 26, 356], [202 + i * 26, 356], [198 + i * 26, 328], [180 + i * 26, 328]],
      i % 2 ? '#fff3dc' : awn);
  }
  fillRounded(ctx, 186, 356, 110, 92, 4, '#ffe9c4');
  strokeLine(ctx, 241, 356, 241, 448, '#8a5a3b', 5);
  for (let i = 0; i < 3; i++) { // steaming bowls in the window
    const bx = 206 + i * 36;
    ctx.beginPath();
    ctx.arc(bx, 412, 14, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#2e7d8c';
    ctx.fill();
    const steam = Math.sin(t * 0.004 + i * 2) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 4, 394);
    ctx.quadraticCurveTo(bx - 8 + steam, 382, bx - 3, 372);
    ctx.strokeStyle = 'rgba(150,150,170,0.75)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // bookshop window right, poster left
  fillRounded(ctx, 492, 356, 84, 92, 4, '#cfe4f2');
  for (let i = 0; i < 6; i++) fillRounded(ctx, 500 + i * 12, 392 - (i % 3) * 6, 9, 34 + (i % 3) * 6, 2,
    ['#b5524a', '#2e7d8c', '#e8a13a', '#5f8c4a', '#7b5ea7', '#c94f7c'][i]);
  fillRounded(ctx, 492, 426, 84, 8, 3, '#8a5a3b');
  fillRounded(ctx, 30, 330, 62, 84, 4, '#f6efe2');
  if (has('poster-art')) {
    circle(ctx, 61, 362, 16, '#f2b134');
    circle(ctx, 69, 356, 13, '#f6efe2');
  } else {
    drawStar(ctx, 61, 362, 19, '#e4572e');
  }
  fillRounded(ctx, 40, 390, 42, 6, 3, '#9aa5b1');
  fillRounded(ctx, 46, 402, 30, 6, 3, '#9aa5b1');

  // strings of lanterns across the street
  strokeLine(ctx, 10, 150, 300, 118, 'rgba(20,20,40,0.6)', 3);
  strokeLine(ctx, 300, 118, 584, 146, 'rgba(20,20,40,0.6)', 3);
  const lanternSpots = [[70, 162], [150, 148], [232, 138], [368, 132], [452, 140], [530, 156]];
  lanternSpots.forEach(([x, y], i) => {
    if (i === 4 && has('street-lantern')) return;
    const flicker = 0.85 + 0.15 * Math.sin(t * 0.005 + i * 1.8);
    circle(ctx, x, y, 30 * flicker, 'rgba(255,190,110,0.20)');
    drawLantern(ctx, x, y, 1.05, ['#e4572e', '#f2b134', '#c94f7c', '#2e8c9e'][i % 4], false);
  });
  drawBunting(ctx, 330, 300, 462, 292, 24, ['#f2b134', '#e4572e', '#2e8c9e'], 6);

  // street, puddles, lamps
  ctx.fillStyle = '#2c3352';
  ctx.fillRect(0, 448, PANEL_W, 92);
  for (let i = 0; i < 12; i++) ellipse(ctx, 30 + i * 50, 470 + (i % 3) * 22, 22, 5, 'rgba(140,160,220,0.20)');
  ellipse(ctx, 150, 502, 62, 10, 'rgba(255,200,130,0.28)');
  ellipse(ctx, 440, 516, 74, 11, 'rgba(255,200,130,0.22)');
  for (const lx of [118, 472]) {
    strokeLine(ctx, lx, 448, lx, 338, '#1d2745', 7);
    circle(ctx, lx, 326, 34, 'rgba(255,220,150,0.24)');
    circle(ctx, lx, 326, 13, lx === 472 && has('lamp-glow') ? '#8fd8e8' : '#ffe9a8');
    polygon(ctx, [[lx - 18, 316], [lx + 18, 316], [lx, 296]], '#1d2745');
  }

  // bicycle with a basket of flowers
  const bx = 330;
  const by = 492;
  ring(ctx, bx - 42, by, 26, '#d8dee9', 5);
  ring(ctx, bx + 48, by, 26, '#d8dee9', 5);
  strokeLine(ctx, bx - 42, by, bx - 4, by - 38, '#e4572e', 6);
  strokeLine(ctx, bx - 4, by - 38, bx + 38, by - 34, '#e4572e', 6);
  strokeLine(ctx, bx + 38, by - 34, bx + 48, by, '#e4572e', 6);
  strokeLine(ctx, bx - 4, by - 38, bx + 6, by, '#e4572e', 6);
  strokeLine(ctx, bx + 6, by, bx - 42, by, '#c94f3d', 5);
  strokeLine(ctx, bx - 14, by - 44, bx + 4, by - 44, '#3a2c22', 7);
  strokeLine(ctx, bx + 38, by - 34, bx + 46, by - 52, '#3a2c22', 5);
  fillRounded(ctx, bx + 40, by - 48, 34, 26, 5, '#b98a58');
  if (!has('bike-flowers')) {
    drawFlower(ctx, bx + 48, by - 52, 0.85, '#e87aa1', '#ffe9a8');
    drawFlower(ctx, bx + 62, by - 56, 0.95, '#f2b134', '#a83a2e');
    drawFlower(ctx, bx + 72, by - 50, 0.8, '#c94f7c', '#ffe9a8');
  }

  drawPerson(ctx, 196, 452, 1.0, '#2e8c9e', '#f2c49b', '#f2b134');
  ellipse(ctx, 196, 398, 40, 12, has('umbrella-color') ? '#7b5ea7' : '#e4572e');
  strokeLine(ctx, 196, 398, 196, 440, '#3a2c22', 4);
  if (!has('street-cat')) drawCat(ctx, 86, 492, 1.0, '#3a3f5e', '#1a1e33');
  drawCrate(ctx, 500, 478, 76, 46, '#8a6a48', '#5f4630');
  drawFruitPile(ctx, 516, 474, 3, 2, 11, ['#f28c28', '#ffb347'], 19);
}

export function paintGardenTea(ctx, has, t) {
  skyGradient(ctx, '#9fd8ef', '#d8f2e4', '#fdf6d8');
  circle(ctx, 84, 70, 32, '#ffd968');
  circle(ctx, 84, 70, 46, 'rgba(255,217,104,0.30)');
  const drift = Math.sin(t * 0.00013) * 9;
  drawCloud(ctx, 250 + drift, 58, 0.85, 'rgba(255,255,255,0.95)');
  drawCloud(ctx, 470 - drift, 84, 0.65, 'rgba(255,255,255,0.9)');
  drawBird(ctx, 360, 70, 0.8, '#3c6e5e');
  drawBird(ctx, 398, 90, 0.6, '#3c6e5e');

  // hedge and fence
  ctx.fillStyle = '#4a8c5a';
  ctx.fillRect(0, 238, PANEL_W, 120);
  const rand = seededRandom(37);
  for (let i = 0; i < 110; i++) {
    circle(ctx, rand() * PANEL_W, 244 + rand() * 108, 9 + rand() * 12,
      ['#3f7d4e', '#57a068', '#6cb87c'][i % 3]);
  }
  for (let x = 14; x < PANEL_W; x += 44) {
    fillRounded(ctx, x, 196, 16, 62, 6, '#f6efe2');
    polygon(ctx, [[x, 200], [x + 8, 186], [x + 16, 200]], '#f6efe2');
  }
  fillRounded(ctx, 0, 216, PANEL_W, 10, 4, '#e8dcc2');
  // climbing roses on the hedge
  for (let i = 0; i < 16; i++) {
    drawFlower(ctx, 26 + ((i * 71) % 540), 258 + ((i * 47) % 84), 0.72,
      ['#e87aa1', '#f2b134', '#ffffff'][i % 3], '#c94f3d');
  }

  // lawn
  ctx.fillStyle = '#7cc47f';
  ctx.fillRect(0, 358, PANEL_W, 182);
  ellipse(ctx, 295, 486, 320, 86, '#8fd194');
  const grass = seededRandom(43);
  for (let i = 0; i < 70; i++) {
    const x = grass() * PANEL_W;
    const y = 376 + grass() * 156;
    strokeLine(ctx, x, y, x - 3, y - 11, 'rgba(50,120,70,0.55)', 2.6);
    strokeLine(ctx, x, y, x + 4, y - 13, 'rgba(50,120,70,0.45)', 2.6);
  }
  // stepping stones
  [[120, 512], [196, 496], [276, 512], [356, 496], [436, 512]].forEach(([x, y]) => {
    ellipse(ctx, x, y, 34, 12, '#d8d2c2');
    ellipse(ctx, x - 6, y - 3, 22, 8, '#e8e2d2');
  });

  // apple tree left, birdhouse on a post right
  drawTree(ctx, 92, 386, 1.35, ['#3f7d4e', '#57a068', '#6cb87c', '#4a8c5a']);
  const apples = [[58, 262], [104, 238], [128, 288], [76, 312], [118, 330], [44, 300]];
  apples.forEach(([x, y], i) => {
    if (i === 2 && has('tree-apple')) return;
    circle(ctx, x, y, 9, '#e23b3b');
    circle(ctx, x - 3, y - 3, 3, 'rgba(255,255,255,0.55)');
  });
  strokeLine(ctx, 500, 452, 500, 330, '#7a5233', 9);
  fillRounded(ctx, 466, 272, 68, 62, 6, '#f2b134');
  polygon(ctx, [[458, 276], [500, 238], [542, 276]], has('birdhouse-roof') ? '#2e8c9e' : '#c94f3d');
  circle(ctx, 500, 300, 14, '#5a3a28');
  strokeLine(ctx, 486, 324, 514, 324, '#7a5233', 5);
  if (!has('birdhouse-bird')) {
    ellipse(ctx, 500, 306, 10, 8, '#5db8c9');
    circle(ctx, 508, 298, 6.5, '#5db8c9');
    polygon(ctx, [[514, 298], [522, 301], [514, 304]], '#f28c28');
  }

  // sunflowers along the hedge
  const sunflowers = [[196, 330], [238, 348], [402, 340], [442, 356]];
  sunflowers.forEach(([x, y], i) => {
    strokeLine(ctx, x, y + 74, x, y, '#3f7d4e', 6);
    ellipse(ctx, x - 14, y + 40, 14, 7, '#57a068', -0.6);
    if (i === 1 && has('sunflower-head')) return;
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 19, y + Math.sin(a) * 19, 11, 6, '#f6c93f', a);
    }
    circle(ctx, x, y, 14, '#7a4a2e');
    circle(ctx, x - 4, y - 4, 3, '#5a3620');
    circle(ctx, x + 5, y + 3, 3, '#5a3620');
  });

  // tea table centre
  softShadow(ctx, 300, 492, 128, 18, 0.20);
  fillRounded(ctx, 292, 428, 16, 58, 5, '#8a8fa3');
  ellipse(ctx, 300, 490, 44, 10, '#6f7488');
  ellipse(ctx, 300, 424, 126, 30, '#ffffff');
  ellipse(ctx, 300, 418, 126, 30, '#fdf6ec');
  for (let i = 0; i < 9; i++) { // scalloped cloth edge
    const a = (i / 8) * Math.PI;
    circle(ctx, 300 - Math.cos(a) * 118, 424 + Math.sin(a) * 24, 11, '#f6e3d8');
  }
  // teapot
  const pot = has('teapot-color') ? '#7b5ea7' : '#2e8c9e';
  ellipse(ctx, 262, 398, 34, 26, pot);
  polygon(ctx, [[232, 398], [206, 382], [214, 368], [238, 386]], pot);
  ctx.beginPath();
  ctx.arc(300, 396, 17, -1.1, 1.1);
  ctx.strokeStyle = pot;
  ctx.lineWidth = 8;
  ctx.stroke();
  fillRounded(ctx, 248, 368, 28, 10, 5, pot);
  circle(ctx, 262, 364, 7, '#f2b134');
  drawFlower(ctx, 262, 400, 0.8, '#ffffff', '#f2b134');
  // cups and cake stand
  const cupSpots = [[336, 404], [368, 416], [228, 420]];
  cupSpots.forEach(([x, y], i) => {
    if (i === 1 && has('missing-cup')) return;
    ellipse(ctx, x, y + 10, 17, 5, '#d8e4ec');
    fillRounded(ctx, x - 13, y - 8, 26, 18, 6, ['#e87aa1', '#5db8c9', '#f2b134'][i]);
    ellipse(ctx, x, y - 8, 13, 4.5, '#8a5a3b');
  });
  strokeLine(ctx, 300, 420, 300, 392, '#c9ccd8', 6);
  ellipse(ctx, 300, 392, 40, 10, '#e8ecf4');
  polygon(ctx, [[272, 390], [328, 390], [316, 362], [284, 362]], '#f6d8e8');
  fillRounded(ctx, 284, 362, 32, 9, 4, '#e87aa1');
  circle(ctx, 300, 356, 8, '#e23b3b');
  strokeLine(ctx, 300, 350, 306, 340, '#3f7d4e', 3);

  // chairs, a sun hat that may move, watering can, sign
  for (const cx of [150, 452]) {
    fillRounded(ctx, cx - 26, 420, 52, 12, 5, '#b98a58');
    fillRounded(ctx, cx - 26, 366, 12, 58, 5, '#a97a4c');
    fillRounded(ctx, cx + 14, 366, 12, 58, 5, '#a97a4c');
    fillRounded(ctx, cx - 26, 378, 52, 10, 4, '#b98a58');
    strokeLine(ctx, cx - 20, 432, cx - 24, 478, '#8a6538', 7);
    strokeLine(ctx, cx + 20, 432, cx + 24, 478, '#8a6538', 7);
  }
  if (!has('garden-hat')) {
    ellipse(ctx, 150, 414, 34, 10, '#f6e3a1');
    ellipse(ctx, 150, 406, 19, 12, '#f2d67c');
    fillRounded(ctx, 132, 410, 36, 7, 3, '#c94f7c');
  }
  const can = has('watering-can') ? '#e8763a' : '#5f8c4a';
  fillRounded(ctx, 96, 470, 52, 40, 10, can);
  polygon(ctx, [[96, 486], [62, 462], [72, 452], [100, 474]], can);
  circle(ctx, 66, 456, 9, can);
  ctx.beginPath();
  ctx.arc(122, 468, 20, Math.PI, 0);
  ctx.strokeStyle = can;
  ctx.lineWidth = 7;
  ctx.stroke();
  drawSignBoard(ctx, 500, 492, 118, 40, '#fff6e0', '#57a068', has('garden-sign') ? 'TULIPS' : 'ROSES', '#3f7d4e', 24);
  strokeLine(ctx, 500, 512, 500, 536, '#7a5233', 6);

  // butterflies drifting (same path both panels; one may change colour)
  const flutter = (cx, cy, phase, color) => {
    const x = cx + Math.sin(t * 0.0009 + phase) * 26;
    const y = cy + Math.cos(t * 0.0013 + phase) * 14;
    const flap = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.012 + phase));
    ellipse(ctx, x - 11 * flap, y - 5, 12 * flap, 8, color, -0.5);
    ellipse(ctx, x + 11 * flap, y - 5, 12 * flap, 8, color, 0.5);
    ellipse(ctx, x - 9 * flap, y + 7, 9 * flap, 6.5, color, 0.5);
    ellipse(ctx, x + 9 * flap, y + 7, 9 * flap, 6.5, color, -0.5);
    ellipse(ctx, x, y, 3.4, 11, '#3a3f55');
  };
  flutter(210, 190, 0, has('butterfly-color') ? '#5db8c9' : '#e87aa1');
  flutter(392, 160, 2.4, '#f2b134');
  if (!has('garden-cat')) drawCat(ctx, 372, 496, 1.0, '#f0e6da', '#8a7a68');
  for (let i = 0; i < 8; i++) {
    drawFlower(ctx, 40 + i * 72, 526, 0.85, ['#e87aa1', '#f6c93f', '#ffffff', '#c94f7c'][i % 4], '#f28c28');
  }
}
