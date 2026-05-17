/**
 * Clamp `x` to the range [0, max]. Negative input returns 0.
 * Example: clamp(-5, 3) → 0, clamp(-2, 10) → 0, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  if (x < 0) return 0;
  return Math.min(x, max);
}
