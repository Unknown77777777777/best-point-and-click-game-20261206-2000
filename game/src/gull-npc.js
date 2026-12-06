// gull-npc.js — Biscuit, the old thief. He tilts his head, blinks, flaps,
// and above all he remembers whether Elian shared or shooed.

export function gullPerchFor(state) {
  // On the terrace railing early on; on the mirror rail once the lamp room
  // matters; beside Elian for the ending.
  if (state.flags.wheelTurned) return { x: 566, y: 330 };
  if (state.scene === 'lamp') return { x: 498, y: 134 };
  return { x: 800, y: 330 };
}

export function paintGull(ctx, x, y, time, mood, scale) {
  const s = scale || 1;
  const tilt = Math.sin(time * 1.7) * 0.14 + (mood === 'shooed' ? -0.12 : 0.05);
  const blink = (time % 3.4) > 3.22;
  const bob = Math.sin(time * 2.3) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);

  ctx.fillStyle = 'rgba(3,8,16,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 34, 40, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail feathers, fanned like a little grey flag.
  ctx.fillStyle = '#7e93a8';
  ctx.beginPath();
  ctx.moveTo(-34, 6);
  ctx.lineTo(-72, -6);
  ctx.lineTo(-66, 12);
  ctx.lineTo(-74, 22);
  ctx.lineTo(-36, 20);
  ctx.closePath();
  ctx.fill();

  // Body: a plump white teardrop with storm-blue shading underneath.
  const body = ctx.createLinearGradient(0, -34, 0, 34);
  body.addColorStop(0, '#f4f1e6');
  body.addColorStop(0.6, '#dfe6ea');
  body.addColorStop(1, '#93a9bc');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 2, 48, 32, -0.12, 0, Math.PI * 2);
  ctx.fill();

  // Folded wing, layered greys.
  ctx.fillStyle = '#a9bccd';
  ctx.beginPath();
  ctx.ellipse(-8, 2, 38, 20, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8299ae';
  ctx.beginPath();
  ctx.ellipse(-16, 8, 30, 14, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,92,112,0.6)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-38 + i * 6, 14 - i * 6);
    ctx.quadraticCurveTo(-8, 20 - i * 7, 22, 2 - i * 6);
    ctx.stroke();
  }

  // Skinny orange legs gripping the rail.
  ctx.strokeStyle = '#e08a2e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const lx of [-8, 12]) {
    ctx.beginPath();
    ctx.moveTo(lx, 28);
    ctx.lineTo(lx, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lx - 8, 42);
    ctx.lineTo(lx + 10, 42);
    ctx.stroke();
  }

  // Head, tilted the way gulls judge you.
  ctx.save();
  ctx.translate(38, -26);
  ctx.rotate(tilt);
  ctx.fillStyle = '#f7f4ea';
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8d4de';
  ctx.beginPath();
  ctx.ellipse(-6, -14, 17, 10, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Long orange beak with the red spot of a herring gull.
  ctx.fillStyle = '#f09a26';
  ctx.beginPath();
  ctx.moveTo(16, -6);
  ctx.lineTo(56, 2);
  ctx.lineTo(16, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c93b2e';
  ctx.beginPath();
  ctx.arc(42, 4, 4, 0, Math.PI * 2);
  ctx.fill();
  // Eye: bright, or narrowed if he was shooed.
  if (blink) {
    ctx.strokeStyle = '#26313d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(2, -6);
    ctx.lineTo(14, -6);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(8, -6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#141c28';
    ctx.beginPath();
    ctx.arc(9, -6, 3.4, 0, Math.PI * 2);
    ctx.fill();
    if (mood === 'shooed') {
      ctx.strokeStyle = '#26313d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(16, -11);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.restore();
}

// Biscuit mid-flap, used when he helps with the mirror.
export function paintGullFlying(ctx, x, y, time, scale) {
  const s = scale || 1;
  const flap = Math.sin(time * 14) * 0.7;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#e9edf0';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.rotate(side * (0.5 + flap * side));
    ctx.beginPath();
    ctx.ellipse(side * 46, 0, 48, 13, side * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#f7f4ea';
  ctx.beginPath();
  ctx.ellipse(0, 0, 40, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(34, -12, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f09a26';
  ctx.beginPath();
  ctx.moveTo(46, -14);
  ctx.lineTo(76, -8);
  ctx.lineTo(46, -4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

const KIND_LINES = [
  'Biscuit preens. A shared biscuit buys a loyal thief.',
  'He taps the rail twice. Grown-up talk, probably.',
  'Ten years of stolen biscuits, and tonight he is crew.',
  'Biscuit eyes the storm like it owes him crumbs.',
];
const SHOOED_LINES = [
  'Biscuit turns his back. The grudge is official.',
  'He mutters in gull. None of it sounds forgiving.',
  'Shooed once, remembered forever. That is the rule.',
  'Biscuit polishes his beak and ignores Elian completely.',
];
const UNDECIDED_LINES = [
  'Biscuit waits. He has stolen a thousand biscuits here.',
  'The old thief watches Elian, head tilted, hopeful.',
];

export function gullChatLine(state) {
  const choice = state.flags.gullChoice;
  const pool = choice === 'kind' ? KIND_LINES : choice === 'shooed' ? SHOOED_LINES : UNDECIDED_LINES;
  const line = pool[state.flags.gullChat % pool.length];
  state.flags.gullChat += 1;
  return line;
}
