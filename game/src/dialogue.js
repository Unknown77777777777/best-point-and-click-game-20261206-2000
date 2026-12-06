// dialogue.js — the band under the scene: who is speaking, one big clear
// line, and, when Biscuit must be answered, two big choices.

import { DIALOGUE_TOP, DIALOGUE_HEIGHT } from './story-state.js';
import { roundedRectPath, verticalGradient } from './brushwork.js';

export function speakLine(state, speaker, line) {
  state.dialogue = { speaker, line };
}

export function speakRadioLine(state, line) {
  speakLine(state, 'MARA · RADIO', line);
}

export function offerGullChoice(state) {
  state.choice = {
    picked: 0,
    options: [
      { id: 'kind', label: 'Share a biscuit' },
      { id: 'shooed', label: 'Shoo him off' },
    ],
  };
  speakLine(state, 'BISCUIT', 'The old thief stares.');
}

export function choiceButtonRects() {
  return [
    { x: 336, y: DIALOGUE_TOP + 14, w: 330, h: 52 },
    { x: 706, y: DIALOGUE_TOP + 14, w: 330, h: 52 },
  ];
}

function fitLine(ctx, text, maxWidth) {
  let size = 31;
  ctx.font = '600 ' + size + 'px Georgia, "Times New Roman", serif';
  while (ctx.measureText(text).width > maxWidth && size > 19) {
    size -= 1;
    ctx.font = '600 ' + size + 'px Georgia, "Times New Roman", serif';
  }
  return size;
}

export function drawDialogueBand(ctx, state) {
  verticalGradient(ctx, 0, DIALOGUE_TOP, 1280, DIALOGUE_HEIGHT, [
    [0, '#12233c'], [0.12, '#0c1a2e'], [1, '#081222'],
  ]);
  ctx.fillStyle = 'rgba(255,180,84,0.85)';
  ctx.fillRect(0, DIALOGUE_TOP, 1280, 3);

  if (state.choice) {
    ctx.save();
    ctx.fillStyle = '#f2c14e';
    ctx.font = '700 19px Verdana, Geneva, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.dialogue.speaker, 34, DIALOGUE_TOP + 24);
    ctx.fillStyle = '#f6ecd8';
    ctx.font = '600 24px Georgia, serif';
    ctx.fillText(state.dialogue.line, 34, DIALOGUE_TOP + 54);
    const rects = choiceButtonRects();
    state.choice.options.forEach((option, i) => {
      const r = rects[i];
      const picked = state.choice.picked === i;
      const hovered = state.mouse.x >= r.x && state.mouse.x <= r.x + r.w &&
        state.mouse.y >= r.y && state.mouse.y <= r.y + r.h;
      ctx.fillStyle = picked || hovered ? '#8a4a16' : '#1b3350';
      ctx.strokeStyle = picked || hovered ? '#ffc460' : 'rgba(170,205,235,0.55)';
      ctx.lineWidth = picked ? 4 : 2;
      roundedRectPath(ctx, r.x, r.y, r.w, r.h, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff3da';
      ctx.font = '700 27px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(option.label, r.x + r.w / 2, r.y + r.h / 2 + 1);
    });
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f2c14e';
  ctx.font = '700 19px Verdana, Geneva, sans-serif';
  ctx.fillText(state.dialogue.speaker, 34, DIALOGUE_TOP + 22);
  ctx.fillStyle = '#f8efdb';
  fitLine(ctx, state.dialogue.line, 1210);
  ctx.fillText(state.dialogue.line, 34, DIALOGUE_TOP + 53);
  ctx.restore();
}
