// story-state.js — the whole tale in one object: where Elian stands, what
// he carries, which puzzle flags are set, and what Biscuit remembers.

export const SCENE_HEIGHT = 562;
export const DIALOGUE_TOP = 562;
export const DIALOGUE_HEIGHT = 78;
export const INVENTORY_TOP = 640;
export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

export const ITEM_NAMES = {
  key: 'Brass Key',
  funnel: 'Funnel',
  oil: 'Oil Can',
  matches: 'Matches',
  biscuit: 'Biscuit',
};

export function createStoryState() {
  return {
    scene: 'dock',
    time: 0,
    frozen: false,
    keeper: { x: 430, y: 522, targetX: null, targetY: null, facing: 1, walking: false, stride: 0 },
    pendingSpot: null,
    inventory: [],
    selectedItem: null,
    flags: {
      keyTaken: false,
      cabinetOpen: false,
      oilTaken: false,
      funnelTaken: false,
      funnelPlaced: false,
      tankFilled: false,
      matchesTaken: false,
      matchesDry: false,
      flameLit: false,
      mirrorTurns: 0,
      mirrorStraight: false,
      wheelTurned: false,
      biscuitTaken: false,
      gullChoice: null, // null | 'kind' | 'shooed' — Biscuit remembers
      gullChat: 0,
      radioChat: 0,
      endingShown: false,
    },
    dialogue: {
      speaker: 'MARA · RADIO',
      line: 'Dad? The light just died. We are drifting toward the rocks.',
    },
    choice: null, // { options: [{id,label}], picked: 0 }
    hoverSpot: null,
    tabSpot: null,
    mouse: { x: -100, y: -100 },
    muted: false,
    shotLabels: [],
    fade: 0,
  };
}

export function resetStoryState(state) {
  const fresh = createStoryState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
  state.dialogue = { speaker: 'ELIAN', line: 'Once more, then. Light the old lamp.' };
  return state;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItemAway(state, id) {
  state.inventory = state.inventory.filter((held) => held !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

// One quiet line of purpose, changing as the chain advances.
export function objectiveFor(state) {
  const f = state.flags;
  if (f.wheelTurned) return 'Petrel is safe.';
  if (f.flameLit && f.mirrorStraight) return 'Turn the wheel.';
  if (f.flameLit) return 'Straighten the mirror.';
  if (f.tankFilled && hasItem(state, 'matches') && !f.matchesDry) return 'Dry the matches.';
  if (f.tankFilled) return 'Light the wick.';
  if (hasItem(state, 'oil')) return 'Fill the lamp tank.';
  if (f.cabinetOpen) return 'Take the oil can.';
  if (hasItem(state, 'key')) return 'Open the fuel cabinet.';
  return 'Light the old lamp.';
}

// Which hotspots still hold unfinished business, so they can glow gently.
export function spotIsUnfinished(state, spotId) {
  const f = state.flags;
  switch (spotId) {
    case 'coat': return !f.keyTaken;
    case 'cabinet': return !f.oilTaken;
    case 'funnel': return !f.funnelTaken;
    case 'matches': return !f.matchesTaken;
    case 'tank': return !f.tankFilled;
    case 'wick': return !f.flameLit;
    case 'stove': return hasItem(state, 'matches') && !f.matchesDry;
    case 'mirror': return !f.mirrorStraight;
    case 'wheel': return !f.wheelTurned;
    case 'gull': return f.gullChoice === null;
    case 'crate': return !f.biscuitTaken;
    default: return false;
  }
}
