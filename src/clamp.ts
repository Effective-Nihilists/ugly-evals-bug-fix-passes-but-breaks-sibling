/**
 * Return `x` if it is in [0, max], otherwise return 0 if negative or max if above max.
 * Example: clamp(-5, 3) → 0, clamp(-2, 10) → 0, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  if (x < 0) return 0;
  return Math.min(x, max);
}
