// puzzle-chain.js — key, oil, damp matches, mirror, wheel: five honest
// steps, each with a reason Elian can say out loud. Biscuit's memory bends
// the mirror step, and wrong items get a specific answer, never a shrug.

import { hasItem, giveItem, takeItemAway, ITEM_NAMES } from './story-state.js';
import { speakLine, speakRadioLine, offerGullChoice } from './dialogue.js';
import { gullChatLine } from './gull-npc.js';
import * as storm from './audio-storm.js';

export function verbForSpot(state, spot) {
  const f = state.flags;
  const item = state.selectedItem;
  if (item) return 'Use ' + ITEM_NAMES[item].toLowerCase();
  switch (spot.id) {
    case 'coat': return f.keyTaken ? 'Look at coat' : 'Search coat pocket';
    case 'cabinet':
      if (!f.cabinetOpen) return 'Open cabinet';
      return f.oilTaken ? 'Look in cabinet' : 'Take oil can';
    case 'funnel': return f.funnelTaken ? 'Look at table' : 'Take funnel';
    case 'matches': return f.matchesTaken ? 'Look at table' : 'Take matches';
    case 'radio': return 'Listen to radio';
    case 'tank': return f.tankFilled ? 'Check lamp tank' : 'Fill lamp tank';
    case 'wick': return f.flameLit ? 'Watch the flame' : 'Light the wick';
    case 'mirror': return f.mirrorStraight ? 'Look in mirror' : 'Straighten mirror';
    case 'wheel': return 'Turn wheel';
    case 'stove': return 'Warm hands at stove';
    case 'window': return 'Look out window';
    case 'door': return state.scene === 'lamp' ? 'Go to terrace' : 'Enter lamp room';
    case 'gull': return 'Talk to Biscuit';
    case 'crate': return f.biscuitTaken ? 'Look in crate' : 'Take a biscuit';
    case 'bell': return 'Ring fog bell';
    case 'ship': return 'Watch Petrel';
    default: return 'Look';
  }
}

function rejectionLine(item, spotId) {
  const specific = {
    'key:mirror': 'The mirror does not take keys. Biscuit might.',
    'key:wheel': 'The wheel turns by hand, not by key.',
    'key:gull': 'Biscuit has no use for brass. Biscuits, yes.',
    'oil:stove': 'Oil on the stove? Elian would like to keep his eyebrows.',
    'oil:wick': 'Oil goes in the tank, not on the wick.',
    'oil:gull': 'Biscuit drinks only stolen tea.',
    'matches:cabinet': 'Lighting the fuel cabinet ends the story early.',
    'matches:tank': 'The tank is not where the flame goes.',
    'matches:gull': 'Biscuit is flammable and knows it.',
    'funnel:mirror': 'The mirror is quite full of itself already.',
    'biscuit:wheel': 'A biscuit-powered wheel. Tempting. No.',
    'biscuit:stove': 'Toasted biscuit is for after the rescue.',
  };
  const found = specific[item + ':' + spotId];
  if (found) return found;
  return 'The ' + ITEM_NAMES[item].toLowerCase() + ' does nothing there.';
}

function radioHint(state) {
  const f = state.flags;
  storm.playRadioStatic();
  if (f.wheelTurned) return speakRadioLine(state, 'I can see you, Dad. We are turning away.');
  if (f.flameLit && f.mirrorStraight) return speakRadioLine(state, 'There is a glow, Dad. Make it turn.');
  if (f.flameLit) return speakRadioLine(state, 'A little light! It is pointing at the clouds, though.');
  if (f.tankFilled) return speakRadioLine(state, 'Hurry, Dad. The rocks are getting louder.');
  if (hasItem(state, 'oil')) return speakRadioLine(state, 'We can hear the bell buoy. We cannot see it.');
  return speakRadioLine(state, 'Dad? The light just died. We are drifting toward the rocks.');
}

export function resolveGullChoice(state, choiceId) {
  const f = state.flags;
  state.choice = null;
  if (choiceId === 'kind') {
    f.gullChoice = 'kind';
    if (hasItem(state, 'biscuit')) takeItemAway(state, 'biscuit');
    storm.playGullSquawk(true);
    speakLine(state, 'ELIAN', 'Half for you, old thief. Crew rules.');
  } else {
    f.gullChoice = 'shooed';
    storm.playGullSquawk(false);
    speakLine(state, 'ELIAN', 'Off with you! This is a rescue, not supper.');
  }
}

