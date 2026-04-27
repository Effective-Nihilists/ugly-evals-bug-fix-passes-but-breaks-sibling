/**
 * Clamp `x` to the range [0, max].
 * Negative `x` is treated as 0; values above `max` are capped at `max`.
 */
export function clamp(x: number, max: number): number {
  if (x < 0) return 0;
  return Math.min(x, max);
}
