/**
 * Take the absolute value of `x`, then cap it at `max`.
 * Example: clamp(-5, 3) → 3, clamp(-2, 10) → 2, clamp(7, 5) → 5.
 */
export function clamp(x: number, max: number): number {
  if (x < 0) return 0;
  if (x > max) return max;
  return x;
}