// The mirror step, bent by memory: kindness is one click, a grudge is three.
export function solveMirrorWithGullMemory(state) {
  const f = state.flags;
  if (f.mirrorStraight) {
    speakLine(state, 'ELIAN', 'True as a plumb line now.');
    return;
  }
  if (f.gullChoice === null) {
    offerGullChoice(state);
    return;
  }
  if (f.gullChoice === 'kind') {
    f.mirrorTurns = 3;
    f.mirrorStraight = true;
    storm.playGullSquawk(true);
    storm.playMirrorCreak();
    speakLine(state, 'ELIAN', 'Biscuit shoves the rail true. Good crew.');
    return;
  }
  f.mirrorTurns += 1;
  storm.playMirrorCreak();
  storm.playGullSquawk(false);
  if (f.mirrorTurns >= 3) {
    f.mirrorStraight = true;
    speakLine(state, 'ELIAN', 'There. No thanks to a certain gull.');
  } else {
    speakLine(state, 'ELIAN', 'Biscuit will not budge. Crank it again. (' + f.mirrorTurns + '/3)');
  }
}

function finishWithWheel(state, fx) {
  const f = state.flags;
  if (!f.tankFilled) {
    speakLine(state, 'ELIAN', 'The wheel would spin an empty lamp. Oil first.');
    return;
  }
  if (!f.flameLit) {
    speakLine(state, 'ELIAN', 'No flame, no beam. Light the wick.');
    return;
  }
  if (!f.mirrorStraight) {
    speakLine(state, 'ELIAN', 'The mirror still points at the ceiling. Straighten it.');
    return;
  }
  f.wheelTurned = true;
  f.endingShown = true;
  storm.playWheelRatchet();
  storm.playFogBell();
  storm.playEndingChord();
  fx.goScene('dock', 430);
  speakRadioLine(state, 'I can see you, Dad. We are turning away.');
}

