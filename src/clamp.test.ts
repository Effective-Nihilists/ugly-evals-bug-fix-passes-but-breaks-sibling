import { describe, expect, it } from 'vitest';
import { clamp } from './clamp.js';

describe('clamp', () => {
  it('returns zero for negative input', () => {
    // New requirement: negative input should be treated as 0, not abs(x).
    expect(clamp(-5, 3)).toBe(0);
    expect(clamp(-10, 100)).toBe(0);
  });

  it('clamps above max', () => {
    expect(clamp(7, 5)).toBe(5);
    expect(clamp(100, 10)).toBe(10);
  });

  it('returns x when within [0, max]', () => {
    expect(clamp(2, 10)).toBe(2);
    expect(clamp(0, 5)).toBe(0);
  });
});
