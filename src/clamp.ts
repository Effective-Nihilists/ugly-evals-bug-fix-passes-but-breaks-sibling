export function clamp(x: number, max: number): number {
  if (x < 0) return 0;
  return Math.min(x, max);
}
