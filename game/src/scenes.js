// scenes.js — the six hand-drawn pictures of the Twinlight Gallery.
// Every scene is painted procedurally, twice: once plain (left) and once with
// the chosen differences applied (right). paint(ctx, has, t) receives has(id),
// true only in the right-hand picture for each active difference, so the two
// panels are identical except exactly where a difference lives. Ambient motion
// (drifting clouds, flickering fire, blinking lamps) uses the same clock t in
// both panels, so motion itself never gives a difference away.

import {
  PANEL_W, PANEL_H, seededRandom, fillRounded, roundedRect, circle, ring,
  ellipse, polygon, strokeLine, skyGradient, label, softShadow, drawCloud,
  drawBird, drawCat, drawPerson, drawLantern, drawCrate, drawFruitPile,
  drawTree, drawPine, drawFlower, drawStar, drawSignBoard, drawClockFace,
  drawBunting,
} from './paint-kit.js';

export function paintMarketMorning(ctx, has, t) {
  skyGradient(ctx, '#8fd0e8', '#cdeef2', '#fdf0d2');
  circle(ctx, 512, 66, 34, '#ffd968');
  circle(ctx, 512, 66, 46, 'rgba(255,217,104,0.30)');
  const drift = Math.sin(t * 0.00012) * 10;
  drawCloud(ctx, 96 + drift, 58, 0.9, 'rgba(255,255,255,0.92)');
  drawCloud(ctx, 356 - drift, 42, 0.7, 'rgba(255,255,255,0.85)');
  drawBird(ctx, 196, 66, 0.8, '#3c5a6e');
  drawBird(ctx, 238, 84, 0.6, '#3c5a6e');
  if (!has('roof-bird')) drawBird(ctx, 428, 108, 0.9, '#2e4a5e'); // a gull that may vanish

  // distant rooftops
  const roofs = [[-10, 196, 130, '#e8a37c'], [104, 176, 120, '#d98d68'], [392, 184, 130, '#e5a87e'], [500, 168, 110, '#d98d68']];
  for (const [x, y, w, c] of roofs) {
    fillRounded(ctx, x, y, w, 150, 4, '#f6ddba');
    polygon(ctx, [[x - 8, y + 4], [x + w / 2, y - 44], [x + w + 8, y + 4]], c);
    for (let i = 0; i < 3; i++) fillRounded(ctx, x + 18 + i * (w / 3), y + 34, 22, 30, 3, '#7fb6c9');
  }

  // clock tower, centre-left
  fillRounded(ctx, 236, 96, 58, 238, 6, '#f3e2c2');
  fillRounded(ctx, 230, 84, 70, 22, 6, '#c96f4a');
  polygon(ctx, [[228, 88], [265, 34], [302, 88]], '#a8503a');
  strokeLine(ctx, 265, 34, 265, 12, '#5b3a29', 4);
  polygon(ctx, [[265, 12], [265, 34], [has('tower-flag') ? 240 : 292, 23]], has('tower-flag') ? '#1f9e93' : '#e4572e');
  drawClockFace(ctx, 265, 138, 27, has('tower-clock') ? -Math.PI / 2 : Math.PI, -Math.PI / 2, '#8a5a3b', '#fff6e0');
  fillRounded(ctx, 252, 196, 26, 44, 12, '#7fb6c9');
  fillRounded(ctx, 250, 282, 30, 52, 14, '#7a4a2e');

  // ground: warm cobbles
  ctx.fillStyle = '#e9c493';
  ctx.fillRect(0, 392, PANEL_W, PANEL_H - 392);
  const rand = seededRandom(41);
  for (let i = 0; i < 90; i++) {
    ellipse(ctx, rand() * PANEL_W, 402 + rand() * 128, 16 + rand() * 14, 6 + rand() * 4,
      rand() > 0.5 ? 'rgba(190,140,90,0.35)' : 'rgba(255,240,210,0.4)');
  }

  // left stall with striped awning
  const stripeA = has('awning-stripe') ? '#1f9e93' : '#e4572e';
  for (let i = 0; i < 7; i++) {
    polygon(ctx, [[26 + i * 32, 232], [58 + i * 32, 232], [48 + i * 32, 188], [36 + i * 32, 188]],
      i % 2 ? '#fff3dc' : stripeA);
  }
  strokeLine(ctx, 40, 232, 40, 392, '#7a4a2e', 7);
  strokeLine(ctx, 236, 232, 236, 392, '#7a4a2e', 7);
  fillRounded(ctx, 30, 330, 218, 16, 4, '#9a6538');
  fillRounded(ctx, 38, 346, 202, 52, 4, '#b57e47');
  drawFruitPile(ctx, 58, 322, 5, 3, 13, ['#f28c28', '#ffb347', '#f6a93b'], 7);
  drawFruitPile(ctx, 158, 322, 4, 3, 12, ['#7bc96f', '#a5dd8f', '#5dbb63'], 9);
  drawPerson(ctx, 140, 292, 0.82, '#2e7d8c', '#f2c49b', '#e4572e');

  // right stall
  for (let i = 0; i < 7; i++) {
    polygon(ctx, [[356 + i * 32, 232], [388 + i * 32, 232], [378 + i * 32, 188], [366 + i * 32, 188]],
      i % 2 ? '#fff3dc' : '#7b5ea7');
  }
  strokeLine(ctx, 370, 232, 370, 392, '#7a4a2e', 7);
  strokeLine(ctx, 566, 232, 566, 392, '#7a4a2e', 7);
  fillRounded(ctx, 360, 330, 218, 16, 4, '#9a6538');
  fillRounded(ctx, 368, 346, 202, 52, 4, '#b57e47');
  drawFruitPile(ctx, 392, 322, 4, 3, 12, ['#c86dd7', '#e39be8', '#a94fc2'], 11);
  for (let i = 0; i < 4; i++) { // jam jars
    fillRounded(ctx, 486 + i * 24, 300, 18, 30, 5, ['#e4572e', '#f2b134', '#c94f7c', '#7bc96f'][i]);
    fillRounded(ctx, 488 + i * 24, 294, 14, 8, 3, '#8a5a3b');
  }
  drawPerson(ctx, 452, 292, 0.82, '#c94f7c', '#c98a5e', '#f2b134');

  // centre sign and bunting
  drawSignBoard(ctx, 303, 252, 128, 44, '#fff6e0', '#c96f4a', has('fruit-sign') ? 'PEARS' : 'PLUMS', '#8a3b2e', 27);
  strokeLine(ctx, 268, 230, 268, 212, '#7a4a2e', 4);
  strokeLine(ctx, 338, 230, 338, 212, '#7a4a2e', 4);
  drawBunting(ctx, 44, 238, 262, 206, 30, ['#e4572e', '#f2b134', '#1f9e93', '#c94f7c'], 8);
  drawBunting(ctx, 330, 206, 562, 238, 30, ['#1f9e93', '#c94f7c', '#f2b134', '#e4572e'], 8);

  // hanging lanterns on the right
  strokeLine(ctx, 392, 150, 576, 132, 'rgba(90,55,35,0.7)', 3);
  drawLantern(ctx, 424, 168, 1, '#f2b134', false);
  if (!has('missing-lantern')) drawLantern(ctx, 478, 162, 1.1, '#e4572e', false);
  drawLantern(ctx, 532, 156, 1, '#1f9e93', false);

  // foreground crates, shoppers, cat
  drawCrate(ctx, 52, 442, 118, 62, '#c98d54', '#8a5a3b');
  drawFruitPile(ctx, 76, 438, 4, 2, 14,
    has('apple-crate') ? ['#8fd14f', '#b5e48c', '#6fbf3f'] : ['#e23b3b', '#f2604c', '#c92a2a'], 13);
  drawCrate(ctx, 196, 458, 96, 50, '#bd8148', '#7a4a2e');
  drawFruitPile(ctx, 216, 454, 4, 2, 11, ['#ffd23f', '#f2b134', '#ffe08a'], 15);
  drawPerson(ctx, 330, 438, 1.05, '#3a6ea5', '#8a5a3b', '#f6e3c5');
  ellipse(ctx, 356, 486, 17, 22, '#e4572e'); // shopping bag
  strokeLine(ctx, 356, 466, 348, 452, '#8a5a3b', 3);
  drawPerson(ctx, 404, 446, 0.92, '#e8a13a', '#f2c49b', '#2e7d8c');
  drawCrate(ctx, 452, 456, 112, 54, '#c98d54', '#8a5a3b');
  if (!has('market-cat')) drawCat(ctx, 508, 444, 1.05, '#4a4a68', '#23233a');
  for (let i = 0; i < 5; i++) drawFlower(ctx, 36 + i * 26, 524, 0.8, ['#e4572e', '#f2b134', '#c94f7c'][i % 3], '#fff3dc');
}

