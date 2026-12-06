// input-cursor.js — mouse hover verbs, pulsing unfinished hotspots, the
// Tab cycle for keyboard players, and the little item that follows the
// cursor while it is selected.

import { paintHotspotGlow, paintVerbLabel } from './brushwork.js';
import { spotIsUnfinished } from './story-state.js';
import { paintItemIcon } from './inventory-strip.js';

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

export function hotspotAt(spots, x, y) {
  for (const spot of spots) {
    if (pointInRect(x, y, spot)) return spot;
  }
  return null;
}

export function cycleHotspot(spots, current, direction) {
  if (!spots.length) return null;
  const index = current ? spots.findIndex((spot) => spot.id === current.id) : -1;
  const next = (index + direction + spots.length) % spots.length;
  return spots[next];
}

export function keyboardDirection(key) {
  const k = key.toLowerCase();
  if (k === 'arrowleft' || k === 'a') return { x: -1, y: 0 };
  if (k === 'arrowright' || k === 'd') return { x: 1, y: 0 };
  if (k === 'arrowup' || k === 'w') return { x: 0, y: -1 };
  if (k === 'arrowdown' || k === 's') return { x: 0, y: 1 };
  return null;
}

// Glow every unfinished hotspot; label the hovered, tabbed or shot-forced
// ones with their verb so the next click is never a guess.
export function paintHotspotHints(ctx, state, spots, verbFor) {
  for (const spot of spots) {
    const forced = state.shotLabels.includes(spot.id);
    const active = (state.hoverSpot && state.hoverSpot.id === spot.id) ||
      (state.tabSpot && state.tabSpot.id === spot.id);
    if (forced || active) paintHotspotGlow(ctx, spot, state.time, true);
    else if (spotIsUnfinished(state, spot.id)) paintHotspotGlow(ctx, spot, state.time, false);
  }
  const labelled = new Set(state.shotLabels);
  if (state.hoverSpot) labelled.add(state.hoverSpot.id);
  if (state.tabSpot) labelled.add(state.tabSpot.id);
  for (const spot of spots) {
    if (!labelled.has(spot.id)) continue;
    // Labels sit above their hotspot, nudged so neighbours never collide.
    const offsets = { mirror: { dx: -64, dy: 6 }, bell: { dx: 62, dy: 4 }, door: { dx: -18, dy: 0 } };
    const off = offsets[spot.id] || { dx: 0, dy: 0 };
    paintVerbLabel(ctx, verbFor(state, spot), spot.x + spot.w / 2 + off.dx, spot.y + off.dy);
  }
}

export function paintCursorItem(ctx, state) {
  if (!state.selectedItem) return;
  if (state.mouse.x < 0 || state.mouse.y < 0) return;
  ctx.save();
  ctx.globalAlpha = 0.92;
  paintItemIcon(ctx, state.selectedItem, state.mouse.x + 26, state.mouse.y + 30, 46, state);
  ctx.restore();
}
