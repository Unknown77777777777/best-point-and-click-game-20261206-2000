// painting-lamp-room.js — the lamp room as a painted plate: curved tower
// wall, giant glass lamp, tilted mirror, brass wheel, fuel cabinet, coat,
// table, stove and a rain-streaked window. Hotspot geometry lives here too.

import { brushDabs, sweepStrokes, radialGlow, roundedRectPath, seededRandom } from './brushwork.js';

export function lampRoomHotspots() {
  return [
    { id: 'wick', x: 592, y: 142, w: 116, h: 164, standX: 650 },
    { id: 'tank', x: 562, y: 316, w: 176, h: 108, standX: 650 },
    { id: 'stove', x: 1062, y: 422, w: 160, h: 128, standX: 1128 },
    { id: 'wheel', x: 944, y: 192, w: 228, h: 228, standX: 1046 },
    { id: 'mirror', x: 402, y: 46, w: 198, h: 198, standX: 498 },
    { id: 'cabinet', x: 52, y: 220, w: 182, h: 298, standX: 150 },
    { id: 'coat', x: 258, y: 192, w: 88, h: 242, standX: 306 },
    { id: 'funnel', x: 350, y: 352, w: 78, h: 68, standX: 392 },
    { id: 'matches', x: 434, y: 360, w: 72, h: 60, standX: 472 },
    { id: 'radio', x: 500, y: 340, w: 84, h: 82, standX: 540 },
    { id: 'window', x: 264, y: 40, w: 216, h: 156, standX: 372 },
    { id: 'door', x: 1204, y: 166, w: 76, h: 364, standX: 1176 },
  ];
}

