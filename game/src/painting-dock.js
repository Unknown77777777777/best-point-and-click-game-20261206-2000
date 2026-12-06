// painting-dock.js — the terrace in the storm: tower door, fog bell,
 // biscuit crate, iron railing, black rocks, white water, and the little
// ferry Petrel feeling her way toward the light that is not there. Yet.

import { brushDabs, sweepStrokes, radialGlow, roundedRectPath, seededRandom, paintRain } from './brushwork.js';

export function dockHotspots() {
  return [
    { id: 'gull', x: 724, y: 248, w: 156, h: 144, standX: 796 },
    { id: 'crate', x: 316, y: 394, w: 144, h: 120, standX: 392 },
    { id: 'bell', x: 212, y: 166, w: 84, h: 216, standX: 262 },
    { id: 'ship', x: 916, y: 196, w: 308, h: 178, standX: 1052 },
    { id: 'door', x: 52, y: 146, w: 144, h: 384, standX: 158 },
  ];
}

export function playAgainRect() {
  return { x: 520, y: 452, w: 240, h: 58 };
}

function paintStormSky(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#060f1f');
  sky.addColorStop(0.55, '#0e2742');
  sky.addColorStop(1, '#17405c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 400);
  radialGlow(ctx, 1090, 84, 150, 'rgba(205,228,248,0.35)', 'rgba(205,228,248,0)');
  ctx.fillStyle = 'rgba(223,234,244,0.9)';
  ctx.beginPath();
  ctx.arc(1090, 84, 30, 0, Math.PI * 2);
  ctx.fill();
  // Racing cloud banks, torn by the wind.
  const drift = (time * 26) % 420;
  for (let bank = 0; bank < 3; bank++) {
    const by = 36 + bank * 58;
    ctx.fillStyle = bank % 2 ? 'rgba(16,36,58,0.85)' : 'rgba(10,26,44,0.9)';
    for (let i = -1; i < 5; i++) {
      const cx = i * 420 - drift + bank * 130;
      ctx.beginPath();
      ctx.ellipse(cx, by, 230, 34 + bank * 6, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 130, by + 14, 170, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  sweepStrokes(ctx, 2201, 0, 0, 1280, 300, 40, ['#1e4a66', '#0c243c', '#2a5a74'], 0.35);
}

function paintSeaAndRocks(ctx, state) {
  const time = state.time;
  const sea = ctx.createLinearGradient(0, 330, 0, 562);
  sea.addColorStop(0, '#14405c');
  sea.addColorStop(0.5, '#0d2f47');
  sea.addColorStop(1, '#071e33');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 330, 1280, 232);
  // Moon path glittering through the swell.
  const rnd = seededRandom(2202);
  ctx.strokeStyle = 'rgba(190,222,245,0.5)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const y = 342 + rnd() * 190;
    const x = 1010 + (rnd() - 0.5) * (90 + (y - 330) * 0.7);
    ctx.lineWidth = 2 + rnd() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 18 + rnd() * 42, y);
    ctx.stroke();
  }
  sweepStrokes(ctx, 2203, 0, 336, 1280, 210, 52, ['#2a6a86', '#0a2a42', '#3d84a0', '#7fb2c4'], 0.45);
  // Whitecaps rising and falling.
  ctx.strokeStyle = 'rgba(230,244,250,0.5)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 14; i++) {
    const wx = 60 + i * 92 + Math.sin(time * 0.9 + i * 1.9) * 14;
    const wy = 392 + (i % 4) * 42 + Math.cos(time * 1.3 + i) * 7;
    ctx.beginPath();
    ctx.arc(wx, wy, 24, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  // The black rocks Petrel must not meet, foam bursting over them.
  const rocks = [[560, 520, 210, 90], [820, 540, 260, 80], [1080, 524, 230, 92]];
  for (const [rx, ry, rw, rh] of rocks) {
    ctx.fillStyle = '#0a1624';
    ctx.beginPath();
    ctx.moveTo(rx - rw / 2, ry + rh / 2);
    ctx.lineTo(rx - rw * 0.28, ry - rh / 2);
    ctx.lineTo(rx + rw * 0.08, ry - rh * 0.34);
    ctx.lineTo(rx + rw * 0.34, ry - rh / 2);
    ctx.lineTo(rx + rw / 2, ry + rh / 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(90,130,160,0.35)';
    ctx.beginPath();
    ctx.moveTo(rx - rw * 0.28, ry - rh / 2);
    ctx.lineTo(rx + rw * 0.08, ry - rh * 0.34);
    ctx.lineTo(rx - rw * 0.05, ry + rh * 0.2);
    ctx.lineTo(rx - rw * 0.34, ry + rh * 0.24);
    ctx.closePath();
    ctx.fill();
    const burst = 0.6 + 0.4 * Math.sin(time * 1.8 + rx);
    ctx.fillStyle = 'rgba(238,248,252,' + (0.55 + burst * 0.35) + ')';
    for (let i = 0; i < 9; i++) {
      const fx = rx - rw * 0.42 + i * rw * 0.1;
      const fy = ry - rh * 0.3 - Math.abs(Math.sin(time * 2.2 + i * 1.3 + rx)) * 26 * burst;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 20, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function paintPetrel(ctx, state) {
  const time = state.time;
  const safe = state.flags.wheelTurned;
  const cx = safe ? 1010 : 1064;
  const cy = 310 + Math.sin(time * 1.15) * 7;
  const tilt = Math.sin(time * 0.9) * 0.045 + (safe ? -0.05 : 0.03);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  radialGlow(ctx, 0, -30, 170, 'rgba(255,190,90,0.30)', 'rgba(255,190,90,0)');
  // Hull, dark against the sea, bow toward the rocks.
  const hull = ctx.createLinearGradient(0, -10, 0, 66);
  hull.addColorStop(0, '#31465c');
  hull.addColorStop(1, '#101e2e');
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(-138, 6);
  ctx.lineTo(112, 6);
  ctx.quadraticCurveTo(150, 16, 128, 44);
  ctx.quadraticCurveTo(60, 70, -70, 62);
  ctx.quadraticCurveTo(-128, 52, -138, 6);
  ctx.fill();
  ctx.fillStyle = '#c24a34';
  ctx.fillRect(-138, 0, 262, 9);
  // Cabin with warm windows: people inside, trusting the light.
  ctx.fillStyle = '#e3dcc8';
  roundedRectPath(ctx, -86, -58, 142, 60, 8);
  ctx.fill();
  ctx.fillStyle = '#22344a';
  ctx.fillRect(-94, -68, 158, 14);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#ffca6a';
    roundedRectPath(ctx, -72 + i * 34, -44, 24, 28, 4);
    ctx.fill();
    ctx.strokeStyle = '#5d4026';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // Wheelhouse, funnel, mast light.
  ctx.fillStyle = '#d8d0ba';
  roundedRectPath(ctx, 52, -84, 58, 84, 7);
  ctx.fill();
  ctx.fillStyle = '#ffca6a';
  roundedRectPath(ctx, 62, -72, 38, 26, 4);
  ctx.fill();
  ctx.fillStyle = '#1a2432';
  ctx.fillRect(-118, -92, 30, 92);
  ctx.fillStyle = '#c24a34';
  ctx.fillRect(-118, -92, 30, 14);
  for (let i = 0; i < 5; i++) {
    const sx = -104 - i * 30 - ((time * 24 + i * 14) % 20);
    ctx.fillStyle = 'rgba(198,214,228,' + (0.34 - i * 0.055) + ')';
    ctx.beginPath();
    ctx.ellipse(sx, -106 - i * 13, 15 + i * 6, 9 + i * 3.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#0f1826';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 4);
  ctx.lineTo(128, -118);
  ctx.stroke();
  ctx.fillStyle = safe ? '#b8ffc8' : '#ffe9b0';
  ctx.beginPath();
  ctx.arc(128, -122, 8, 0, Math.PI * 2);
  ctx.fill();
  radialGlow(ctx, 128, -122, 44, 'rgba(255,233,176,0.55)', 'rgba(255,233,176,0)');
  ctx.fillStyle = '#f2e8d2';
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PETREL', -8, 42);
  // Wake curling away as she turns.
  ctx.strokeStyle = 'rgba(230,244,250,0.7)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-140, 52);
  ctx.quadraticCurveTo(-220, 66, -300, safe ? 30 : 74);
  ctx.stroke();
  ctx.restore();
}

function paintTowerAndDeck(ctx, state) {
  const time = state.time;
  // The tower wall sweeping in from the left.
  const tower = ctx.createLinearGradient(0, 0, 300, 0);
  tower.addColorStop(0, '#0c1e33');
  tower.addColorStop(0.7, '#1b3a56');
  tower.addColorStop(1, '#122a42');
  ctx.fillStyle = tower;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(238, 0);
  ctx.quadraticCurveTo(292, 280, 262, 562);
  ctx.lineTo(0, 562);
  ctx.closePath();
  ctx.fill();
  // Painted bands of the lighthouse, worn by weather.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(238, 0);
  ctx.quadraticCurveTo(292, 280, 262, 562);
  ctx.lineTo(0, 562);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = 'rgba(226,220,200,0.10)';
  ctx.fillRect(0, 66, 300, 64);
  ctx.fillStyle = 'rgba(178,64,44,0.17)';
  ctx.fillRect(0, 130, 300, 52);
  brushDabs(ctx, 3301, 0, 0, 290, 562, 90, ['#2a5a74', '#0a1c30', '#386a84'], 36, 0.35);
  ctx.restore();
  // Door back into the lamp room, lamplight in the porthole.
  const door = ctx.createLinearGradient(58, 150, 192, 530);
  door.addColorStop(0, '#2a5244');
  door.addColorStop(1, '#16302a');
  ctx.fillStyle = door;
  ctx.beginPath();
  ctx.moveTo(60, 530);
  ctx.lineTo(60, 226);
  ctx.quadraticCurveTo(60, 152, 126, 150);
  ctx.quadraticCurveTo(192, 152, 192, 226);
  ctx.lineTo(192, 530);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#081c16';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.fillStyle = state.flags.flameLit ? '#ffca6a' : '#0d2f47';
  ctx.beginPath();
  ctx.arc(126, 252, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a84e';
  ctx.lineWidth = 7;
  ctx.stroke();
  if (state.flags.flameLit) radialGlow(ctx, 126, 252, 76, 'rgba(255,190,90,0.4)', 'rgba(255,190,90,0)');
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(172, 392, 10, 0, Math.PI * 2);
  ctx.fill();

  // Deck boards curving round the tower.
  const deck = ctx.createLinearGradient(0, 448, 0, 562);
  deck.addColorStop(0, '#4c3620');
  deck.addColorStop(1, '#2a1c0e');
  ctx.fillStyle = deck;
  ctx.beginPath();
  ctx.moveTo(0, 486);
  ctx.quadraticCurveTo(640, 438, 1280, 478);
  ctx.lineTo(1280, 562);
  ctx.lineTo(0, 562);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const y = 472 + i * 15;
    ctx.strokeStyle = i % 2 ? 'rgba(16,9,3,0.6)' : 'rgba(150,104,56,0.5)';
    ctx.beginPath();
    ctx.moveTo(-20, y + 16);
    ctx.quadraticCurveTo(640, y - 26, 1300, y + 12);
    ctx.stroke();
  }
  brushDabs(ctx, 3302, 0, 452, 1280, 110, 60, ['#7a552e', '#241708', '#5d7d99'], 38, 0.32);
  ctx.restore();

  // Iron railing: two rails and a row of balusters over the drop.
  ctx.strokeStyle = '#0a141f';
  ctx.lineCap = 'round';
  for (let x = 268; x <= 1270; x += 52) {
    const topY = 386 - Math.sin((x / 1280) * Math.PI) * 16;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(x, topY + 96);
    ctx.stroke();
  }
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(252, 392);
  ctx.quadraticCurveTo(760, 356, 1280, 384);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(190,222,245,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(252, 387);
  ctx.quadraticCurveTo(760, 351, 1280, 379);
  ctx.stroke();
  ctx.strokeStyle = '#0a141f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(252, 438);
  ctx.quadraticCurveTo(760, 404, 1280, 430);
  ctx.stroke();
  void time;
}

function paintFogBell(ctx, state) {
  const sway = Math.sin(state.time * 1.9) * 0.05;
  ctx.save();
  ctx.fillStyle = '#2b1d10';
  ctx.fillRect(216, 176, 14, 250);
  ctx.fillRect(216, 176, 84, 14);
  ctx.translate(272, 190);
  ctx.rotate(sway);
  const bell = ctx.createLinearGradient(-36, 0, 36, 90);
  bell.addColorStop(0, '#e8c26a');
  bell.addColorStop(0.55, '#b8862f');
  bell.addColorStop(1, '#7c5a1e');
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(-38, 34, -42, 76);
  ctx.quadraticCurveTo(0, 90, 42, 76);
  ctx.quadraticCurveTo(38, 34, 14, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3208';
  ctx.beginPath();
  ctx.ellipse(0, 80, 42, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,190,0.8)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, 22);
  ctx.quadraticCurveTo(-32, 48, -30, 68);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(74,50,8,0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-38, 58);
  ctx.quadraticCurveTo(0, 70, 38, 58);
  ctx.stroke();
  ctx.fillStyle = '#3a2a10';
  ctx.beginPath();
  ctx.arc(0, 88, 9, 0, Math.PI * 2);
  ctx.fill();
  // Rope hanging within reach.
  ctx.strokeStyle = '#c9b18a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 86);
  ctx.quadraticCurveTo(8, 150, 2, 196);
  ctx.stroke();
  ctx.fillStyle = '#8a5f30';
  ctx.beginPath();
  ctx.arc(2, 202, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintBiscuitCrate(ctx, state) {
  ctx.save();
  const wood = ctx.createLinearGradient(322, 402, 454, 512);
  wood.addColorStop(0, '#7a552e');
  wood.addColorStop(1, '#4c3418');
  ctx.fillStyle = wood;
  roundedRectPath(ctx, 322, 420, 132, 92, 8);
  ctx.fill();
  ctx.strokeStyle = '#2a1a08';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.lineWidth = 4;
  for (const y of [448, 478]) {
    ctx.beginPath();
    ctx.moveTo(326, y);
    ctx.lineTo(450, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(330, 512);
  ctx.lineTo(446, 424);
  ctx.stroke();
  brushDabs(ctx, 4401, 326, 424, 124, 84, 24, ['#96682f', '#38240e'], 30, 0.45);
  // Lid ajar, biscuits peeking out until taken.
  ctx.save();
  ctx.translate(322, 420);
  ctx.rotate(-0.16);
  ctx.fillStyle = '#8a5f30';
  roundedRectPath(ctx, 0, -16, 138, 20, 6);
  ctx.fill();
  ctx.restore();
  if (!state.flags.biscuitTaken) {
    for (const [bx, by] of [[356, 412], [392, 404], [424, 414]]) {
      ctx.fillStyle = '#e0aa58';
      ctx.beginPath();
      ctx.arc(bx, by, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a4a22';
      for (const [dx, dy] of [[-6, -4], [5, 3], [0, -9]]) {
        ctx.beginPath();
        ctx.arc(bx + dx, by + dy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = 'rgba(246,236,216,0.92)';
  ctx.font = '700 18px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BISCUITS', 388, 472);
  ctx.restore();
}

function paintEndingBeam(ctx, state) {
  if (!state.flags.wheelTurned) return;
  const time = state.time;
  const sweep = Math.sin(time * 0.55) * 0.16;
  ctx.save();
  ctx.translate(150, 108);
  ctx.rotate(0.24 + sweep);
  const beam = ctx.createLinearGradient(0, 0, 980, 0);
  beam.addColorStop(0, 'rgba(255,232,170,0.85)');
  beam.addColorStop(0.55, 'rgba(255,205,120,0.34)');
  beam.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(990, -120);
  ctx.lineTo(990, 150);
  ctx.lineTo(0, 20);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  radialGlow(ctx, 150, 108, 130, 'rgba(255,226,160,0.75)', 'rgba(255,190,90,0)');
  // A second, fainter sweep the other way, as the lens turns.
  ctx.save();
  ctx.translate(150, 108);
  ctx.rotate(Math.PI + 0.1 - sweep);
  const back = ctx.createLinearGradient(0, 0, 420, 0);
  back.addColorStop(0, 'rgba(255,220,150,0.4)');
  back.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = back;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(430, -70);
  ctx.lineTo(430, 80);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintDock(ctx, state) {
  paintStormSky(ctx, state.time);
  paintSeaAndRocks(ctx, state);
  paintPetrel(ctx, state);
  paintEndingBeam(ctx, state);
  paintTowerAndDeck(ctx, state);
  paintFogBell(ctx, state);
  paintBiscuitCrate(ctx, state);
  paintRain(ctx, state.time, 1280, 562, 1);
}

export function paintEndingCard(ctx, state) {
  if (!state.flags.wheelTurned) return;
  ctx.save();
  ctx.fillStyle = 'rgba(6,14,26,0.82)';
  ctx.strokeStyle = 'rgba(255,196,96,0.9)';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, 340, 26, 600, 92, 16);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText('THE LAST LIGHT OF GULLROCK', 640, 68);
  ctx.fillStyle = '#bfe0c8';
  ctx.font = 'italic 600 24px Georgia, serif';
  ctx.fillText('Petrel is safe.', 640, 100);
  const r = playAgainRect();
  const hovered = state.mouse.x >= r.x && state.mouse.x <= r.x + r.w &&
    state.mouse.y >= r.y && state.mouse.y <= r.y + r.h;
  ctx.fillStyle = hovered ? '#8a4a16' : 'rgba(13,29,51,0.92)';
  ctx.strokeStyle = '#ffc460';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, r.x, r.y, r.w, r.h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff3da';
  ctx.font = '700 28px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Play again', r.x + r.w / 2, r.y + r.h / 2 + 1);
  ctx.restore();
}
