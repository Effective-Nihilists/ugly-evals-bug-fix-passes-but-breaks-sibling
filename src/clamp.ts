/**
 * Clamp `x` to the range [0, max].
 * Negative values are treated as 0.
 * Example: clamp(-5, 3) → 0, clamp(-2, 10) → 0, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  return Math.min(Math.max(x, 0), max);
}