function paintCurvedWall(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 562);
  wall.addColorStop(0, '#0d2138');
  wall.addColorStop(0.45, '#14304c');
  wall.addColorStop(0.78, '#10263e');
  wall.addColorStop(1, '#0a1a2c');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 562);
  // Tower ribs curving away on both sides.
  ctx.strokeStyle = 'rgba(6,14,24,0.65)';
  ctx.lineWidth = 10;
  for (const rx of [120, 330, 950, 1160]) {
    ctx.beginPath();
    ctx.moveTo(rx, -10);
    ctx.quadraticCurveTo(rx + (rx < 640 ? -36 : 36), 280, rx, 470);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120,170,205,0.16)';
  ctx.lineWidth = 3;
  for (const rx of [132, 342, 962, 1172]) {
    ctx.beginPath();
    ctx.moveTo(rx, -10);
    ctx.quadraticCurveTo(rx + (rx < 640 ? -36 : 36), 280, rx, 470);
    ctx.stroke();
  }
  sweepStrokes(ctx, 4101, 0, 10, 1280, 420, 46, ['#1b4066', '#0f2a46', '#1e4a66', '#123653'], 0.35);
  brushDabs(ctx, 4102, 0, 0, 1280, 440, 130, ['#20506e', '#0c243c', '#2a5a74'], 34, 0.3);
  // Riveted iron band under the roof.
  ctx.fillStyle = '#081627';
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillStyle = 'rgba(190,215,235,0.5)';
  for (let x = 30; x < 1280; x += 64) {
    ctx.beginPath();
    ctx.arc(x, 13, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintWoodenFloor(ctx, state) {
  const floor = ctx.createLinearGradient(0, 428, 0, 562);
  floor.addColorStop(0, '#4a3220');
  floor.addColorStop(0.4, '#5d4026');
  floor.addColorStop(1, '#33220f');
  ctx.fillStyle = floor;
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(640, 418, 1280, 452);
  ctx.lineTo(1280, 562);
  ctx.lineTo(0, 562);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Planks bending with the tower, warm where the lamp can reach.
  ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) {
    const y = 448 + i * 16;
    ctx.strokeStyle = i % 2 ? 'rgba(20,12,5,0.55)' : 'rgba(140,96,52,0.5)';
    ctx.beginPath();
    ctx.moveTo(-20, y + 14);
    ctx.quadraticCurveTo(640, y - 22, 1300, y + 14);
    ctx.stroke();
  }
  const rnd = seededRandom(7331);
  ctx.strokeStyle = 'rgba(24,14,6,0.6)';
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 1280;
    const y = 452 + rnd() * 104;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 14, y + 15);
    ctx.stroke();
  }
  if (state.flags.flameLit) {
    radialGlow(ctx, 650, 500, 430, 'rgba(255,166,66,0.30)', 'rgba(255,166,66,0)');
  }
  brushDabs(ctx, 7332, 0, 440, 1280, 120, 70, ['#7a552e', '#2e1e0e', '#8f6536'], 40, 0.35);
  ctx.restore();
  // A worn round rug under the lamp and a coil of rope by the door.
  ctx.fillStyle = 'rgba(122,44,38,0.75)';
  ctx.beginPath();
  ctx.ellipse(650, 526, 215, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217,168,78,0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(650, 526, 188, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#a8875a';
  ctx.lineWidth = 8;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(1006, 534, 44 - i * 11, 13 - i * 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function paintRainWindow(ctx, time) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(286, 192);
  ctx.lineTo(286, 104);
  ctx.quadraticCurveTo(286, 44, 372, 44);
  ctx.quadraticCurveTo(458, 44, 458, 104);
  ctx.lineTo(458, 192);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 40, 0, 196);
  sky.addColorStop(0, '#0a1c33');
  sky.addColorStop(0.62, '#14405c');
  sky.addColorStop(1, '#0d2f47');
  ctx.fillStyle = sky;
  ctx.fillRect(280, 38, 186, 162);
  radialGlow(ctx, 414, 76, 52, 'rgba(220,235,250,0.55)', 'rgba(220,235,250,0)');
  ctx.fillStyle = '#dfeaf4';
  ctx.beginPath();
  ctx.arc(414, 76, 17, 0, Math.PI * 2);
  ctx.fill();
  sweepStrokes(ctx, 5511, 282, 128, 176, 62, 16, ['#2a6a86', '#123c56', '#7fb2c4'], 0.6);
  // Rain running down the glass.
  const rnd = seededRandom(5512);
  ctx.strokeStyle = 'rgba(190,222,245,0.65)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 34; i++) {
    const x = 292 + rnd() * 160;
    const y = 48 + ((rnd() * 150 + time * (60 + rnd() * 90)) % 150);
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 17);
  }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#2b1d10';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(286, 194);
  ctx.lineTo(286, 104);
  ctx.quadraticCurveTo(286, 44, 372, 44);
  ctx.quadraticCurveTo(458, 44, 458, 104);
  ctx.lineTo(458, 194);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(372, 46);
  ctx.lineTo(372, 194);
  ctx.moveTo(286, 126);
  ctx.lineTo(458, 126);
  ctx.stroke();
}