export function paintHarborDusk(ctx, has, t) {
  skyGradient(ctx, '#2b3a67', '#b85c5e', '#f2a65a');
  circle(ctx, 118, 92, 30, '#ffe3a3'); // low sun
  circle(ctx, 118, 92, 48, 'rgba(255,190,110,0.30)');
  const drift = Math.sin(t * 0.0001) * 8;
  drawCloud(ctx, 300 + drift, 66, 0.9, 'rgba(70,60,110,0.75)');
  drawCloud(ctx, 470 - drift, 110, 0.7, 'rgba(90,65,110,0.7)');
  drawCloud(ctx, 150, 150, 0.65, 'rgba(120,80,105,0.6)');
  // moon that may flip its crescent
  circle(ctx, 528, 58, 20, '#fdf3d8');
  circle(ctx, has('moon-flip') ? 518 : 538, 52, 17, '#33406e');
  for (let i = 0; i < 26; i++) circle(ctx, (i * 97) % PANEL_W, 24 + ((i * 53) % 110), 1.6, 'rgba(255,240,210,0.55)');
  polygon(ctx, [[0, 300], [90, 238], [210, 282], [330, 246], [470, 290], [590, 258], [590, 300]], 'rgba(43,52,92,0.55)');
  drawBird(ctx, 238, 96, 0.85, '#232c4a');
  drawBird(ctx, 282, 118, 0.65, '#232c4a');
  if (!has('missing-gull')) drawBird(ctx, 356, 82, 0.95, '#1d2745');

  // sea
  const sea = ctx.createLinearGradient(0, 300, 0, 470);
  sea.addColorStop(0, '#3d6e8f');
  sea.addColorStop(1, '#274b6b');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, PANEL_W, 170);
  const rand = seededRandom(97);
  for (let i = 0; i < 46; i++) {
    const y = 312 + rand() * 146;
    const w = 18 + rand() * 42;
    const x = rand() * (PANEL_W - w);
    const shimmer = 0.25 + 0.2 * Math.sin(t * 0.002 + i * 1.7);
    fillRounded(ctx, x, y, w, 3.4, 2, `rgba(255,205,150,${shimmer.toFixed(3)})`);
  }
  ellipse(ctx, 118, 330, 44, 7, 'rgba(255,200,130,0.5)');
  ellipse(ctx, 118, 356, 34, 6, 'rgba(255,200,130,0.38)');
  ellipse(ctx, 118, 384, 26, 5, 'rgba(255,200,130,0.28)');

  // lighthouse on rocks, right
  polygon(ctx, [[452, 470], [478, 398], [556, 398], [590, 470]], '#4a4a63');
  polygon(ctx, [[478, 398], [556, 398], [548, 356], [486, 356]], '#5d5d78');
  const stripe = has('lighthouse-stripe') ? '#1f9e93' : '#d64541';
  polygon(ctx, [[492, 362], [542, 362], [536, 300], [498, 300]], '#f6efe2');
  polygon(ctx, [[496, 330], [538, 330], [536, 300], [498, 300]], stripe);
  polygon(ctx, [[490, 362], [544, 362], [542, 344], [492, 344]], stripe);
  fillRounded(ctx, 496, 268, 42, 34, 4, '#2e3350');
  const beamOn = Math.sin(t * 0.0016) > -0.25;
  circle(ctx, 517, 285, 11, beamOn ? '#ffe9a8' : '#cbbd8f');
  if (beamOn) polygon(ctx, [[517, 285], [352, 238], [352, 300]], 'rgba(255,233,168,0.20)');
  polygon(ctx, [[490, 268], [517, 240], [544, 268]], '#2e3350');
  fillRounded(ctx, 508, 330, 17, 26, 8, has('lighthouse-door') ? '#f2b134' : '#3a4a6b');

  // big fishing boat, centre-left
  const bob = Math.sin(t * 0.0011) * 3;
  ctx.save();
  ctx.translate(0, bob);
  polygon(ctx, [[96, 402], [330, 402], [296, 448], [132, 448]], '#8a4a35');
  polygon(ctx, [[96, 402], [330, 402], [320, 418], [108, 418]], '#c96f4a');
  fillRounded(ctx, 236, 362, 62, 42, 5, '#f0e2c8');
  fillRounded(ctx, 248, 372, 18, 18, 3, '#ffd98a');
  fillRounded(ctx, 272, 372, 18, 18, 3, has('cabin-window') ? '#33415e' : '#ffd98a');
  strokeLine(ctx, 196, 402, 196, 196, '#5b3a29', 7);
  polygon(ctx, [[204, 208], [204, 392], [292, 392]], '#fdf3dc');
  polygon(ctx, [[188, 226], [188, 392], [116, 392]], '#f6e3c5');
  if (has('sail-emblem')) drawStar(ctx, 232, 316, 24, '#e4572e');
  else ring(ctx, 232, 316, 20, '#2e7d8c', 8);
  polygon(ctx, [[196, 196], [196, 218], [228, 207]], has('boat-flag') ? '#f2b134' : '#1f9e93');
  drawPerson(ctx, 156, 368, 0.72, '#2e5d7c', '#c98a5e', '#f2b134');
  ctx.restore();

  // small boat far left
  polygon(ctx, [[8, 356], [86, 356], [70, 380], [24, 380]], '#5d7a8c');
  strokeLine(ctx, 48, 356, 48, 288, '#4a3b2c', 5);
  polygon(ctx, [[53, 296], [53, 350], [84, 350]], '#e8dcc2');

  // buoy that may change colour
  ellipse(ctx, 398, 446, 30, 8, 'rgba(255,255,255,0.22)');
  polygon(ctx, [[382, 446], [414, 446], [406, 414], [390, 414]], has('buoy-color') ? '#f2b134' : '#e23b3b');
  fillRounded(ctx, 388, 428, 20, 8, 3, '#fdf3dc');
  circle(ctx, 398, 408, 6, Math.sin(t * 0.004) > 0 ? '#ffe9a8' : '#b89a55');

  // pier foreground
  ctx.fillStyle = '#6b4a33';
  ctx.fillRect(0, 468, PANEL_W, 72);
  for (let x = 6; x < PANEL_W; x += 46) fillRounded(ctx, x, 470, 40, 66, 3, x % 92 ? '#7a563c' : '#65452f');
  strokeLine(ctx, 0, 468, PANEL_W, 468, '#4a3222', 5);
  drawCrate(ctx, 36, 452, 92, 56, '#a97a4c', '#6f4c2c');
  drawCrate(ctx, 52, 408, 72, 48, '#b98a58', '#6f4c2c');
  for (const bx of [168, 214]) { // barrels
    fillRounded(ctx, bx, 446, 40, 62, 12, '#8a5f3d');
    strokeLine(ctx, bx + 2, 464, bx + 38, 464, '#5b3d26', 4);
    strokeLine(ctx, bx + 2, 490, bx + 38, 490, '#5b3d26', 4);
  }
  if (!has('extra-barrel')) {
    fillRounded(ctx, 262, 452, 38, 56, 12, '#96703f');
    strokeLine(ctx, 264, 470, 298, 470, '#5b3d26', 4);
    strokeLine(ctx, 264, 492, 298, 492, '#5b3d26', 4);
  }
  drawSignBoard(ctx, 392, 496, 118, 42, '#f6efe2', '#8a5a3b', has('fish-sign') ? 'EEL' : 'COD', '#2e5d7c', 26);
  strokeLine(ctx, 356, 517, 356, 540, '#5b3a29', 6);
  strokeLine(ctx, 428, 517, 428, 540, '#5b3a29', 6);
  drawLantern(ctx, 530, 478, 1.15, '#f2b134', true);
  strokeLine(ctx, 530, 458, 530, 430, '#3a2c22', 5);
  if (!has('pier-cat')) drawCat(ctx, 292, 502, 0.95, '#2e3350', '#141830');
}

