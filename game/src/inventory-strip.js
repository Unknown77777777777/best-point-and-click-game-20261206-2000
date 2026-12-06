// inventory-strip.js — five big slots along the bottom, hand-painted item
// icons, the quiet objective, and the mute button in the corner.

import { INVENTORY_TOP, ITEM_NAMES } from './story-state.js';
import { roundedRectPath, verticalGradient } from './brushwork.js';

export const SLOT_SIZE = 72;
export const SLOT_GAP = 12;
export const SLOT_LEFT = 26;

export function inventorySlotRect(index) {
  return {
    x: SLOT_LEFT + index * (SLOT_SIZE + SLOT_GAP),
    y: INVENTORY_TOP + 4,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  };
}

export function muteButtonRect() {
  return { x: 1196, y: INVENTORY_TOP + 12, w: 62, h: 56 };
}

export function paintItemIcon(ctx, id, cx, cy, size, state) {
  ctx.save();
  ctx.translate(cx, cy);
  const u = size / 64;
  ctx.scale(u, u);
  ctx.lineCap = 'round';
  if (id === 'key') {
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(-14, -8, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#c9932f';
    ctx.beginPath();
    ctx.moveTo(-3, 3);
    ctx.lineTo(24, 26);
    ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(14, 17);
    ctx.lineTo(26, 10);
    ctx.moveTo(22, 24);
    ctx.lineTo(33, 17);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,190,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-18, -13, 10, Math.PI * 0.9, Math.PI * 1.6);
    ctx.stroke();
  } else if (id === 'funnel') {
    const tin = ctx.createLinearGradient(-28, -26, 28, 20);
    tin.addColorStop(0, '#c7d3dc');
    tin.addColorStop(0.5, '#7e93a8');
    tin.addColorStop(1, '#4c6176');
    ctx.fillStyle = tin;
    ctx.beginPath();
    ctx.moveTo(-30, -26);
    ctx.lineTo(30, -26);
    ctx.lineTo(7, 8);
    ctx.lineTo(7, 30);
    ctx.lineTo(-7, 30);
    ctx.lineTo(-7, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2c425c';
    ctx.beginPath();
    ctx.ellipse(0, -26, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -20);
    ctx.lineTo(-4, 4);
    ctx.stroke();
  } else if (id === 'oil') {
    const can = ctx.createLinearGradient(-24, -20, 26, 30);
    can.addColorStop(0, '#b8402e');
    can.addColorStop(0.55, '#8e2c20');
    can.addColorStop(1, '#5f1d15');
    ctx.fillStyle = can;
    roundedRectPath(ctx, -24, -14, 48, 46, 8);
    ctx.fill();
    ctx.fillStyle = '#d9a84e';
    ctx.fillRect(-9, -28, 18, 15);
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(24, -4);
    ctx.quadraticCurveTo(38, 8, 24, 22);
    ctx.stroke();
    ctx.fillStyle = '#f2d492';
    ctx.beginPath();
    ctx.ellipse(0, 9, 15, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8e2c20';
    ctx.font = '700 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OIL', 0, 10);
  } else if (id === 'matches') {
    ctx.fillStyle = '#7a4a22';
    roundedRectPath(ctx, -30, -6, 60, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#a8692f';
    roundedRectPath(ctx, -30, -6, 60, 13, 6);
    ctx.fill();
    ctx.fillStyle = '#f2d492';
    ctx.font = '700 11px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 0, 20);
    for (const [mx, lean] of [[-16, -0.22], [0, 0.05], [16, 0.28]]) {
      ctx.strokeStyle = '#e8cf9e';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(mx, -4);
      ctx.lineTo(mx + lean * 28, -27);
      ctx.stroke();
      const dry = state && state.flags.matchesDry;
      ctx.fillStyle = dry ? '#e4572e' : '#5b7d99';
      ctx.beginPath();
      ctx.ellipse(mx + lean * 28, -29, 6.5, 8, lean, 0, Math.PI * 2);
      ctx.fill();
      if (!dry) {
        ctx.fillStyle = 'rgba(140,190,235,0.95)';
        ctx.beginPath();
        ctx.ellipse(mx + lean * 28 + 6, -19, 4, 6, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (id === 'biscuit') {
    const crumb = ctx.createRadialGradient(-8, -10, 4, 0, 0, 34);
    crumb.addColorStop(0, '#eec27e');
    crumb.addColorStop(1, '#b57e35');
    ctx.fillStyle = crumb;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a5a20';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#7a4a22';
    for (const [dx, dy] of [[-14, -8], [8, -16], [16, 8], [-6, 14], [2, -2], [-20, 10]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state, objectiveText) {
  verticalGradient(ctx, 0, INVENTORY_TOP, 1280, 80, [
    [0, '#0d1d33'], [1, '#060f1e'],
  ]);
  ctx.fillStyle = 'rgba(255,180,84,0.5)';
  ctx.fillRect(0, INVENTORY_TOP, 1280, 2);

  for (let i = 0; i < 5; i++) {
    const r = inventorySlotRect(i);
    const id = state.inventory[i];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = selected ? '#3d2c12' : 'rgba(27,51,80,0.75)';
    ctx.strokeStyle = selected ? '#ffc460' : 'rgba(140,175,210,0.45)';
    ctx.lineWidth = selected ? 4 : 2;
    roundedRectPath(ctx, r.x, r.y - (selected ? 5 : 0), r.w, r.h, 12);
    ctx.fill();
    ctx.stroke();
    if (id) {
      paintItemIcon(ctx, id, r.x + r.w / 2, r.y + r.h / 2 - (selected ? 5 : 0), 58, state);
      ctx.fillStyle = 'rgba(6,15,30,0.85)';
      ctx.beginPath();
      ctx.arc(r.x + r.w - 12, r.y + r.h - 12, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(220,235,250,0.95)';
      ctx.font = '700 13px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), r.x + r.w - 12, r.y + r.h - 11);
    }
  }

  // Selected item name, or a gentle hint when hands are empty.
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (state.selectedItem) {
    ctx.fillStyle = '#ffd98f';
    ctx.font = '700 23px Georgia, serif';
    ctx.fillText(ITEM_NAMES[state.selectedItem] + ' — use it on…', 462, INVENTORY_TOP + 30);
  }
  ctx.fillStyle = 'rgba(205,226,245,0.92)';
  ctx.font = 'italic 600 23px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(objectiveText, 1178, INVENTORY_TOP + 42);
  ctx.restore();

  // Mute button.
  const m = muteButtonRect();
  ctx.fillStyle = 'rgba(27,51,80,0.9)';
  ctx.strokeStyle = 'rgba(140,175,210,0.6)';
  ctx.lineWidth = 2;
  roundedRectPath(ctx, m.x, m.y, m.w, m.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8f2fb';
  ctx.beginPath();
  ctx.moveTo(m.x + 14, m.y + 22);
  ctx.lineTo(m.x + 24, m.y + 22);
  ctx.lineTo(m.x + 36, m.y + 12);
  ctx.lineTo(m.x + 36, m.y + 44);
  ctx.lineTo(m.x + 24, m.y + 34);
  ctx.lineTo(m.x + 14, m.y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = state.muted ? '#e4572e' : '#9fd0a8';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (state.muted) {
    ctx.moveTo(m.x + 42, m.y + 18);
    ctx.lineTo(m.x + 54, m.y + 38);
    ctx.moveTo(m.x + 54, m.y + 18);
    ctx.lineTo(m.x + 42, m.y + 38);
  } else {
    ctx.arc(m.x + 38, m.y + 28, 11, -0.9, 0.9);
    ctx.moveTo(m.x + 46, m.y + 16);
    ctx.arc(m.x + 38, m.y + 28, 17, -0.9, 0.9);
  }
  ctx.stroke();
}
