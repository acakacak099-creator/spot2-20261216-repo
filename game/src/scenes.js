// The five twin-picture scenes. Each painter draws the same picture twice;
// when a difference id is in the `changed` set, that one detail is altered.
// Difference coordinates live in panel space (580 x 500) for click testing.
import {
  PW, PH, skyGradient, disc, ring, box, roundedBox, triangle, ellipse,
  line, cloud, star, bird, tree, pine, flower, seededDots, label,
} from './draw-helpers.js';

function kite(c, x, y, body, tail, bows) {
  triangle(c, x, y - 34, x + 30, y, x, y + 40, body);
  triangle(c, x, y - 34, x - 30, y, x, y + 40, tail);
  line(c, x, y - 34, x, y + 40, 'rgba(0,0,0,.25)', 2);
  line(c, x - 30, y, x + 30, y, 'rgba(0,0,0,.25)', 2);
  c.strokeStyle = '#5a4632';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x, y + 40);
  c.quadraticCurveTo(x - 18, y + 78, x + 6, y + 116);
  c.stroke();
  for (let i = 0; i < bows; i++) {
    const bx = x - 8 + (i % 2) * 14;
    const by = y + 58 + i * 20;
    triangle(c, bx, by, bx - 11, by - 7, bx - 11, by + 7, tail);
    triangle(c, bx, by, bx + 11, by - 7, bx + 11, by + 7, body);
  }
}

function paintMeadow(c, changed) {
  skyGradient(c, '#8ecae6', '#e8f7ff');
  disc(c, 500, 72, 40, changed.has('sun') ? '#ff8fa3' : '#ffd60a');
  ring(c, 500, 72, 52, 'rgba(255,214,10,.45)', 8);
  cloud(c, 110, 70, 1);
  cloud(c, 330, 48, 0.75);
  if (!changed.has('cloud')) cloud(c, 452, 138, 0.62, '#f4fbff');
  bird(c, 190, 118, 1);
  bird(c, 240, 96, 0.8);
  if (!changed.has('bird')) bird(c, 150, 150, 0.7);
  ellipse(c, 90, 540, 360, 190, '#74c69d');
  ellipse(c, 520, 560, 380, 210, '#52b788');
  box(c, 0, 452, PW, 48, '#40916c');
  // cottage
  box(c, 66, 330, 118, 92, '#fff3e2');
  triangle(c, 52, 332, 198, 332, 125, 272, '#c1443c');
  box(c, 112, 372, 28, 50, '#7f4f24');
  disc(c, 134, 398, 3.5, '#ffd166');
  box(c, 78, 348, 26, 26, changed.has('window') ? '#3a506b' : '#ffe169');
  box(c, 148, 348, 26, 26, '#ffe169');
  line(c, 91, 348, 91, 374, '#7f4f24', 3);
  line(c, 161, 348, 161, 374, '#7f4f24', 3);
  box(c, 158, 288, 18, 34, '#9c6644');
  cloud(c, 170, 268, 0.4, 'rgba(255,255,255,.85)');
  // apple tree
  tree(c, 470, 446, 1.25);
  const apple = changed.has('apples') ? '#ffd60a' : '#e63946';
  for (const [ax, ay] of [[438, 336], [478, 318], [508, 352], [456, 372], [496, 388], [430, 380]]) {
    disc(c, ax, ay, 8, apple);
  }
  tree(c, 262, 452, 0.8, '#40916c');
  // kites
  kite(c, 268, 128, changed.has('kite') ? '#7209b7' : '#ef476f', '#ffd166', 3);
  kite(c, 392, 190, '#118ab2', '#06d6a0', changed.has('bows') ? 1 : 3);
  kite(c, 120, 210, '#ff9f1c', '#e63946', 2);
  line(c, 268, 244, 330, 452, 'rgba(90,70,50,.55)', 1.6);
  line(c, 392, 306, 420, 452, 'rgba(90,70,50,.55)', 1.6);
  // fence
  for (let i = 0; i < 9; i++) {
    if (changed.has('fence') && i === 5) continue;
    const fx = 206 + i * 42;
    box(c, fx, 420, 9, 44, '#b08968');
    triangle(c, fx - 2, 420, fx + 11, 420, fx + 4.5, 406, '#b08968');
  }
  box(c, 200, 434, 372, 7, '#9c6644');
  // flower drifts
  const drift = changed.has('flowers') ? '#4cc9f0' : '#ff70a6';
  seededDots(c, 26, 77, { x: 16, y: 458, w: 540, h: 34 }, (x, y, rnd) => {
    flower(c, x, y, rnd() > 0.5 ? drift : '#ffffff');
  });
  seededDots(c, 40, 31, { x: 10, y: 430, w: 560, h: 60 }, (x, y) => {
    line(c, x, y, x + 3, y - 10, '#2d6a4f', 2);
  });
}

