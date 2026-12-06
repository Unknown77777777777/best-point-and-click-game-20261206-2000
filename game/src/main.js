// main.js — boot the game, run the loop, move Elian, route clicks and keys
// to the puzzle chain, and set up the four deterministic screenshot states.

import {
  createStoryState, resetStoryState, objectiveFor, giveItem,
  SCENE_HEIGHT, INVENTORY_TOP,
} from './story-state.js';
import { paintLampRoom, lampRoomHotspots } from './painting-lamp-room.js';
import { paintDock, dockHotspots, paintEndingCard, playAgainRect } from './painting-dock.js';
import { paintKeeper, standingSpotFor } from './keeper-actor.js';
import { paintGull, gullPerchFor } from './gull-npc.js';
import { drawDialogueBand, choiceButtonRects, offerGullChoice, speakLine } from './dialogue.js';
import { drawInventoryStrip, inventorySlotRect, muteButtonRect } from './inventory-strip.js';
import { hotspotAt, cycleHotspot, keyboardDirection, paintHotspotHints, paintCursorItem, pointInRect } from './input-cursor.js';
import { interactWithSpot, resolveGullChoice, verbForSpot } from './puzzle-chain.js';
import { paintVignette } from './brushwork.js';
import { wakeStormAudio, setStormMuted, playWoodenClick } from './audio-storm.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const state = createStoryState();
const heldKeys = new Set();
let endingTimer = 0;
let endingLineShown = false;

function currentSpots() {
  return state.scene === 'lamp' ? lampRoomHotspots() : dockHotspots();
}

const effects = {
  goScene(scene, keeperX) {
    state.scene = scene;
    state.keeper.x = keeperX;
    state.keeper.y = 530;
    state.keeper.targetX = null;
    state.pendingSpot = null;
    state.hoverSpot = null;
    state.tabSpot = null;
    state.fade = 1;
    if (scene === 'dock' && state.flags.wheelTurned) {
      endingTimer = 0;
      endingLineShown = false;
    }
  },
};

function fitCanvasToWindow() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  canvas.style.width = Math.floor(1280 * scale) + 'px';
  canvas.style.height = Math.floor(720 * scale) + 'px';
}
window.addEventListener('resize', fitCanvasToWindow);
fitCanvasToWindow();

function stagePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
  };
}

function walkKeeperTo(x, y, spot) {
  const keeper = state.keeper;
  const wasWalking = keeper.targetX !== null;
  keeper.facing = x >= keeper.x ? 1 : -1;
  if (wasWalking) {
    // A second click while walking hurries Elian straight there.
    keeper.x = x;
    keeper.y = y;
    keeper.targetX = null;
    keeper.walking = false;
    state.pendingSpot = null;
    if (spot) interactWithSpot(state, spot, effects);
    return;
  }
  keeper.targetX = x;
  keeper.targetY = y;
  state.pendingSpot = spot || null;
}

function updateKeeper(dt) {
  const keeper = state.keeper;
  let moveX = 0;
  let moveY = 0;
  for (const key of heldKeys) {
    const dir = keyboardDirection(key);
    if (dir) { moveX += dir.x; moveY += dir.y; }
  }
  if ((moveX || moveY) && !state.choice) {
    keeper.targetX = null;
    state.pendingSpot = null;
    const speed = 360;
    keeper.x = Math.max(56, Math.min(1224, keeper.x + moveX * speed * dt));
    keeper.y = Math.max(468, Math.min(550, keeper.y + moveY * speed * 0.55 * dt));
    if (moveX) keeper.facing = moveX > 0 ? 1 : -1;
    keeper.walking = true;
    keeper.stride += dt * 7;
    return;
  }
  if (keeper.targetX === null) {
    keeper.walking = false;
    return;
  }
  const dx = keeper.targetX - keeper.x;
  const dy = keeper.targetY - keeper.y;
  const dist = Math.hypot(dx, dy);
  const step = 620 * dt;
  keeper.walking = true;
  keeper.stride += dt * 8;
  if (dist <= Math.max(step, 6)) {
    keeper.x = keeper.targetX;
    keeper.y = keeper.targetY;
    keeper.targetX = null;
    keeper.walking = false;
    const spot = state.pendingSpot;
    state.pendingSpot = null;
    if (spot) interactWithSpot(state, spot, effects);
  } else {
    keeper.x += (dx / dist) * step;
    keeper.y += (dy / dist) * step;
    keeper.facing = dx >= 0 ? 1 : -1;
  }
}

