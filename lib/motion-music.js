// Motion soundtrack is disabled on the recent paper cards.
const idle = () => {};
const silent = Object.freeze({ arm: idle, setMotion: idle });

export function createMotionMusic(stage, control) {
  stage.dataset.music = 'disabled';
  if (control) control.hidden = true;
  return silent;
}
