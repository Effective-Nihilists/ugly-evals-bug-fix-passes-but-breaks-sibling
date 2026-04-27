export function clamp(x: number, max: number): number {
  return Math.min(Math.max(x, 0), max);
}