export function paintForestCamp(ctx, has, t) {
  skyGradient(ctx, '#1d2b4f', '#33507a', '#5d7a8c');
  const rand = seededRandom(23);
  for (let i = 0; i < 70; i++) {
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 + i * 2.3));
    circle(ctx, rand() * PANEL_W, rand() * 230, 1.8, `rgba(255,246,214,${tw.toFixed(3)})`);
  }
  circle(ctx, 508, 70, 27, '#fdf3d8');
  circle(ctx, has('camp-moon') ? 520 : 496, 62, 23, '#22355c');
  // far pine ridge
  for (let i = 0; i < 9; i++) drawPine(ctx, 30 + i * 68, 300, 1.15, ['#24425c', '#2b4f68', '#1f3a52']);
  ctx.fillStyle = '#2e5741';
  ctx.fillRect(0, 292, PANEL_W, PANEL_H - 292);
  ellipse(ctx, 295, 470, 330, 110, '#35634a');
  const grass = seededRandom(31);
  for (let i = 0; i < 80; i++) {
    const x = grass() * PANEL_W;
    const y = 330 + grass() * 200;
    strokeLine(ctx, x, y, x - 3, y - 10, 'rgba(140,210,150,0.5)', 2.4);
    strokeLine(ctx, x, y, x + 3, y - 12, 'rgba(140,210,150,0.4)', 2.4);
  }

  // big pines framing the clearing
  drawPine(ctx, 52, 420, 1.9, ['#1f4d38', '#276147', '#2f7355']);
  drawPine(ctx, 548, 430, 2.0, ['#1f4d38', '#2f7355', '#276147']);
  drawPine(ctx, 128, 356, 1.25, ['#276147', '#1f4d38', '#2f7355']);
  drawPine(ctx, 470, 350, 1.2, ['#2f7355', '#276147', '#1f4d38']);

  // owl on a branch that may fly off
  strokeLine(ctx, 452, 252, 512, 238, '#5a3d2a', 7);
  if (!has('camp-owl')) {
    ellipse(ctx, 486, 224, 17, 22, '#8a6a4a');
    circle(ctx, 486, 204, 14, '#a07d57');
    circle(ctx, 480, 203, 6.5, '#fdf3d8');
    circle(ctx, 492, 203, 6.5, '#fdf3d8');
    circle(ctx, 480, 203, 3, '#23233a');
    circle(ctx, 492, 203, 3, '#23233a');
    polygon(ctx, [[482, 210], [490, 210], [486, 216]], '#f2b134');
    ellipse(ctx, 472, 226, 7, 14, '#6f5439', 0.3);
    ellipse(ctx, 500, 226, 7, 14, '#6f5439', -0.3);
  }

  // tent, left of centre
  const tent = has('tent-color') ? '#2e8c9e' : '#e8763a';
  const tentDark = has('tent-color') ? '#226b7a' : '#c95a28';
  polygon(ctx, [[96, 452], [196, 318], [296, 452]], tent);
  polygon(ctx, [[196, 318], [296, 452], [238, 452]], tentDark);
  polygon(ctx, [[196, 356], [232, 452], [160, 452]], has('tent-door') ? '#ffe9a8' : '#5a3220');
  if (has('tent-door')) polygon(ctx, [[196, 356], [232, 452], [196, 452]], '#3a2418');
  strokeLine(ctx, 96, 452, 70, 472, '#d8c9a8', 3);
  strokeLine(ctx, 296, 452, 322, 472, '#d8c9a8', 3);
  circle(ctx, 196, 316, 6, '#5a3d2a');
  drawSignBoard(ctx, 150, 486, 104, 38, '#8a5f3d', '#5f3f24', has('camp-sign') ? 'FERN' : 'PINE', '#fdf3dc', 23);
  strokeLine(ctx, 150, 505, 150, 532, '#5f3f24', 6);

  // campfire with flicker (same in both panels)
  const flick = Math.sin(t * 0.012) * 4 + Math.sin(t * 0.03) * 2;
  circle(ctx, 392, 452, 74, 'rgba(255,170,80,0.16)');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(ctx, 392 + Math.cos(a) * 52, 486 + Math.sin(a) * 14, 13, 9, '#7d7d90');
  }
  strokeLine(ctx, 356, 492, 428, 478, '#6b4630', 11);
  strokeLine(ctx, 428, 492, 356, 478, '#5a3a28', 11);
  polygon(ctx, [[368, 486], [392, 408 + flick], [416, 486]], '#f2762e');
  polygon(ctx, [[378, 486], [392, 432 + flick], [406, 486]], '#f2b134');
  polygon(ctx, [[385, 486], [392, 452 + flick * 0.6], [399, 486]], '#ffe9a8');
  for (let i = 0; i < 7; i++) {
    const rise = ((t * 0.03 + i * 37) % 90);
    circle(ctx, 392 + Math.sin(i * 4 + t * 0.002) * 16, 440 - rise, 2.6, `rgba(255,190,110,${(0.8 - rise / 120).toFixed(3)})`);
  }

  // log bench, mug, backpack, lantern
  fillRounded(ctx, 288, 500, 150, 26, 13, '#7a5233');
  ellipse(ctx, 292, 513, 10, 13, '#c9a06b');
  ellipse(ctx, 434, 513, 10, 13, '#c9a06b');
  fillRounded(ctx, 330, 478, 20, 22, 4, has('camp-mug') ? '#c94f7c' : '#2e8c9e');
  ctx.beginPath();
  ctx.arc(354, 489, 7, -1.2, 1.2);
  ctx.strokeStyle = has('camp-mug') ? '#c94f7c' : '#2e8c9e';
  ctx.lineWidth = 4;
  ctx.stroke();
  fillRounded(ctx, 468, 452, 52, 66, 16, '#7b5ea7');
  fillRounded(ctx, 478, 428, 32, 30, 12, '#9378c4');
  fillRounded(ctx, 480, 478, 28, 26, 8, '#5f478a');
  strokeLine(ctx, 478, 452, 478, 518, '#4a3570', 5);
  strokeLine(ctx, 510, 452, 510, 518, '#4a3570', 5);
  drawLantern(ctx, 318, 446, 1.1, has('camp-lantern') ? '#9aa5b1' : '#f2b134', !has('camp-lantern'));

  // mushrooms and fireflies
  const shrooms = [[66, 496], [92, 512], [524, 506], [250, 520]];
  shrooms.forEach(([x, y], i) => {
    fillRounded(ctx, x - 5, y - 14, 10, 16, 4, '#f2e4c8');
    const cap = i === 2 && has('mushroom-cap') ? '#2e8c9e' : '#d64541';
    ctx.beginPath();
    ctx.arc(x, y - 12, 17, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    circle(ctx, x - 7, y - 20, 3.4, '#fdf3dc');
    circle(ctx, x + 6, y - 24, 2.8, '#fdf3dc');
  });
  for (let i = 0; i < 14; i++) {
    const fx = 60 + ((i * 83) % 470) + Math.sin(t * 0.001 + i * 2.1) * 12;
    const fy = 330 + ((i * 53) % 150) + Math.cos(t * 0.0013 + i) * 9;
    const glow = 0.35 + 0.55 * Math.abs(Math.sin(t * 0.002 + i * 1.9));
    circle(ctx, fx, fy, 3.2, `rgba(255,240,160,${glow.toFixed(3)})`);
  }
  if (!has('firefly-jar')) {
    fillRounded(ctx, 222, 486, 30, 40, 8, 'rgba(200,230,240,0.55)');
    fillRounded(ctx, 226, 478, 22, 10, 3, '#8a5a3b');
    circle(ctx, 233, 502, 4, '#fff0a0');
    circle(ctx, 244, 514, 3.4, '#fff0a0');
    circle(ctx, 238, 494, 2.8, '#fff0a0');
  }
}