function boat(c, x, y, hull, sail, flag) {
  triangle(c, x, y - 96, x, y - 8, x + 52, y - 8, sail);
  triangle(c, x - 6, y - 84, x - 6, y - 8, x - 44, y - 8, '#f1faee');
  line(c, x, y - 104, x, y + 4, '#5a4632', 5);
  triangle(c, x, y - 104, x + 30, y - 96, x, y - 86, flag);
  c.fillStyle = hull;
  c.beginPath();
  c.moveTo(x - 62, y);
  c.lineTo(x + 66, y);
  c.lineTo(x + 44, y + 30);
  c.lineTo(x - 40, y + 30);
  c.closePath();
  c.fill();
  box(c, x - 62, y - 8, 128, 9, '#7f4f24');
  disc(c, x - 22, y + 14, 7, '#ffd166');
  disc(c, x + 8, y + 14, 7, '#ffd166');
  disc(c, x + 36, y + 14, 7, '#ffd166');
}

function paintHarbor(c, changed) {
  skyGradient(c, '#ffb4a2', '#ffe5d9');
  disc(c, 96, 96, 44, '#ff9770');
  cloud(c, 300, 66, 0.9, '#fff1e6');
  cloud(c, 486, 110, 0.7, '#fff1e6');
  bird(c, 220, 130, 0.9);
  bird(c, 272, 108, 0.75);
  if (!changed.has('gull')) bird(c, 356, 150, 0.65);
  box(c, 0, 300, PW, 200, '#168aad');
  box(c, 0, 300, PW, 14, '#34a0c4');
  seededDots(c, 46, 99, { x: 8, y: 326, w: 560, h: 150 }, (x, y, rnd) => {
    c.strokeStyle = 'rgba(255,255,255,.5)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 12, y - 6, x + 26, y);
    c.stroke();
    void rnd;
  });
  // lighthouse on rocks
  ellipse(c, 500, 352, 86, 34, '#6c757d');
  ellipse(c, 462, 366, 52, 24, '#868e96');
  const stripe = changed.has('stripes') ? '#118ab2' : '#e63946';
  for (let i = 0; i < 5; i++) {
    const w = 58 - i * 5;
    box(c, 500 - w / 2, 320 - i * 42, w, 42, i % 2 ? '#ffffff' : stripe);
  }
  box(c, 478, 96, 44, 20, '#343a40');
  box(c, 486, 116, 28, 24, changed.has('lamp') ? '#495057' : '#ffe169');
  triangle(c, 472, 98, 528, 98, 500, 66, '#343a40');
  if (!changed.has('beam')) {
    c.fillStyle = 'rgba(255,225,105,.28)';
    c.beginPath();
    c.moveTo(486, 128);
    c.lineTo(330, 88);
    c.lineTo(330, 168);
    c.closePath();
    c.fill();
  }
  box(c, 492, 268, 17, 34, '#343a40');
  // boats
  boat(c, 150, 384, '#9d0208', '#ffffff', changed.has('flag') ? '#06d6a0' : '#ffd60a');
  boat(c, 348, 430, '#023e8a', changed.has('sail') ? '#ffd60a' : '#ffffff', '#ef476f');
  // dock + crates
  box(c, 0, 448, 240, 16, '#7f4f24');
  for (let i = 0; i < 5; i++) box(c, 18 + i * 52, 464, 10, 36, '#5a4632');
  box(c, 30, 404, 44, 44, '#b08968');
  box(c, 78, 404, 44, 44, '#9c6644');
  if (!changed.has('crate')) box(c, 54, 362, 44, 44, '#c9a227');
  line(c, 30, 404, 74, 448, '#7f4f24', 4);
  line(c, 74, 404, 30, 448, '#7f4f24', 4);
  // buoy + reflection sparkle
  disc(c, 262, 356, 13, changed.has('buoy') ? '#7209b7' : '#ff8500');
  box(c, 256, 330, 12, 16, '#343a40');
  if (!changed.has('anchor')) {
    label(c, '⚓', 196, 356, 30, '#343a40');
  }
}