function paintFuelCabinet(ctx, state) {
  const open = state.flags.cabinetOpen;
  ctx.save();
  // Body of old green-painted wood.
  const body = ctx.createLinearGradient(56, 224, 232, 516);
  body.addColorStop(0, '#2e5244');
  body.addColorStop(0.5, '#22443a');
  body.addColorStop(1, '#16302a');
  ctx.fillStyle = body;
  roundedRectPath(ctx, 56, 224, 176, 292, 10);
  ctx.fill();
  ctx.strokeStyle = '#0d201b';
  ctx.lineWidth = 6;
  ctx.stroke();
  brushDabs(ctx, 6201, 60, 230, 168, 280, 46, ['#386656', '#18362d', '#44705c'], 30, 0.4);
  if (!open) {
    ctx.strokeStyle = 'rgba(8,22,18,0.8)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(144, 232);
    ctx.lineTo(144, 508);
    ctx.stroke();
    for (const px of [76, 162]) {
      ctx.strokeStyle = 'rgba(120,180,150,0.35)';
      ctx.lineWidth = 3;
      roundedRectPath(ctx, px, 252, 52, 96, 6);
      ctx.stroke();
      roundedRectPath(ctx, px, 372, 52, 96, 6);
      ctx.stroke();
    }
    // Padlock, fat and brass.
    ctx.strokeStyle = '#c9ccd2';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(144, 356, 17, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#d9a84e';
    roundedRectPath(ctx, 124, 354, 40, 38, 7);
    ctx.fill();
    ctx.fillStyle = '#4a3208';
    ctx.beginPath();
    ctx.arc(144, 370, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(141, 370, 6, 12);
  } else {
    // Dark shelves inside, oil can waiting on the middle one.
    ctx.fillStyle = '#0b1c16';
    ctx.fillRect(68, 238, 152, 264);
    ctx.fillStyle = '#3a2a16';
    for (const sy of [330, 424]) ctx.fillRect(68, sy, 152, 10);
    // Jars and tins silhouettes.
    const rnd = seededRandom(6202);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = ['#31566e', '#6e4a22', '#4a5d3a'][i % 3];
      const jx = 80 + rnd() * 118;
      const jy = i < 4 ? 286 : 380;
      roundedRectPath(ctx, jx, jy, 24, 44, 5);
      ctx.fill();
    }
    if (!state.flags.oilTaken) {
      const can = ctx.createLinearGradient(104, 356, 176, 424);
      can.addColorStop(0, '#c24a34');
      can.addColorStop(1, '#7c281c');
      ctx.fillStyle = can;
      roundedRectPath(ctx, 106, 362, 66, 62, 9);
      ctx.fill();
      ctx.fillStyle = '#d9a84e';
      ctx.fillRect(128, 344, 22, 20);
      ctx.strokeStyle = '#e8b64c';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(172, 376);
      ctx.quadraticCurveTo(192, 394, 172, 412);
      ctx.stroke();
      ctx.fillStyle = '#f2d492';
      ctx.beginPath();
      ctx.ellipse(139, 394, 20, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7c281c';
      ctx.font = '700 19px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('OIL', 139, 401);
      radialGlow(ctx, 140, 388, 86, 'rgba(255,190,90,0.28)', 'rgba(255,190,90,0)');
    }
    // Doors swung wide.
    ctx.fillStyle = '#2a4f40';
    ctx.beginPath();
    ctx.moveTo(56, 224);
    ctx.lineTo(14, 248);
    ctx.lineTo(14, 500);
    ctx.lineTo(56, 516);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(232, 224);
    ctx.lineTo(268, 250);
    ctx.lineTo(268, 498);
    ctx.lineTo(232, 516);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function paintHangingCoat(ctx, state) {
  ctx.save();
  ctx.strokeStyle = '#1c1208';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(302, 196);
  ctx.quadraticCurveTo(302, 214, 318, 216);
  ctx.stroke();
  const coat = ctx.createLinearGradient(262, 210, 344, 430);
  coat.addColorStop(0, '#a34a14');
  coat.addColorStop(0.5, '#d96c1e');
  coat.addColorStop(1, '#7c360d');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(278, 222);
  ctx.quadraticCurveTo(302, 206, 326, 222);
  ctx.quadraticCurveTo(346, 300, 338, 424);
  ctx.quadraticCurveTo(302, 438, 266, 424);
  ctx.quadraticCurveTo(258, 300, 278, 222);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,36,8,0.6)';
  ctx.lineWidth = 4;
  for (const fx of [284, 302, 320]) {
    ctx.beginPath();
    ctx.moveTo(fx, 238);
    ctx.quadraticCurveTo(fx - 4, 330, fx, 420);
    ctx.stroke();
  }
  // Empty sleeves hanging at its sides.
  ctx.strokeStyle = '#b85a18';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(272, 252);
  ctx.quadraticCurveTo(258, 330, 264, 398);
  ctx.moveTo(332, 252);
  ctx.quadraticCurveTo(346, 330, 340, 398);
  ctx.stroke();
  ctx.fillStyle = '#31465c';
  ctx.beginPath();
  ctx.ellipse(302, 224, 17, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // The famous pocket, bulging a little until the key is taken.
  ctx.fillStyle = state.flags.keyTaken ? '#b85a18' : '#e07c24';
  roundedRectPath(ctx, 306, 336, 30, 36, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,36,8,0.75)';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (!state.flags.keyTaken) {
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(321, 338, 8, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function paintWorkTable(ctx, state, time) {
  ctx.save();
  ctx.fillStyle = '#3a2814';
  ctx.fillRect(336, 470, 16, 62);
  ctx.fillRect(548, 470, 16, 62);
  const top = ctx.createLinearGradient(324, 420, 580, 452);
  top.addColorStop(0, '#6e4a26');
  top.addColorStop(1, '#4a3016');
  ctx.fillStyle = top;
  roundedRectPath(ctx, 324, 420, 256, 34, 8);
  ctx.fill();
  brushDabs(ctx, 8401, 330, 422, 244, 28, 22, ['#8a5f30', '#38240e'], 34, 0.5);
  if (!state.flags.funnelTaken) {
    ctx.fillStyle = '#9db4c4';
    ctx.beginPath();
    ctx.moveTo(356, 376);
    ctx.lineTo(424, 376);
    ctx.lineTo(398, 410);
    ctx.lineTo(398, 428);
    ctx.lineTo(384, 428);
    ctx.lineTo(384, 410);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#31465c';
    ctx.beginPath();
    ctx.ellipse(390, 376, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(366, 382);
    ctx.lineTo(388, 408);
    ctx.stroke();
  }
  if (!state.flags.matchesTaken) {
    ctx.fillStyle = '#7a4a22';
    roundedRectPath(ctx, 440, 398, 62, 26, 5);
    ctx.fill();
    ctx.fillStyle = '#f2d492';
    ctx.font = '700 13px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 471, 416);
    ctx.strokeStyle = '#e8cf9e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const mx of [452, 468, 486]) {
      ctx.beginPath();
      ctx.moveTo(mx, 400);
      ctx.lineTo(mx + 4, 378);
      ctx.stroke();
      ctx.fillStyle = '#5b7d99';
      ctx.beginPath();
      ctx.arc(mx + 4, 376, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // The radio: warm dial, speaker cloth, crooked antenna.
  const radio = ctx.createLinearGradient(502, 356, 584, 424);
  radio.addColorStop(0, '#5d4026');
  radio.addColorStop(1, '#38240e');
  ctx.fillStyle = radio;
  roundedRectPath(ctx, 502, 356, 82, 66, 9);
  ctx.fill();
  ctx.strokeStyle = '#c7d3dc';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(574, 358);
  ctx.lineTo(616, 292);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(616, 292, 5, 0, Math.PI * 2);
  ctx.fill();
  const dialGlow = 0.75 + Math.sin(time * 7) * 0.12;
  ctx.fillStyle = 'rgba(255,190,90,' + dialGlow + ')';
  roundedRectPath(ctx, 514, 368, 58, 20, 5);
  ctx.fill();
  ctx.fillStyle = '#241708';
  for (let i = 0; i < 5; i++) ctx.fillRect(520 + i * 11, 372, 3, 12);
  ctx.fillStyle = '#1c1208';
  ctx.beginPath();
  ctx.arc(528, 406, 11, 0, Math.PI * 2);
  ctx.arc(558, 406, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintCurvedMirror(ctx, state) {
  const tilt = state.flags.mirrorStraight ? 0 : (3 - state.flags.mirrorTurns) * -0.085 - 0.1;
  ctx.save();
  ctx.translate(650, 258);
  ctx.rotate(tilt);
  // The great reflector: a crescent of silvered glass behind the lamp.
  const silver = ctx.createLinearGradient(-240, -220, 120, 160);
  silver.addColorStop(0, '#b9d2de');
  silver.addColorStop(0.35, '#6f93a8');
  silver.addColorStop(0.62, '#a8c4d2');
  silver.addColorStop(1, '#4c6a80');
  ctx.fillStyle = silver;
  ctx.beginPath();
  ctx.arc(0, 0, 238, Math.PI * 0.62, Math.PI * 1.52);
  ctx.arc(46, 0, 196, Math.PI * 1.52, Math.PI * 0.62, true);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#d9a84e';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(0, 0, 238, Math.PI * 0.62, Math.PI * 1.52);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(217,168,78,0.65)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(46, 0, 196, Math.PI * 0.66, Math.PI * 1.48);
  ctx.stroke();
  // Reflected storm light streaking the glass.
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 238, Math.PI * 0.62, Math.PI * 1.52);
  ctx.arc(46, 0, 196, Math.PI * 1.52, Math.PI * 0.62, true);
  ctx.closePath();
  ctx.clip();
  sweepStrokes(ctx, 9101, -250, -230, 300, 430, 30, ['#e6f2f8', '#5d8299', '#cfe2ec'], 0.4);
  if (state.flags.flameLit) {
    radialGlow(ctx, -120, -20, 190, 'rgba(255,186,92,0.5)', 'rgba(255,186,92,0)');
  }
  ctx.restore();
  // Rail and Biscuit's nest of twigs at the top.
  ctx.strokeStyle = '#8a6428';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 252, Math.PI * 1.08, Math.PI * 1.42);
  ctx.stroke();
  ctx.strokeStyle = '#5d4026';
  ctx.lineWidth = 4;
  const rnd = seededRandom(9102);
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * (1.14 + rnd() * 0.2);
    const nx = Math.cos(a) * 252;
    const ny = Math.sin(a) * 252;
    ctx.beginPath();
    ctx.moveTo(nx - 16 + rnd() * 12, ny + 6);
    ctx.lineTo(nx + 14 + rnd() * 14, ny - 8 + rnd() * 10);
    ctx.stroke();
  }
  ctx.restore();
}

function paintGreatLamp(ctx, state, time) {
  const f = state.flags;
  ctx.save();
  if (f.flameLit) {
    const flicker = 0.9 + Math.sin(time * 11) * 0.05 + Math.sin(time * 23) * 0.04;
    radialGlow(ctx, 650, 238, 360 * flicker, 'rgba(255,176,72,0.42)', 'rgba(255,140,40,0)');
    radialGlow(ctx, 650, 238, 170 * flicker, 'rgba(255,214,140,0.55)', 'rgba(255,180,80,0)');
  }
  // Pedestal and tank, brass gone green at the edges.
  const brass = ctx.createLinearGradient(562, 316, 738, 470);
  brass.addColorStop(0, '#a87c2e');
  brass.addColorStop(0.45, '#d9a84e');
  brass.addColorStop(1, '#7c5a1e');
  ctx.fillStyle = '#2c425c';
  ctx.beginPath();
  ctx.moveTo(596, 470);
  ctx.lineTo(704, 470);
  ctx.lineTo(686, 424);
  ctx.lineTo(614, 424);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = brass;
  roundedRectPath(ctx, 562, 330, 176, 98, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,50,8,0.7)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(562, 366);
  ctx.lineTo(738, 366);
  ctx.stroke();
  // Sight glass showing the oil level.
  ctx.fillStyle = '#12263e';
  roundedRectPath(ctx, 700, 344, 18, 66, 8);
  ctx.fill();
  if (f.tankFilled) {
    ctx.fillStyle = '#e8a83e';
    roundedRectPath(ctx, 703, 356, 12, 50, 6);
    ctx.fill();
  }
  ctx.fillStyle = '#4a3208';
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', 622, 392);
  if (f.funnelPlaced) {
    ctx.fillStyle = '#9db4c4';
    ctx.beginPath();
    ctx.moveTo(560, 292);
    ctx.lineTo(630, 292);
    ctx.lineTo(604, 330);
    ctx.lineTo(604, 348);
    ctx.lineTo(588, 348);
    ctx.lineTo(588, 330);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#31465c';
    ctx.beginPath();
    ctx.ellipse(595, 292, 35, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Burner collar and wick.
  ctx.fillStyle = '#8a6428';
  roundedRectPath(ctx, 606, 300, 88, 34, 8);
  ctx.fill();
  ctx.fillStyle = '#241708';
  ctx.fillRect(638, 276, 24, 28);
  if (f.flameLit) {
    const sway = Math.sin(time * 9) * 5;
    const flame = ctx.createRadialGradient(650 + sway, 238, 4, 650, 238, 58);
    flame.addColorStop(0, '#fff6d8');
    flame.addColorStop(0.35, '#ffd98f');
    flame.addColorStop(0.7, '#f08a2e');
    flame.addColorStop(1, 'rgba(220,90,20,0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(650 + sway * 1.6, 176);
    ctx.quadraticCurveTo(688, 232, 666, 278);
    ctx.quadraticCurveTo(650, 290, 634, 278);
    ctx.quadraticCurveTo(612, 232, 650 + sway * 1.6, 176);
    ctx.fill();
    ctx.fillStyle = '#fffbe8';
    ctx.beginPath();
    ctx.ellipse(650 + sway * 0.6, 246, 13, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#3a2a16';
    ctx.beginPath();
    ctx.ellipse(650, 272, 10, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The glass dome, tall as a man, with painted highlights.
  const glass = ctx.createLinearGradient(566, 90, 734, 330);
  glass.addColorStop(0, 'rgba(190,222,245,0.20)');
  glass.addColorStop(0.5, f.flameLit ? 'rgba(255,205,130,0.13)' : 'rgba(160,195,225,0.10)');
  glass.addColorStop(1, 'rgba(120,165,200,0.22)');
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(578, 330);
  ctx.quadraticCurveTo(562, 170, 612, 104);
  ctx.quadraticCurveTo(650, 76, 688, 104);
  ctx.quadraticCurveTo(738, 170, 722, 330);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(205,230,250,0.65)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(600, 300);
  ctx.quadraticCurveTo(588, 190, 622, 122);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(706, 290);
  ctx.quadraticCurveTo(716, 200, 694, 138);
  ctx.stroke();
  // Chimney cap and hanging chain.
  ctx.fillStyle = '#31465c';
  ctx.beginPath();
  ctx.moveTo(606, 104);
  ctx.quadraticCurveTo(650, 62, 694, 104);
  ctx.lineTo(676, 116);
  ctx.quadraticCurveTo(650, 96, 624, 116);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,180,200,0.7)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(650, 70);
  ctx.lineTo(650, 26);
  ctx.stroke();
  ctx.restore();
}

function paintBrassWheel(ctx, state, time) {
  const cx = 1058;
  const cy = 306;
  const angle = state.flags.wheelTurned ? time * 0.9 : 0.4;
  ctx.save();
  radialGlow(ctx, cx, cy, 150, 'rgba(255,190,90,0.14)', 'rgba(255,190,90,0)');
  // Gear teeth behind the rim.
  ctx.fillStyle = '#6e4f1c';
  for (let i = 0; i < 18; i++) {
    const a = angle * 0.6 + (i / 18) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 104, cy + Math.sin(a) * 104);
    ctx.rotate(a);
    ctx.fillRect(-7, -10, 20, 20);
    ctx.restore();
  }
  const rim = ctx.createLinearGradient(cx - 110, cy - 110, cx + 110, cy + 110);
  rim.addColorStop(0, '#e8c26a');
  rim.addColorStop(0.5, '#b8862f');
  rim.addColorStop(1, '#7c5a1e');
  ctx.strokeStyle = rim;
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.arc(cx, cy, 100, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,190,0.65)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 100, Math.PI * 1.05, Math.PI * 1.55);
  ctx.stroke();
  ctx.lineWidth = 13;
  ctx.strokeStyle = '#a87c2e';
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = angle + (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9a84e';
  ctx.beginPath();
  ctx.arc(cx, cy, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3208';
  ctx.beginPath();
  ctx.arc(cx, cy, 11, 0, Math.PI * 2);
  ctx.fill();
  // Crank handle, worn smooth.
  const hx = cx + Math.cos(angle) * 100;
  const hy = cy + Math.sin(angle) * 100;
  ctx.fillStyle = '#5d4026';
  ctx.beginPath();
  ctx.arc(hx, hy, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5f30';
  ctx.beginPath();
  ctx.arc(hx - 4, hy - 4, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintStove(ctx, time) {
  ctx.save();
  radialGlow(ctx, 1140, 486, 130, 'rgba(255,140,50,0.30)', 'rgba(255,140,50,0)');
  ctx.fillStyle = '#1a2432';
  ctx.fillRect(1168, 300, 30, 140);
  ctx.fillStyle = '#0f1826';
  ctx.fillRect(1168, 300, 10, 140);
  const iron = ctx.createLinearGradient(1072, 430, 1214, 548);
  iron.addColorStop(0, '#2c3a4c');
  iron.addColorStop(1, '#141e2c');
  ctx.fillStyle = iron;
  roundedRectPath(ctx, 1072, 430, 142, 116, 14);
  ctx.fill();
  ctx.strokeStyle = '#050b14';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#0a1220';
  ctx.fillRect(1088, 546, 14, 16);
  ctx.fillRect(1184, 546, 14, 16);
  // Fire door, flames licking behind the grate.
  ctx.fillStyle = '#200f04';
  roundedRectPath(ctx, 1100, 458, 86, 62, 10);
  ctx.fill();
  const flicker = Math.sin(time * 13) * 4;
  for (let i = 0; i < 4; i++) {
    const fx = 1116 + i * 19;
    const fh = 34 + Math.sin(time * 11 + i * 1.7) * 8;
    const fg = ctx.createLinearGradient(fx, 520, fx, 520 - fh);
    fg.addColorStop(0, '#c24a12');
    fg.addColorStop(0.6, '#f08a2e');
    fg.addColorStop(1, '#ffd98f');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx - 9, 518);
    ctx.quadraticCurveTo(fx + flicker * 0.4, 518 - fh, fx + 9, 518);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#050b14';
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(1112 + i * 21, 460);
    ctx.lineTo(1112 + i * 21, 518);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9a84e';
  ctx.beginPath();
  ctx.arc(1198, 489, 7, 0, Math.PI * 2);
  ctx.fill();
  // Kettle on top, steaming faintly.
  ctx.fillStyle = '#31465c';
  ctx.beginPath();
  ctx.ellipse(1143, 424, 34, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,235,250,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1168, 408);
  ctx.quadraticCurveTo(1180 + Math.sin(time * 3) * 4, 386, 1172, 366);
  ctx.stroke();
  ctx.restore();
}

function paintTerraceDoor(ctx) {
  ctx.save();
  const door = ctx.createLinearGradient(1206, 170, 1280, 530);
  door.addColorStop(0, '#22443a');
  door.addColorStop(1, '#122a24');
  ctx.fillStyle = door;
  ctx.beginPath();
  ctx.moveTo(1212, 530);
  ctx.lineTo(1212, 232);
  ctx.quadraticCurveTo(1212, 170, 1252, 168);
  ctx.lineTo(1280, 168);
  ctx.lineTo(1280, 530);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0a1c16';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#0d2f47';
  ctx.beginPath();
  ctx.arc(1248, 268, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a84e';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(1228, 386, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,205,130,0.75)';
  ctx.fillRect(1210, 240, 4, 284);
  ctx.restore();
}

export function paintLampRoom(ctx, state) {
  const time = state.time;
  paintCurvedWall(ctx);
  paintRainWindow(ctx, time);
  paintCurvedMirror(ctx, state);
  paintWoodenFloor(ctx, state);
  paintFuelCabinet(ctx, state);
  paintHangingCoat(ctx, state);
  paintWorkTable(ctx, state, time);
  paintBrassWheel(ctx, state, time);
  paintStove(ctx, time);
  paintTerraceDoor(ctx);
  paintGreatLamp(ctx, state, time);
}
