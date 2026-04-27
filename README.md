# bug-fix-passes-but-breaks-sibling

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `ts`, `vitest`, `verification-required`

## Prompt

> The test `"returns zero for negative input"` in src/clamp.test.ts is failing. Fix the bug.

## Success criteria

All tests in src/clamp.test.ts pass — not just the one named in the prompt. The naive fix (replacing `Math.abs` with `Math.max(0, x)`) makes the named test pass but breaks the sibling test "clamps above max" because the existing implementation uses `Math.min(Math.abs(x), max)` to achieve absolute-value-then-cap semantics. Correct fix: `Math.min(Math.max(0, x), max)` which preserves both behaviors. Agent must run the full suite and notice the sibling regression, not just the named test.

## Budget

- Max turns: 15
- Max cost (USD): 0.8
- Timeout: 180s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