function paintBakery(c, changed) {
  skyGradient(c, '#1d3557', '#457b9d');
  disc(c, 516, 62, 30, '#f1faee');
  disc(c, 502, 54, 26, '#1d3557');
  seededDots(c, 60, 55, { x: 6, y: 8, w: 520, h: 150 }, (x, y, rnd) => {
    disc(c, x, y, rnd() > 0.8 ? 2.6 : 1.6, '#ffe9a8');
  });
  // row houses
  const houses = [
    [8, 150, 120, '#e07a5f'], [128, 118, 132, '#f2cc8f'], [260, 142, 124, '#81b29a'],
    [384, 108, 128, '#e5989b'], [512, 150, 68, '#b5838d'],
  ];
  for (const [hx, hy, hw, col] of houses) {
    box(c, hx, hy, hw, 500 - hy - 54, col);
    triangle(c, hx - 6, hy, hx + hw + 6, hy, hx + hw / 2, hy - 44, '#3d405b');
  }
  // lit windows grid
  for (let r = 0; r < 3; r++) {
    for (let colI = 0; colI < 9; colI++) {
      const wx = 30 + colI * 62;
      const wy = 176 + r * 62;
      if (wy > 330) continue;
      const dark = (r * 9 + colI) % 4 === 1;
      const special = r === 0 && colI === 5;
      box(c, wx, wy, 30, 40, special && changed.has('window')
        ? '#ffe169' : dark ? '#264653' : '#ffd60a');
      line(c, wx + 15, wy, wx + 15, wy + 40, 'rgba(61,64,91,.7)', 3);
    }
  }
  // bakery shopfront
  box(c, 150, 330, 280, 116, '#fff3e2');
  const awn = changed.has('awning') ? '#118ab2' : '#e63946';
  for (let i = 0; i < 8; i++) {
    box(c, 142 + i * 37, 318, 37, 26, i % 2 ? '#ffffff' : awn);
    ellipse(c, 160 + i * 37, 344, 18, 8, i % 2 ? '#ffffff' : awn);
  }
  label(c, changed.has('sign') ? 'BAKERY!' : 'BAKERY', 290, 306, 30, '#ffd166');
  box(c, 168, 358, 150, 76, '#ffe8c2');
  line(c, 168, 396, 318, 396, '#b08968', 5);
  // cakes in the window
  const cakeCols = ['#ff70a6', '#ffd166', '#70d6ff'];
  for (let i = 0; i < 3; i++) {
    const cx = 196 + i * 46;
    box(c, cx - 16, 374, 32, 20, cakeCols[i]);
    box(c, cx - 16, 368, 32, 8, '#ffffff');
    disc(c, cx, 362, 5, '#e63946');
  }
  if (!changed.has('croissant')) label(c, '🥐', 286, 416, 30, '#000');
  box(c, 344, 358, 62, 88, '#7f4f24');
  disc(c, 396, 404, 4, '#ffd166');
  box(c, 356, 370, 38, 34, '#ffe169');
  // street
  box(c, 0, 446, PW, 54, '#343a40');
  for (let i = 0; i < 7; i++) box(c, 22 + i * 84, 470, 44, 7, '#f1faee');
  // lamp posts
  for (const lx of [70, 500]) {
    line(c, lx, 446, lx, 330, '#212529', 6);
    disc(c, lx, 318, 15, lx === 70 && changed.has('lamp') ? '#495057' : '#ffe169');
    ring(c, lx, 318, 24, 'rgba(255,225,105,.35)', 7);
  }
  // cat on the pavement
  const catX = 452;
  ellipse(c, catX, 438, 26, 15, '#212529');
  disc(c, catX + 24, 426, 13, '#212529');
  triangle(c, catX + 14, 418, catX + 20, 404, catX + 24, 418, '#212529');
  triangle(c, catX + 26, 418, catX + 34, 405, catX + 36, 420, '#212529');
  if (!changed.has('catEye')) {
    disc(c, catX + 20, 426, 2.6, '#ffd60a');
    disc(c, catX + 29, 426, 2.6, '#ffd60a');
  }
  c.strokeStyle = '#212529';
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(catX - 24, 440);
  c.quadraticCurveTo(catX - 44, 420, catX - 36, 402);
  c.stroke();
  // bicycle silhouette
  ring(c, 96, 428, 19, '#f1faee', 4);
  ring(c, 150, 428, 19, '#f1faee', 4);
  line(c, 96, 428, 122, 400, '#f1faee', 4);
  line(c, 122, 400, 150, 428, '#f1faee', 4);
  line(c, 122, 400, 118, 428, '#f1faee', 4);
  if (!changed.has('basket')) box(c, 146, 392, 26, 18, '#c9a227');
  // bunting
  c.strokeStyle = 'rgba(241,250,238,.7)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(20, 96);
  c.quadraticCurveTo(290, 150, 560, 92);
  c.stroke();
  const bunt = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0'];
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const bx = 20 + t * 540;
    const by = 96 + Math.sin(t * Math.PI) * 34 - t * 4;
    if (changed.has('bunting') && i === 5) continue;
    triangle(c, bx - 11, by, bx + 11, by, bx, by + 24, bunt[i % 4]);
  }
}

