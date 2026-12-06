// keeper-actor.js — Elian Voss, 72: faded orange oilskin, wide hat, white
// beard. Painted big enough to read as a silhouette from across the room.

export function keeperScale(keeper) {
  // A whisper of perspective: nearer the viewer, a touch larger.
  return 0.92 + Math.max(0, Math.min(1, (keeper.y - 460) / 100)) * 0.16;
}

export function paintKeeper(ctx, keeper, time) {
  const s = keeperScale(keeper);
  const x = keeper.x;
  const ground = keeper.y;
  const facing = keeper.facing;
  const stride = keeper.walking ? Math.sin(keeper.stride * 9) : 0;
  const bob = keeper.walking ? Math.abs(Math.cos(keeper.stride * 9)) * 5 : Math.sin(time * 1.6) * 1.6;
  const coatSway = keeper.walking ? Math.sin(keeper.stride * 9) * 7 : Math.sin(time * 1.3) * 2;

  ctx.save();
  ctx.translate(x, ground);
  ctx.scale(s * facing, s);

  // Soft shadow pooling at his boots.
  ctx.fillStyle = 'rgba(3,8,16,0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 52, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs and boots, swinging as he walks.
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const swing = stride * 26 * side;
    ctx.strokeStyle = side < 0 ? '#22344a' : '#2c425c';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(side * 11, -78);
    ctx.lineTo(side * 13 + swing * 0.55, -40);
    ctx.lineTo(side * 14 + swing, -8);
    ctx.stroke();
    ctx.fillStyle = '#141c28';
    ctx.beginPath();
    ctx.ellipse(side * 14 + swing + 7, -5, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // The great orange coat: a bell of oilskin, darker on the shadow side.
  const coatTop = -168 - bob;
  const coat = ctx.createLinearGradient(-46, coatTop, 50, -60);
  coat.addColorStop(0, '#8a3d12');
  coat.addColorStop(0.38, '#d96c1e');
  coat.addColorStop(0.62, '#f08a2e');
  coat.addColorStop(1, '#a34a14');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-30, coatTop);
  ctx.quadraticCurveTo(-52, -120 - bob, -46 + coatSway, -58);
  ctx.quadraticCurveTo(0, -46, 48 - coatSway, -58);
  ctx.quadraticCurveTo(52, -122 - bob, 30, coatTop);
  ctx.quadraticCurveTo(0, coatTop - 12, -30, coatTop);
  ctx.fill();

  // Coat folds and a warm rim of lamplight down the front.
  ctx.strokeStyle = 'rgba(90,36,8,0.55)';
  ctx.lineWidth = 4;
  for (const fx of [-26, -8, 14, 30]) {
    ctx.beginPath();
    ctx.moveTo(fx, coatTop + 16);
    ctx.quadraticCurveTo(fx + coatSway * 0.4, -110, fx + coatSway * 0.7, -62);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,205,130,0.75)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(4, coatTop + 8);
  ctx.quadraticCurveTo(8, -112 - bob, 6, -60);
  ctx.stroke();

  // Belt and brass buckle.
  ctx.fillStyle = '#3a2413';
  ctx.fillRect(-42, -104 - bob, 86, 13);
  ctx.fillStyle = '#d9a84e';
  ctx.fillRect(-8, -103 - bob, 17, 11);

  // Arms: one swinging free, sleeves wide as bellows.
  for (const side of [-1, 1]) {
    const swing = stride * 18 * -side;
    ctx.strokeStyle = side < 0 ? '#b85a18' : '#e07c24';
    ctx.lineWidth = 21;
    ctx.beginPath();
    ctx.moveTo(side * 32, coatTop + 14);
    ctx.quadraticCurveTo(side * 52, -128 - bob, side * 46 + swing, -92 - bob);
    ctx.stroke();
    ctx.fillStyle = '#caa07e';
    ctx.beginPath();
    ctx.arc(side * 46 + swing, -88 - bob, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Scarf, beard, weathered face.
  ctx.fillStyle = '#31566e';
  ctx.beginPath();
  ctx.ellipse(0, coatTop + 2, 30, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(-19, coatTop - 26);
  ctx.quadraticCurveTo(-24, coatTop + 16, -4, coatTop + 30);
  ctx.quadraticCurveTo(16, coatTop + 18, 19, coatTop - 24);
  ctx.quadraticCurveTo(0, coatTop - 12, -19, coatTop - 26);
  ctx.fill();
  ctx.fillStyle = '#d9ab84';
  ctx.beginPath();
  ctx.ellipse(2, coatTop - 34, 19, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#26313d';
  ctx.beginPath();
  ctx.arc(10, coatTop - 38, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,74,44,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, coatTop - 32);
  ctx.lineTo(19, coatTop - 26);
  ctx.stroke();

  // The wide sou'wester hat, brim dripping storm light.
  ctx.fillStyle = '#c65f16';
  ctx.beginPath();
  ctx.ellipse(0, coatTop - 50, 52, 13, -0.06, 0, Math.PI * 2);
  ctx.fill();
  const crown = ctx.createLinearGradient(-30, coatTop - 84, 30, coatTop - 48);
  crown.addColorStop(0, '#e07c24');
  crown.addColorStop(1, '#9c4a12');
  ctx.fillStyle = crown;
  ctx.beginPath();
  ctx.moveTo(-30, coatTop - 50);
  ctx.quadraticCurveTo(-28, coatTop - 86, 2, coatTop - 88);
  ctx.quadraticCurveTo(32, coatTop - 84, 30, coatTop - 50);
  ctx.quadraticCurveTo(0, coatTop - 40, -30, coatTop - 50);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,150,0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, coatTop - 52, 52, 13, -0.06, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();

  ctx.restore();
}

// Where Elian should stand to use a hotspot: just in front of it.
export function standingSpotFor(spot) {
  return {
    x: Math.max(70, Math.min(1210, spot.standX !== undefined ? spot.standX : spot.x + spot.w / 2)),
    y: spot.standY !== undefined ? spot.standY : 528,
  };
}
