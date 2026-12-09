[![make.fun bounty](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Junior-Coding-ID/friday-hotfix-one-line-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

# Friday 5 PM Hotfix — v3

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

**Bounty:** [Friday 5 PM Hotfix — The Sharpest One-Line](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) · $2 · Top 8 · Final 10 Des 2026 07:01 WIB

## The entry (one line, 66 characters)

```text
fix(billing): reverse Friday 5pm late fees; honor Monday due dates
```

The sharpest one-line hotfix for a Friday 5 PM billing incident: reverse the
wrongly applied late fees and honor the Monday due dates. `billing` scope
names the system at fault; the message states both the fix (reverse) and the
policy it restores (Monday due dates).

## How it works

`main.ts` reads `entry.txt` (the single line above), validates it — exactly
one line, ASCII only, no leading/trailing whitespace — then writes it to
`/output/entry.txt`, reads that file back, and verifies it byte-for-byte
(byte comparison **and** matching sha256). Any mismatch exits with code 1.
Stdout is only a log; `/output/entry.txt` is the judged artifact.

## Run

```sh
node main.ts
# OK: /output/entry.txt written and verified byte-for-byte (66 bytes, 1 line)
# sha256: e4f53a2e0974848d7fb55425b3eabc5f75d6b36e5c26ec5ceaf080eedc80d072
```

## Files

| File | Contents |
| --- | --- |
| `entry.txt` | The one-line entry (66 bytes, no trailing newline) |
| `main.ts` | Writes + verifies `/output/entry.txt` |
| `BUKTI-SUBMIT.md` | Final lock, AI conversation links, test evidence |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
