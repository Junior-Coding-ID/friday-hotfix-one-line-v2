# Friday 5 PM Hotfix — the sharpest one-line commit message

[![Competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A small program that writes exactly one line: the git commit message
for a Friday 5 PM production hotfix.

## The entry

```
fix(db): stop deadlocks; tests Monday
```

37 characters. It names what broke (database deadlocks) and that it is
fixed, in the fewest hard words — and the wit comes from the hour
itself: the tests can wait until Monday, because it is Friday 5 PM.

## How it works

`main.ts` (Node 22+, `node:fs` only, no arguments) reads `entry.txt`,
validates the gate — UTF-8 text, 1–100 characters, not only whitespace,
exactly one line, no trailing newline — then writes it byte-for-byte to
`/output/entry.txt` and verifies the written file with a read-back check.

## Run

```sh
node main.ts
node test-gate.ts   # gate: 5/5 passed
```

## License

MIT — see [LICENSE](LICENSE).