function updateEnding(dt) {
  if (!state.flags.wheelTurned || endingLineShown) return;
  endingTimer += dt;
  if (endingTimer > 3.6) {
    endingLineShown = true;
    speakLine(state, 'ELIAN', state.flags.gullChoice === 'kind'
      ? 'We still work, old thief.'
      : 'We still work. Even you, old thief.');
  }
}

function renderGame() {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.scene === 'lamp') paintLampRoom(ctx, state);
  else paintDock(ctx, state);
  const perch = gullPerchFor(state);
  paintGull(ctx, perch.x, perch.y, state.time, state.flags.gullChoice, state.scene === 'lamp' ? 0.85 : 1);
  paintKeeper(ctx, state.keeper, state.time);
  paintHotspotHints(ctx, state, currentSpots(), verbForSpot);
  paintEndingCard(ctx, state);
  paintVignette(ctx, 1280, SCENE_HEIGHT);
  drawDialogueBand(ctx, state);
  drawInventoryStrip(ctx, state, objectiveFor(state));
  paintCursorItem(ctx, state);
  if (state.fade > 0) {
    ctx.fillStyle = 'rgba(3,7,14,' + Math.min(1, state.fade) + ')';
    ctx.fillRect(0, 0, 1280, SCENE_HEIGHT);
  }
}

let lastStamp = performance.now();
function gameLoop(stamp) {
  const dt = Math.min(0.05, (stamp - lastStamp) / 1000);
  lastStamp = stamp;
  if (!state.frozen) {
    state.time += dt;
    updateKeeper(dt);
    updateEnding(dt);
    if (state.fade > 0) state.fade = Math.max(0, state.fade - dt * 4.5);
  }
  renderGame();
  requestAnimationFrame(gameLoop);
}

canvas.addEventListener('pointermove', (event) => {
  const point = stagePoint(event);
  state.mouse = point;
  state.hoverSpot = point.y < SCENE_HEIGHT ? hotspotAt(currentSpots(), point.x, point.y) : null;
  const overButton = pointInRect(point.x, point.y, muteButtonRect()) ||
    (state.flags.wheelTurned && pointInRect(point.x, point.y, playAgainRect())) ||
    (state.choice && choiceButtonRects().some((r) => pointInRect(point.x, point.y, r)));
  canvas.style.cursor = state.hoverSpot || overButton || point.y >= INVENTORY_TOP ? 'pointer' : 'default';
});

canvas.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  state.selectedItem = null;
});

canvas.addEventListener('pointerdown', (event) => {
  wakeStormAudio(state);
  const point = stagePoint(event);
  state.mouse = point;
  if (event.button === 2) {
    state.selectedItem = null;
    return;
  }
  if (state.choice) {
    const rects = choiceButtonRects();
    for (let i = 0; i < rects.length; i++) {
      if (pointInRect(point.x, point.y, rects[i])) {
        resolveGullChoice(state, state.choice.options[i].id);
        return;
      }
    }
    return;
  }
  if (pointInRect(point.x, point.y, muteButtonRect())) {
    state.muted = !state.muted;
    setStormMuted(state);
    return;
  }
  if (point.y >= INVENTORY_TOP) {
    for (let i = 0; i < state.inventory.length; i++) {
      if (pointInRect(point.x, point.y, inventorySlotRect(i))) {
        const id = state.inventory[i];
        state.selectedItem = state.selectedItem === id ? null : id;
        playWoodenClick();
        return;
      }
    }
    return;
  }
  if (point.y >= SCENE_HEIGHT) return;
  if (state.flags.wheelTurned && pointInRect(point.x, point.y, playAgainRect())) {
    resetStoryState(state);
    endingTimer = 0;
    endingLineShown = false;
    playWoodenClick();
    return;
  }
  const spot = hotspotAt(currentSpots(), point.x, point.y);
  if (spot) {
    const stand = standingSpotFor(spot);
    if (Math.abs(state.keeper.x - stand.x) < 26 && state.keeper.targetX === null) {
      state.keeper.facing = spot.x + spot.w / 2 >= state.keeper.x ? 1 : -1;
      interactWithSpot(state, spot, effects);
    } else {
      walkKeeperTo(stand.x, stand.y, spot);
    }
    return;
  }
  // Plain floor: walk there.
  const floorY = Math.max(468, Math.min(550, point.y));
  walkKeeperTo(Math.max(56, Math.min(1224, point.x)), floorY, null);
});