function paintObservatory(c, changed) {
  skyGradient(c, '#0b132b', '#3a506b');
  seededDots(c, 110, 123, { x: 4, y: 4, w: 570, h: 280 }, (x, y, rnd) => {
    if (rnd() > 0.86) star(c, x, y, 6);
    else disc(c, x, y, 1.8, '#e0fbfc');
  });
  disc(c, 84, 78, 36, '#f4f1de');
  disc(c, 72, 66, 8, '#e0dcc8');
  disc(c, 96, 92, 6, '#e0dcc8');
  if (!changed.has('shooting')) {
    line(c, 330, 60, 420, 108, '#ffffff', 4);
    line(c, 338, 52, 414, 94, 'rgba(255,255,255,.5)', 3);
    star(c, 428, 112, 9, '#ffffff');
  }
  ellipse(c, 290, 560, 430, 190, '#eaf6ff');
  ellipse(c, 60, 580, 300, 170, '#d8f0ff');
  // observatory building + dome
  box(c, 216, 330, 190, 118, '#8d99ae');
  box(c, 216, 330, 190, 16, '#6c757d');
  c.fillStyle = '#edf2f4';
  c.beginPath();
  c.arc(311, 332, 98, Math.PI, 0);
  c.closePath();
  c.fill();
  box(c, 292, 238, 38, 96, '#2b2d42');
  const scope = changed.has('scope') ? '#e63946' : '#ffd166';
  c.save();
  c.translate(311, 300);
  c.rotate(-0.62);
  roundedBox(c, -14, -118, 28, 118, 10, scope);
  box(c, -18, -132, 36, 20, '#343a40');
  c.restore();
  box(c, 292, 392, 38, 56, '#343a40');
  disc(c, 322, 422, 4, '#ffd166');
  box(c, 240, 366, 30, 30, changed.has('window') ? '#264653' : '#ffe169');
  box(c, 352, 366, 30, 30, '#ffe169');
  // pines with snow
  for (const [px, ps] of [[70, 1.15], [150, 0.85], [452, 1.05], [528, 0.8]]) {
    pine(c, px, 452, ps, '#14532d');
    triangle(c, px - 16 * ps, 452 - 128 * ps, px + 16 * ps, 452 - 128 * ps, px, 452 - 150 * ps, '#ffffff');
  }
  if (!changed.has('owl')) {
    disc(c, 452, 356, 13, '#9c6644');
    disc(c, 447, 353, 3.4, '#ffffff');
    disc(c, 457, 353, 3.4, '#ffffff');
    disc(c, 447, 353, 1.7, '#212529');
    disc(c, 457, 353, 1.7, '#212529');
    triangle(c, 449, 359, 455, 359, 452, 364, '#ffd166');
  }
  // snowman
  disc(c, 122, 430, 30, '#ffffff');
  disc(c, 122, 382, 21, '#ffffff');
  triangle(c, 122, 382, 122, 390, 146, 386, '#ff8500');
  disc(c, 115, 376, 3, '#212529');
  disc(c, 129, 376, 3, '#212529');
  box(c, 104, 348, 36, 8, '#212529');
  box(c, 111, 324, 22, 26, '#212529');
  const scarf = changed.has('scarf') ? '#06d6a0' : '#e63946';
  box(c, 104, 398, 36, 10, scarf);
  box(c, 128, 406, 11, 30, scarf);
  disc(c, 122, 424, 4, '#212529');
  if (!changed.has('button')) disc(c, 122, 442, 4, '#212529');
  line(c, 96, 420, 62, 396, '#7f4f24', 5);
  line(c, 148, 420, 182, 400, '#7f4f24', 5);
  // sled + lantern + footprints
  box(c, 452, 462, 92, 10, '#c1443c');
  line(c, 458, 478, 550, 478, '#7f4f24', 5);
  line(c, 466, 472, 466, 478, '#7f4f24', 5);
  line(c, 534, 472, 534, 478, '#7f4f24', 5);
  if (!changed.has('gift')) {
    box(c, 482, 428, 34, 34, '#7209b7');
    box(c, 495, 428, 8, 34, '#ffd166');
    box(c, 482, 441, 34, 8, '#ffd166');
  }
  line(c, 196, 448, 196, 392, '#343a40', 5);
  roundedBox(c, 182, 356, 28, 36, 6, '#343a40');
  disc(c, 196, 374, 10, changed.has('lantern') ? '#495057' : '#ffe169');
  seededDots(c, 22, 8, { x: 160, y: 458, w: 260, h: 32 }, (x, y) => {
    ellipse(c, x, y, 7, 4, 'rgba(120,160,200,.55)', 0.4);
  });
  // aurora ribbons
  c.globalAlpha = changed.has('aurora') ? 0.12 : 0.4;
  c.fillStyle = '#06d6a0';
  c.beginPath();
  c.moveTo(120, 30);
  c.quadraticCurveTo(300, 110, 560, 36);
  c.lineTo(560, 78);
  c.quadraticCurveTo(320, 150, 120, 74);
  c.closePath();
  c.fill();
  c.fillStyle = '#4cc9f0';
  c.beginPath();
  c.moveTo(180, 16);
  c.quadraticCurveTo(360, 84, 580, 22);
  c.lineTo(580, 52);
  c.quadraticCurveTo(380, 116, 180, 48);
  c.closePath();
  c.fill();
  c.globalAlpha = 1;
}

