// Small canvas drawing helpers shared by every scene painter.
// Panel space is always 580 x 500 units; painters draw in that space.

export const PW = 580;
export const PH = 500;

export function skyGradient(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PW, PH);
}

export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width = 4) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function box(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundedBox(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function triangle(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fill();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function cloud(c, x, y, s, fill = '#ffffff') {
  ellipse(c, x, y, 42 * s, 20 * s, fill);
  ellipse(c, x - 30 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ellipse(c, x + 32 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ellipse(c, x + 2 * s, y - 12 * s, 30 * s, 18 * s, fill);
}

export function star(c, x, y, r, fill = '#ffe9a8') {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function bird(c, x, y, s, stroke = '#33415c') {
  c.strokeStyle = stroke;
  c.lineWidth = 3;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 14 * s, y);
  c.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 14 * s, y);
  c.stroke();
}

export function tree(c, x, y, s, leaf = '#2d6a4f', trunk = '#7f4f24') {
  box(c, x - 6 * s, y - 52 * s, 12 * s, 52 * s, trunk);
  disc(c, x, y - 86 * s, 40 * s, leaf);
  disc(c, x - 30 * s, y - 62 * s, 28 * s, leaf);
  disc(c, x + 30 * s, y - 62 * s, 28 * s, leaf);
}

export function pine(c, x, y, s, leaf = '#1b4332') {
  box(c, x - 5 * s, y - 26 * s, 10 * s, 26 * s, '#6f4518');
  triangle(c, x - 34 * s, y - 20 * s, x + 34 * s, y - 20 * s, x, y - 92 * s, leaf);
  triangle(c, x - 27 * s, y - 58 * s, x + 27 * s, y - 58 * s, x, y - 122 * s, leaf);
  triangle(c, x - 19 * s, y - 94 * s, x + 19 * s, y - 94 * s, x, y - 148 * s, leaf);
}

export function flower(c, x, y, petal, centre = '#ffd166') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    disc(c, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, petal);
  }
  disc(c, x, y, 4.5, centre);
}

export function seededDots(c, count, seed, area, drawOne) {
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
  for (let i = 0; i < count; i++) {
    const x = area.x + rnd() * area.w;
    const y = area.y + rnd() * area.h;
    drawOne(x, y, rnd, i);
  }
}

export function label(c, text, x, y, size, fill, align = 'center') {
  c.fillStyle = fill;
  c.font = `bold ${size}px Georgia, serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}
