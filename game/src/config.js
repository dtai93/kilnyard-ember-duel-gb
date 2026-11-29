export const FIELD = Object.freeze({ width: 1280, height: 800, floor: 650 });
export const STEP = 1 / 60;
export const ROUND_FRAMES = 3600;
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