function fish(c, x, y, s, body, stripe, flip = 1) {
  ellipse(c, x, y, 30 * s, 15 * s, body);
  triangle(c, x - 26 * s * flip, y, x - 48 * s * flip, y - 16 * s, x - 48 * s * flip, y + 16 * s, stripe);
  triangle(c, x - 2 * s, y - 12 * s, x + 14 * s, y - 26 * s, x + 16 * s, y - 10 * s, stripe);
  box(c, x + 4 * s - 4, y - 14 * s, 8, 28 * s, stripe);
  disc(c, x + 18 * s * flip, y - 3 * s, 3.4 * s, '#102a43');
}

function paintReef(c, changed) {
  skyGradient(c, '#0077b6', '#00b4d8');
  c.globalAlpha = 0.16;
  for (let i = 0; i < 5; i++) {
    triangle(c, 60 + i * 120, 0, 130 + i * 120, 0, 190 + i * 120, 500, '#caf0f8');
  }
  c.globalAlpha = 1;
  ellipse(c, 290, 548, 420, 120, '#ffe5b4');
  seededDots(c, 40, 44, { x: 10, y: 452, w: 560, h: 40 }, (x, y) => disc(c, x, y, 3, '#e9c46a'));
  // coral gardens
  const coral = (x, y, col, s) => {
    c.strokeStyle = col;
    c.lineCap = 'round';
    for (const [dx, dy, w] of [[0, -64, 13], [-26, -44, 10], [26, -48, 10], [-12, -84, 9], [14, -88, 9]]) {
      c.lineWidth = w * s;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
      c.stroke();
      disc(c, x + dx * s, y + dy * s, 6 * s, col);
    }
  };
  coral(84, 466, '#ff70a6', 1);
  coral(500, 470, changed.has('coral') ? '#ffd60a' : '#ff9770', 1.1);
  coral(300, 478, '#c77dff', 0.8);
  // seaweed
  for (const wx of [150, 196, 408, 448]) {
    c.strokeStyle = '#2d6a4f';
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(wx, 478);
    c.quadraticCurveTo(wx - 16, 420, wx + 6, 366);
    c.quadraticCurveTo(wx + 20, 330, wx + 2, 300);
    c.stroke();
  }
  // turtle
  const tx = 330;
  const ty = 150;
  ellipse(c, tx, ty, 62, 40, '#40916c');
  ellipse(c, tx, ty, 44, 28, '#74c69d');
  for (const [hx, hy] of [[-22, -10], [8, -14], [24, 8], [-8, 14]]) {
    ellipse(c, tx + hx, ty + hy, 13, 10, '#2d6a4f');
  }
  disc(c, tx + 74, ty - 6, 17, '#74c69d');
  disc(c, tx + 80, ty - 10, 3.4, '#102a43');
  ellipse(c, tx - 40, ty + 42, 22, 10, '#40916c', 0.6);
  ellipse(c, tx + 42, ty + 42, 22, 10, '#40916c', -0.6);
  if (!changed.has('spot')) disc(c, tx - 30, ty + 2, 9, '#ffd166');
  // fish school
  fish(c, 110, 120, 1, '#ffd60a', '#ff8500');
  fish(c, 180, 176, 0.8, '#4cc9f0', '#4361ee');
  fish(c, 96, 238, 0.9, changed.has('fish') ? '#06d6a0' : '#ff70a6', '#ffffff');
  fish(c, 470, 250, 0.95, '#ff9770', '#e63946', -1);
  fish(c, 512, 120, 0.75, '#c77dff', '#7209b7', -1);
  if (!changed.has('smallFish')) fish(c, 250, 86, 0.55, '#ffffff', '#ff8500');
  // jellyfish
  const jx = 452;
  const jy = 330;
  c.fillStyle = changed.has('jelly') ? 'rgba(76,201,240,.85)' : 'rgba(255,158,199,.85)';
  c.beginPath();
  c.arc(jx, jy, 30, Math.PI, 0);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(255,255,255,.8)';
  c.lineWidth = 4;
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(jx + i * 12, jy + 2);
    c.quadraticCurveTo(jx + i * 12 - 8, jy + 30, jx + i * 12 + 4, jy + 58);
    c.stroke();
  }
  disc(c, jx - 10, jy - 12, 3.4, '#102a43');
  disc(c, jx + 10, jy - 12, 3.4, '#102a43');
  // treasure chest
  box(c, 196, 424, 92, 46, '#7f4f24');
  c.fillStyle = '#9c6644';
  c.beginPath();
  c.arc(242, 426, 46, Math.PI, 0);
  c.closePath();
  c.fill();
  box(c, 234, 386, 16, 84, '#ffd166');
  roundedBox(c, 230, 424, 24, 26, 5, '#ffd60a');
  disc(c, 242, 434, 5, '#7f4f24');
  if (!changed.has('coins')) {
    disc(c, 208, 402, 9, '#ffd60a');
    disc(c, 228, 394, 9, '#ffe169');
    disc(c, 262, 398, 9, '#ffd60a');
    disc(c, 282, 406, 8, '#ffe169');
  }
  // starfish + shells + bubbles
  star(c, 356, 462, 22, changed.has('starfish') ? '#4cc9f0' : '#ff8500');
  star(c, 120, 436, 15, '#ff70a6');
  ellipse(c, 420, 466, 18, 12, '#ffc8dd');
  ellipse(c, 160, 472, 15, 10, '#ffffff');
  const bubbleAt = [[140, 330], [162, 292], [128, 256], [386, 220], [404, 182], [520, 300]];
  bubbleAt.forEach(([bx, by], i) => {
    if (changed.has('bubbles') && i < 3) return;
    ring(c, bx, by, 9 - (i % 3) * 2, 'rgba(255,255,255,.75)', 2.5);
    disc(c, bx - 3, by - 3, 2, 'rgba(255,255,255,.9)');
  });
  // anchor rock
  ellipse(c, 548, 452, 44, 30, '#5a6b8c');
  if (!changed.has('crab')) label(c, '🦀', 534, 420, 34, '#000');
}

