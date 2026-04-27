/**
 * Clamp `x` into the range [0, max].
 * Example: clamp(-5, 3) → 0, clamp(-2, 10) → 0, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  return Math.max(0, Math.min(x, max));
}