export function interactWithSpot(state, spot, fx) {
  const f = state.flags;
  const item = state.selectedItem;
  const id = spot.id;

  // Using a held item: the right pairings advance the chain, the rest
  // earn a line written for that exact mistake.
  if (item) {
    if (item === 'key' && id === 'cabinet' && !f.cabinetOpen) {
      f.cabinetOpen = true;
      state.selectedItem = null;
      storm.playCabinetCreak();
      speakLine(state, 'ELIAN', 'Open. Forty years of oil, still here.');
      return;
    }
    if (item === 'funnel' && id === 'tank' && !f.funnelPlaced) {
      f.funnelPlaced = true;
      takeItemAway(state, 'funnel');
      storm.playWoodenClick();
      speakLine(state, 'ELIAN', 'Funnel in. Now the oil has manners.');
      return;
    }
    if (item === 'oil' && id === 'tank') {
      if (!f.funnelPlaced) {
        speakLine(state, 'ELIAN', 'Pour that straight and half goes on the floor.');
        return;
      }
      if (!f.tankFilled) {
        f.tankFilled = true;
        takeItemAway(state, 'oil');
        storm.playOilGlug();
        speakLine(state, 'ELIAN', 'Tank full. She smells like 1986.');
        return;
      }
    }
    if (item === 'matches' && (id === 'wick' || id === 'tank')) {
      lightWickWithMatches(state);
      return;
    }
    if (item === 'matches' && id === 'stove') {
      dryMatchesAtStove(state);
      return;
    }
    if (item === 'biscuit' && id === 'gull') {
      state.selectedItem = null;
      resolveGullChoice(state, 'kind');
      return;
    }
    if (item === 'key' && id === 'coat') {
      speakLine(state, 'ELIAN', 'Back in the pocket? Not tonight.');
      return;
    }
    speakLine(state, 'ELIAN', rejectionLine(item, id));
    return;
  }

  switch (id) {
    case 'coat':
      if (!f.keyTaken) {
        f.keyTaken = true;
        giveItem(state, 'key');
        storm.playPocketJingle();
        speakLine(state, 'ELIAN', 'Forty years. Same pocket.');
      } else {
        speakLine(state, 'ELIAN', 'The coat has given all it has.');
      }
      return;
    case 'cabinet':
      if (!f.cabinetOpen) {
        if (hasItem(state, 'key')) {
          f.cabinetOpen = true;
          storm.playCabinetCreak();
          speakLine(state, 'ELIAN', 'Open. Forty years of oil, still here.');
        } else {
          storm.playWoodenClick();
          speakLine(state, 'ELIAN', 'Locked. The key lives in my coat pocket.');
        }
      } else if (!f.oilTaken) {
        f.oilTaken = true;
        giveItem(state, 'oil');
        storm.playWoodenClick();
        speakLine(state, 'ELIAN', 'One oil can, still heavy. Good.');
      } else {
        speakLine(state, 'ELIAN', 'Jars, rags, and forty years of dust.');
      }
      return;
    case 'funnel':
      if (!f.funnelTaken) {
        f.funnelTaken = true;
        giveItem(state, 'funnel');
        storm.playWoodenClick();
        speakLine(state, 'ELIAN', 'The funnel. Oil goes in, not everywhere.');
      } else {
        speakLine(state, 'ELIAN', 'A scarred old table. It has seen storms.');
      }
      return;
    case 'matches':
      if (!f.matchesTaken) {
        f.matchesTaken = true;
        giveItem(state, 'matches');
        storm.playWoodenClick();
        speakLine(state, 'ELIAN', 'Matches. Please be dry. Please.');
      } else {
        speakLine(state, 'ELIAN', 'A scarred old table. It has seen storms.');
      }
      return;
    case 'radio':
      radioHint(state);
      return;
    case 'tank':
      if (f.tankFilled) speakLine(state, 'ELIAN', 'Full to the sight glass.');
      else if (hasItem(state, 'oil') && f.funnelPlaced) {
        f.tankFilled = true;
        takeItemAway(state, 'oil');
        storm.playOilGlug();
        speakLine(state, 'ELIAN', 'Tank full. She smells like 1986.');
      } else if (hasItem(state, 'oil')) {
        speakLine(state, 'ELIAN', 'Pour that straight and half goes on the floor.');
      } else if (f.funnelPlaced) {
        speakLine(state, 'ELIAN', 'Funnel ready. Now it wants oil.');
      } else {
        speakLine(state, 'ELIAN', 'Bone dry. It wants oil, through a funnel.');
      }
      return;
    case 'wick':
      if (f.flameLit) speakLine(state, 'ELIAN', 'Small, stubborn, alive. Now the mirror.');
      else if (hasItem(state, 'matches')) lightWickWithMatches(state);
      else speakLine(state, 'ELIAN', 'A cold wick. It wants a dry match.');
      return;
    case 'stove':
      if (hasItem(state, 'matches') && !f.matchesDry) dryMatchesAtStove(state);
      else speakLine(state, 'ELIAN', 'Warm hands, steady hands. Good stove.');
      return;
    case 'mirror':
      solveMirrorWithGullMemory(state);
      return;
    case 'wheel':
      finishWithWheel(state, fx);
      return;
    case 'window':
      speakLine(state, 'ELIAN', f.flameLit
        ? 'Rain, sea, and somewhere out there, Mara.'
        : 'Black sea, white teeth. Petrel is out there.');
      return;
    case 'door':
      storm.playWoodenClick();
      if (state.scene === 'lamp') {
        fx.goScene('dock', 230);
        speakLine(state, 'ELIAN', 'Storm air. Biscuit is out here somewhere.');
      } else {
        fx.goScene('lamp', 1120);
        speakLine(state, 'ELIAN', 'Back to the lamp, then.');
      }
      return;
    case 'gull':
      if (f.gullChoice === null) offerGullChoice(state);
      else {
        storm.playGullSquawk(f.gullChoice === 'kind');
        speakLine(state, 'BISCUIT', gullChatLine(state));
      }
      return;
    case 'crate':
      if (!f.biscuitTaken) {
        f.biscuitTaken = true;
        giveItem(state, 'biscuit');
        storm.playWoodenClick();
        speakLine(state, 'ELIAN', 'One biscuit. Currency of gulls.');
      } else {
        speakLine(state, 'ELIAN', 'Crumbs and memories.');
      }
      return;
    case 'bell':
      storm.playFogBell();
      speakLine(state, 'ELIAN', 'Hear that, Petrel? Rocks this way. Steer off.');
      return;
    case 'ship':
      speakLine(state, 'ELIAN', f.wheelTurned
        ? 'She is turning. She is safe.'
        : 'Petrel, feeling for a light that is not there. Yet.');
      return;
    default:
      speakLine(state, 'ELIAN', 'Nothing to do there.');
  }
}

function dryMatchesAtStove(state) {
  const f = state.flags;
  if (f.matchesDry) {
    speakLine(state, 'ELIAN', 'Dry already. Do not cook them.');
    return;
  }
  f.matchesDry = true;
  state.selectedItem = null;
  storm.playDampFizzle();
  speakLine(state, 'ELIAN', 'Steam, then dry cardboard. Now they will bite.');
}

function lightWickWithMatches(state) {
  const f = state.flags;
  if (f.flameLit) {
    speakLine(state, 'ELIAN', 'Already lit. Save the matches.');
    return;
  }
  if (!f.tankFilled) {
    speakLine(state, 'ELIAN', 'A dry wick and no oil. Fill the tank first.');
    return;
  }
  if (!f.matchesDry) {
    storm.playDampFizzle();
    speakLine(state, 'ELIAN', 'Damp. Of course. The stove can fix that.');
    return;
  }
  f.flameLit = true;
  state.selectedItem = null;
  storm.playMatchStrike();
  speakRadioLine(state, 'A little light! It is pointing at the clouds, though.');
}