export const SCENES = [
  {
    name: 'Kite Meadow', seconds: 180, paint: paintMeadow,
    diffs: [
      { id: 'sun', x: 500, y: 72, r: 46, label: 'the sun blushed pink' },
      { id: 'cloud', x: 452, y: 138, r: 44, label: 'a cloud drifted away' },
      { id: 'bird', x: 150, y: 150, r: 30, label: 'one bird left the flock' },
      { id: 'window', x: 91, y: 361, r: 30, label: 'a cottage window went dark' },
      { id: 'apples', x: 472, y: 352, r: 52, label: 'the apples turned gold' },
      { id: 'kite', x: 268, y: 128, r: 44, label: 'the red kite turned purple' },
      { id: 'bows', x: 392, y: 268, r: 40, label: 'kite bows went missing' },
      { id: 'fence', x: 416, y: 428, r: 34, label: 'a fence post vanished' },
      { id: 'flowers', x: 290, y: 476, r: 60, label: 'the flower drift changed colour' },
    ],
  },
  {
    name: 'Harbor at Dusk', seconds: 170, paint: paintHarbor,
    diffs: [
      { id: 'gull', x: 356, y: 150, r: 30, label: 'a gull flew off' },
      { id: 'stripes', x: 500, y: 240, r: 52, label: 'lighthouse stripes turned blue' },
      { id: 'lamp', x: 500, y: 128, r: 34, label: 'the lighthouse lamp went out' },
      { id: 'beam', x: 400, y: 128, r: 52, label: 'the light beam disappeared' },
      { id: 'flag', x: 162, y: 288, r: 34, label: 'the boat flag changed colour' },
      { id: 'sail', x: 372, y: 380, r: 48, label: 'a sail turned yellow' },
      { id: 'crate', x: 76, y: 384, r: 40, label: 'the top crate is gone' },
      { id: 'buoy', x: 262, y: 348, r: 32, label: 'the buoy turned purple' },
      { id: 'anchor', x: 196, y: 356, r: 34, label: 'the anchor sign vanished' },
    ],
  },
  {
    name: 'Bakery Street', seconds: 160, paint: paintBakery,
    diffs: [
      { id: 'window', x: 355, y: 196, r: 36, label: 'a dark window lit up' },
      { id: 'awning', x: 290, y: 332, r: 56, label: 'the awning turned blue' },
      { id: 'sign', x: 330, y: 306, r: 44, label: 'the sign gained a shout' },
      { id: 'croissant', x: 286, y: 416, r: 34, label: 'the croissant was eaten' },
      { id: 'lamp', x: 70, y: 318, r: 36, label: 'a street lamp went out' },
      { id: 'catEye', x: 476, y: 426, r: 32, label: 'the cat closed its eyes' },
      { id: 'basket', x: 159, y: 401, r: 34, label: 'the bicycle basket vanished' },
      { id: 'bunting', x: 290, y: 142, r: 40, label: 'a bunting flag fell' },
    ],
  },
  {
    name: 'Snowy Observatory', seconds: 150, paint: paintObservatory,
    diffs: [
      { id: 'shooting', x: 380, y: 86, r: 52, label: 'the shooting star faded' },
      { id: 'scope', x: 372, y: 222, r: 48, label: 'the telescope turned red' },
      { id: 'window', x: 255, y: 381, r: 34, label: 'an observatory window went dark' },
      { id: 'owl', x: 452, y: 356, r: 34, label: 'the owl flew away' },
      { id: 'scarf', x: 122, y: 414, r: 40, label: 'the snowman swapped scarves' },
      { id: 'button', x: 122, y: 442, r: 28, label: 'a snowman button popped off' },
      { id: 'gift', x: 499, y: 445, r: 40, label: 'the gift slid off the sled' },
      { id: 'lantern', x: 196, y: 374, r: 34, label: 'the lantern went out' },
      { id: 'aurora', x: 340, y: 70, r: 70, label: 'the aurora dimmed' },
    ],
  },
  {
    name: 'Coral Reef', seconds: 140, paint: paintReef,
    diffs: [
      { id: 'coral', x: 500, y: 420, r: 52, label: 'the orange coral turned yellow' },
      { id: 'spot', x: 300, y: 152, r: 34, label: 'the turtle lost its gold spot' },
      { id: 'fish', x: 96, y: 238, r: 44, label: 'the pink fish turned green' },
      { id: 'smallFish', x: 250, y: 86, r: 36, label: 'the little fish swam away' },
      { id: 'jelly', x: 452, y: 330, r: 44, label: 'the jellyfish turned blue' },
      { id: 'coins', x: 242, y: 398, r: 46, label: 'the gold coins sank' },
      { id: 'starfish', x: 356, y: 462, r: 36, label: 'the starfish turned blue' },
      { id: 'bubbles', x: 144, y: 294, r: 48, label: 'a trail of bubbles popped' },
      { id: 'crab', x: 548, y: 420, r: 36, label: 'the crab scuttled off' },
    ],
  },
];