window.addEventListener('keydown', (event) => {
  wakeStormAudio(state);
  const key = event.key;
  if (key === 'Tab') {
    event.preventDefault();
    state.tabSpot = cycleHotspot(currentSpots(), state.tabSpot, event.shiftKey ? -1 : 1);
    return;
  }
  if (state.choice) {
    if (key === 'ArrowLeft' || key === 'ArrowRight' || key.toLowerCase() === 'a' || key.toLowerCase() === 'd') {
      state.choice.picked = state.choice.picked === 0 ? 1 : 0;
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      resolveGullChoice(state, state.choice.options[state.choice.picked].id);
      event.preventDefault();
    }
    return;
  }
  if (key === 'Escape') {
    state.selectedItem = null;
    state.tabSpot = null;
    return;
  }
  if (key.toLowerCase() === 'm') {
    state.muted = !state.muted;
    setStormMuted(state);
    return;
  }
  if (key >= '1' && key <= '5') {
    const id = state.inventory[Number(key) - 1];
    if (id) state.selectedItem = state.selectedItem === id ? null : id;
    return;
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    if (state.flags.wheelTurned && endingLineShown) {
      resetStoryState(state);
      endingTimer = 0;
      endingLineShown = false;
      return;
    }
    const spot = state.tabSpot || state.hoverSpot;
    if (spot) {
      const stand = standingSpotFor(spot);
      state.keeper.x = stand.x;
      state.keeper.y = stand.y;
      state.keeper.facing = spot.x + spot.w / 2 >= stand.x ? 1 : -1;
      interactWithSpot(state, spot, effects);
    }
    return;
  }
  if (keyboardDirection(key)) {
    heldKeys.add(key);
    event.preventDefault();
  }
});
window.addEventListener('keyup', (event) => heldKeys.delete(event.key));

// ---- Deterministic screenshot states: real game state, frozen frame ----
function applyShotState(name) {
  const f = state.flags;
  state.frozen = true;
  if (name === 'cover') {
    state.scene = 'lamp';
    state.time = 2.4;
    state.keeper.x = 392;
    state.keeper.y = 538;
    giveItem(state, 'key');
    giveItem(state, 'matches');
    Object.assign(f, {
      keyTaken: true, cabinetOpen: true, funnelTaken: true, funnelPlaced: true,
      tankFilled: true, matchesTaken: true, matchesDry: true, flameLit: true,
    });
    speakLine(state, 'ELIAN', 'Forty years. Same pocket. Same storm.');
    state.shotLabels = ['cabinet', 'mirror', 'wheel'];
  } else if (name === 'dock') {
    state.scene = 'dock';
    state.time = 3.1;
    state.keeper.x = 528;
    state.keeper.y = 532;
    giveItem(state, 'biscuit');
    giveItem(state, 'key');
    Object.assign(f, { keyTaken: true });
    speakLine(state, 'MARA · RADIO', 'Dad? The light just died. We are drifting.');
    state.shotLabels = ['bell', 'crate', 'door'];
  } else if (name === 'choice') {
    state.scene = 'dock';
    state.time = 1.8;
    state.keeper.x = 648;
    state.keeper.y = 530;
    giveItem(state, 'biscuit');
    f.biscuitTaken = true;
    offerGullChoice(state);
    state.shotLabels = ['gull'];
  } else if (name === 'ending') {
    state.scene = 'dock';
    state.time = 5.7;
    state.keeper.x = 430;
    state.keeper.y = 532;
    giveItem(state, 'key');
    Object.assign(f, {
      keyTaken: true, cabinetOpen: true, oilTaken: true, funnelTaken: true,
      funnelPlaced: true, tankFilled: true, matchesTaken: true, matchesDry: true,
      flameLit: true, mirrorTurns: 3, mirrorStraight: true,
      wheelTurned: true, endingShown: true, gullChoice: 'kind',
    });
    speakLine(state, 'MARA · RADIO', 'I can see you, Dad.');
    state.shotLabels = [];
  }
}

const shotName = (window.location.hash.match(/shot=([a-z]+)/) || [])[1] ||
  (window.location.search.match(/shot=([a-z]+)/) || [])[1];
if (shotName) applyShotState(shotName);

requestAnimationFrame(gameLoop);
