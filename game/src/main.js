// Paper Kite Pairs — game state, input, timer, markers and the twin panels.
// Click either picture to mark a difference; found spots ring in both.
import { SCENES } from './scenes.js';
import { PW, PH, ring, disc, label } from './draw-helpers.js';
import { chimeFound, buzzWrong, sparkleHint, fanfareWin } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const leftEl = document.getElementById('left');
const clockEl = document.getElementById('clock');
const scoreEl = document.getElementById('score');
const msgEl = document.getElementById('msg');

const PANEL_Y = 44;
const PANEL_X = [24, 636];
const SCALE = 1; // panel space already matches canvas pixels

const state = {
  scene: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  mistakes: 0,
  hints: 3,
  timeLeft: SCENES[0].seconds,
  paused: false,
  finished: false,
  hintAt: null,
  hintUntil: 0,
  wrongAt: null,
  wrongUntil: 0,
  cursor: { x: PW / 2, y: PH / 2 },
  showCursor: false,
  lastTick: performance.now(),
};

function scene() { return SCENES[state.scene]; }
function remaining() { return scene().diffs.length - state.found.size; }

function say(text) { msgEl.textContent = text; }

function startScene(index, keepScore = true) {
  state.scene = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.timeLeft = scene().seconds;
  state.finished = false;
  state.paused = false;
  state.hintAt = null;
  if (!keepScore) state.score = 0;
  say(`${scene().name}: ${scene().diffs.length} differences are hiding. Click one!`);
  syncHud();
}

function syncHud() {
  leftEl.textContent = String(remaining());
  const t = Math.max(0, Math.ceil(state.timeLeft));
  clockEl.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  clockEl.style.color = t <= 20 && !state.finished ? '#ff8fa3' : '';
  scoreEl.textContent = String(state.score);
}

function drawPanel(panelIndex, changed) {
  const ox = PANEL_X[panelIndex];
  ctx.save();
  ctx.translate(ox, PANEL_Y);
  ctx.beginPath();
  ctx.rect(0, 0, PW, PH);
  ctx.clip();
  scene().paint(ctx, changed);
  ctx.restore();
  ctx.strokeStyle = '#14213d';
  ctx.lineWidth = 3;
  ctx.strokeRect(ox, PANEL_Y, PW, PH);
  label(ctx, panelIndex === 0 ? 'ORIGINAL' : 'TWIN', ox + 58, PANEL_Y + 18, 15, 'rgba(20,33,61,.75)');
}

function drawMarkers(now) {
  for (const diff of scene().diffs) {
    if (!state.found.has(diff.id)) continue;
    for (const ox of PANEL_X) {
      ring(ctx, ox + diff.x, PANEL_Y + diff.y, diff.r * 0.82, '#e63946', 5);
      ring(ctx, ox + diff.x, PANEL_Y + diff.y, diff.r * 0.82 + 6, 'rgba(255,255,255,.85)', 2.5);
      disc(ctx, ox + diff.x + diff.r * 0.58, PANEL_Y + diff.y - diff.r * 0.58, 13, '#06d6a0');
      label(ctx, '✓', ox + diff.x + diff.r * 0.58, PANEL_Y + diff.y - diff.r * 0.58 + 1, 16, '#ffffff');
    }
  }
  if (state.hintAt && now < state.hintUntil) {
    const pulse = 0.55 + 0.45 * Math.sin(now / 160);
    for (const ox of PANEL_X) {
      ring(ctx, ox + state.hintAt.x, PANEL_Y + state.hintAt.y,
        state.hintAt.r + 26 * pulse, 'rgba(255,209,102,.95)', 6);
    }
  }
  if (state.wrongAt && now < state.wrongUntil) {
    const { x, y, panel } = state.wrongAt;
    const cx = PANEL_X[panel] + x;
    const cy = PANEL_Y + y;
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 16); ctx.lineTo(cx + 16, cy + 16);
    ctx.moveTo(cx + 16, cy - 16); ctx.lineTo(cx - 16, cy + 16);
    ctx.stroke();
  }
  if (state.showCursor) {
    for (const ox of PANEL_X) {
      ring(ctx, ox + state.cursor.x, PANEL_Y + state.cursor.y, 20, '#ffd166', 4);
      disc(ctx, ox + state.cursor.x, PANEL_Y + state.cursor.y, 3.5, '#ffd166');
    }
  }
}

function drawBanner(now) {
  const total = scene().diffs.length;
  label(ctx, `Scene ${state.scene + 1} of ${SCENES.length} · ${scene().name}`,
    620, 22, 24, '#14213d');
  // progress pips
  for (let i = 0; i < total; i++) {
    disc(ctx, 620 - (total - 1) * 17 + i * 34, 540, 11,
      i < state.found.size ? '#06d6a0' : '#c9d4e8');
    if (i < state.found.size) {
      label(ctx, '✓', 620 - (total - 1) * 17 + i * 34, 541, 13, '#ffffff');
    }
  }
  if (state.finished) {
    ctx.fillStyle = 'rgba(20,33,61,.72)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    label(ctx, remaining() === 0 ? '🎉 Every difference found!' : '⏰ Time up!',
      620, 220, 52, '#ffd166');
    label(ctx, `Score ${state.score} · ${state.mistakes} wrong clicks · ${state.hints} hints left`,
      620, 282, 26, '#f6f1e7');
    const missed = scene().diffs.filter((d) => !state.found.has(d.id));
    if (missed.length) {
      label(ctx, `Still hiding: ${missed.map((d) => d.label).join(' · ')}`, 620, 330, 20, '#aab6cc');
      for (const diff of missed) {
        for (const ox of PANEL_X) {
          ring(ctx, ox + diff.x, PANEL_Y + diff.y, diff.r * 0.82, '#ffd166', 5);
        }
      }
    }
    label(ctx, 'Press N or “Next scene” to keep hunting', 620, 392, 22, '#f6f1e7');
  } else if (state.paused) {
    ctx.fillStyle = 'rgba(20,33,61,.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    label(ctx, '⏸ Paused — press P to resume', 620, 280, 40, '#ffd166');
  }
  void now;
}

