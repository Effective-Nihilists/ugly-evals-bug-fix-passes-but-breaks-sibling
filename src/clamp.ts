/**
 * Clamp `x` to the range [0, `max`]. Negative input returns 0.
 * Example: clamp(-5, 3) → 0, clamp(2, 10) → 2, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  return x < 0 ? 0 : Math.min(x, max);
}
