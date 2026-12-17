// Shared, mutable state read every frame by the 3D scene (no React re-renders).
export const scroll = {
  /** Chapter position from the page scroll: 0 = first chapter, 8 = last. */
  target: 0,
  /** Smoothed value the camera actually uses. */
  current: 0,
  mouseX: 0,
  mouseY: 0,
  mobile: false,
  reduced: false,
};

export const SPACING = 30;

/** World position of chapter i's set piece. */
export function anchor(i: number): [number, number, number] {
  const sway = [0, 3, -3, 2, 0, -2, 0, 2, 0][i] ?? 0;
  const lift = [0, 1, -1, 1.5, -0.5, 1, 0, 0.5, 0][i] ?? 0;
  return [sway, lift, -i * SPACING];
}

export const smooth = (t: number) => t * t * (3 - 2 * t);
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