function render(now) {
  ctx.fillStyle = '#f6f1e7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const changed = new Set(scene().diffs.map((d) => d.id));
  drawPanel(0, new Set());
  drawPanel(1, changed);
  drawMarkers(now);
  drawBanner(now);
}

function finish(won) {
  state.finished = true;
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5 + state.hints * 50;
    state.score += bonus;
    fanfareWin();
    say(`Scene clear! Time + hint bonus +${bonus}.`);
  } else {
    say('Time up — the gold rings show what was still hiding.');
  }
  syncHud();
}

function markAt(panel, x, y) {
  if (state.finished || state.paused) return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    chimeFound(state.streak);
    const flame = state.streak >= 3 ? ` 🔥 ${state.streak} in a row!` : '';
    say(`Found it — ${hit.label}! +${gained} · ${remaining()} still hiding.${flame}`);
    if (remaining() === 0) finish(true);
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongAt = { panel, x, y };
    state.wrongUntil = performance.now() + 650;
    buzzWrong();
    say('Not there — that detail matches. −5 seconds.');
    if (state.timeLeft <= 0) finish(false);
  }
  syncHud();
}

function useHint() {
  if (state.finished || state.paused) return;
  if (state.hints <= 0) { say('No hints left this scene — trust your eyes!'); return; }
  const hidden = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 40);
  state.hintAt = pick;
  state.hintUntil = performance.now() + 2400;
  sparkleHint();
  say(`Hint: something changed near “${pick.label.split(' ').slice(-2).join(' ')}”… (${state.hints} left)`);
  syncHud();
}

canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const cx = (event.clientX - rect.left) * (canvas.width / rect.width);
  const cy = (event.clientY - rect.top) * (canvas.height / rect.height);
  for (let p = 0; p < 2; p++) {
    const x = (cx - PANEL_X[p]) / SCALE;
    const y = (cy - PANEL_Y) / SCALE;
    if (x >= 0 && x <= PW && y >= 0 && y <= PH) { markAt(p, x, y); return; }
  }
});

document.getElementById('hint').addEventListener('click', useHint);
document.getElementById('restart').addEventListener('click', () => startScene(state.scene));
document.getElementById('next').addEventListener('click', () => startScene(state.scene + 1));

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'n') startScene(state.scene + 1);
  else if (key === 'p') { state.paused = !state.paused; say(state.paused ? 'Paused.' : 'Back to the hunt!'); }
  else if (key >= '1' && key <= '5') startScene(Number(key) - 1);
  else if (key.startsWith('arrow')) {
    state.showCursor = true;
    const step = event.shiftKey ? 42 : 16;
    if (key === 'arrowleft') state.cursor.x = Math.max(0, state.cursor.x - step);
    if (key === 'arrowright') state.cursor.x = Math.min(PW, state.cursor.x + step);
    if (key === 'arrowup') state.cursor.y = Math.max(0, state.cursor.y - step);
    if (key === 'arrowdown') state.cursor.y = Math.min(PH, state.cursor.y + step);
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    state.showCursor = true;
    markAt(0, state.cursor.x, state.cursor.y);
    event.preventDefault();
  }
});

function frame(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (!state.finished && !state.paused && !state.frozen) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; finish(false); }
    syncHud();
  }
  render(now);
  requestAnimationFrame(frame);
}

// Screenshot staging: ?shot=cover|bakery|reef|win freezes a lively mid-hunt
// state (markers on found spots, several still hiding, counter showing).
function stageShot(kind) {
  const plan = {
    cover: { scene: 0, found: 4, score: 475, time: 132, hints: 2 },
    bakery: { scene: 2, found: 4, score: 1125, time: 94, hints: 2 },
    reef: { scene: 4, found: 5, score: 1980, time: 71, hints: 1 },
    win: { scene: 1, found: 99, score: 2640, time: 48, hints: 2 },
  }[kind];
  if (!plan) return;
  startScene(plan.scene, false);
  state.score = plan.score;
  state.timeLeft = plan.time;
  state.hints = plan.hints;
  scene().diffs.slice(0, plan.found).forEach((d) => state.found.add(d.id));
  if (kind === 'win') state.finished = true;
  state.frozen = kind !== 'win'; // staged shots hold the clock, no overlay
  say(kind === 'win' ? 'Scene clear!' : `${remaining()} differences still hiding — keep looking!`);
  syncHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot); else startScene(0, false);
requestAnimationFrame(frame);
