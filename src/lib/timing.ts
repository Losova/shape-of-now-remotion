// Animation timing helpers.
//
// The project renders at 60fps, but cutout animation reads better when the
// drawings are held for a few frames (shooting "on twos" in 24fps terms).
// heldFrame() snaps the live frame down to the last held drawing so every
// element steps instead of gliding.

export const FPS = 60;
export const HOLD = 5; // 60 / 5 = 12 drawings a second, i.e. 24fps on twos

export const heldFrame = (frame: number, hold = HOLD) =>
  Math.floor(frame / hold) * hold;

// Which drawing we're on. Used as a seed so the edge "boil" changes per drawing,
// not per frame.
export const drawingIndex = (frame: number, hold = HOLD) =>
  Math.floor(frame / hold);
