// brushwork.js — seeded painterly strokes, gradients and hotspot glow.
// Every stroke comes from a fixed seed, so a given frame always paints the
// same way: the picture feels hand-brushed but never flickers or drifts.

export function seededRandom(seed) {
  let s = seed >>> 0;
  return function nextRandom() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  return g;
}

export function radialGlow(ctx, cx, cy, radius, inner, outer) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
}

// Short slanted dabs of paint scattered inside a rectangle.
export function brushDabs(ctx, seed, x, y, w, h, count, colours, length, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = x + rnd() * w;
    const py = y + rnd() * h;
    const len = length * (0.5 + rnd());
    const tilt = -0.35 + rnd() * 0.7;
    ctx.strokeStyle = colours[Math.floor(rnd() * colours.length)];
    ctx.globalAlpha = alpha * (0.4 + rnd() * 0.6);
    ctx.lineWidth = 2 + rnd() * 5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(tilt) * len, py + Math.sin(tilt) * len);
    ctx.stroke();
  }
  ctx.restore();
}

// Long sweeping strokes, for sea, sky and curved tower walls.
export function sweepStrokes(ctx, seed, x, y, w, h, count, colours, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const py = y + rnd() * h;
    const px = x + rnd() * w * 0.5;
    const len = w * (0.25 + rnd() * 0.5);
    const bend = (rnd() - 0.5) * 26;
    ctx.strokeStyle = colours[Math.floor(rnd() * colours.length)];
    ctx.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    ctx.lineWidth = 3 + rnd() * 8;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + len / 2, py + bend, px + len, py + bend * 0.4);
    ctx.stroke();
  }
  ctx.restore();
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// A warm breathing outline around a hotspot that still has work in it.
export function paintHotspotGlow(ctx, spot, time, strong) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 2.6 + spot.x * 0.01);
  ctx.save();
  ctx.strokeStyle = strong ? 'rgba(255,196,96,0.95)' : 'rgba(255,178,84,' + (0.28 + pulse * 0.3) + ')';
  ctx.lineWidth = strong ? 4 : 3;
  ctx.shadowColor = 'rgba(255,160,60,0.9)';
  ctx.shadowBlur = strong ? 22 : 10 + pulse * 8;
  roundedRectPath(ctx, spot.x + 3, spot.y + 3, spot.w - 6, spot.h - 6, 16);
  ctx.stroke();
  ctx.restore();
}

// Small dark pill with a verb in it, floating above a hotspot.
export function paintVerbLabel(ctx, text, cx, topY) {
  ctx.save();
  ctx.font = '700 21px Verdana, Geneva, sans-serif';
  const w = ctx.measureText(text).width + 30;
  const x = Math.max(8, Math.min(1280 - w - 8, cx - w / 2));
  const y = Math.max(8, topY - 42);
  ctx.fillStyle = 'rgba(8,16,30,0.88)';
  ctx.strokeStyle = 'rgba(255,196,96,0.9)';
  ctx.lineWidth = 2;
  roundedRectPath(ctx, x, y, w, 36, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9c4';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 19);
  ctx.restore();
}

export function paintVignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, w * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(2,6,14,0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Slanted rain: two depths of streaks, positions from the clock so the
// storm falls smoothly but any frozen time still paints a clean frame.
export function paintRain(ctx, time, w, h, strength) {
  ctx.save();
  ctx.lineCap = 'round';
  const rnd = seededRandom(9182);
  for (let layer = 0; layer < 2; layer++) {
    const count = layer === 0 ? 90 : 60;
    const speed = layer === 0 ? 620 : 980;
    const len = layer === 0 ? 26 : 44;
    ctx.strokeStyle = layer === 0 ? 'rgba(170,205,235,0.35)' : 'rgba(205,230,250,0.55)';
    ctx.lineWidth = layer === 0 ? 1.6 : 2.4;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const baseX = rnd() * (w + 240) - 120;
      const baseY = rnd() * (h + 160);
      const fall = (baseY + time * speed * strength) % (h + 160) - 80;
      const drift = fall * 0.32;
      ctx.moveTo(baseX + drift, fall);
      ctx.lineTo(baseX + drift - len * 0.32, fall + len);
    }
    ctx.stroke();
  }
  ctx.restore();
}
