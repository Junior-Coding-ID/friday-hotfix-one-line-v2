# BUKTI-SUBMIT — Friday 5 PM Hotfix v3

- **Bounty:** https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1 ($2, top 8, final 10 Des 2026 07:01 WIB)
- **Repo reuse:** Junior-Coding-ID/friday-hotfix-one-line-v2 (tidak dibuat repo baru)
- **Build dir:** `~/workspace/bounty-00h30-10des/friday-hotfix-v3-build/` (clean-room, fresh write — tidak membaca/menyalin file build lama)

## FINAL LOCK v3 (FASE 2 ChatGPT-2 REPLACE atas FASE 1)

```text
fix(billing): reverse Friday 5pm late fees; honor Monday due dates
```

- 66 karakter, 1 baris, ASCII, tanpa trailing newline.
- Jawaban lama v-next TIDAK dipakai: `fix(payroll): deduplicate payouts before Friday 5pm bank cutoff`.
- Cadangan (tidak dipakai): FASE 1 `fix(billing): honor Monday due dates; reverse Friday 5pm late fees` (66 kar);
  `fix: stop Friday's 5pm cron marking Monday jobs overdue` (55 kar).

## Percakapan AI

- **FASE 1 (ChatGPT, share):** https://chatgpt.com/share/6b199927-fbc0-83ec-b33c-48f53125819c
- **FASE 2 (ChatGPT-2, chat):** https://chatgpt.com/c/6b199bbb-1e1c-83ec-bcfc-f710459d533a

## Hasil tes (10 Des 2026, Node v24.22.1, perintah `node main.ts`)

Program dijalankan 2x dari keadaan bersih (`rm -rf /output` sebelum tiap run).
Kedua run menulis `/output/entry.txt` yang byte-identik satu sama lain DAN
sama persis dengan `entry.txt`.

| Artefak | sha256 |
| --- | --- |
| `entry.txt` | `e4f53a2e0974848d7fb55425b3eabc5f75d6b36e5c26ec5ceaf080eedc80d072` |
| `/output/entry.txt` run 1 | `e4f53a2e0974848d7fb55425b3eabc5f75d6b36e5c26ec5ceaf080eedc80d072` |
| `/output/entry.txt` run 2 | `e4f53a2e0974848d7fb55425b3eabc5f75d6b36e5c26ec5ceaf080eedc80d072` |
| `main.ts` | `d193d24e7eee6caef46f14cc0333fb55aa35ac74ba7185aff0fd4a7ec19becc1` |
| `README.md` | `99dc1638691b2dbe699379abd6c61a4478695ab7b1f1fe0098286db4118febb9` |
| `LICENSE` | `f08b88d6768f63f0bb23457f4b2d9b39d74bfa9bd9babfa042c377fac9e942e1` |

- `entry.txt`: 66 byte, 0 newline (1 baris), tanpa trailing newline, ASCII only,
  cocok persis (byte-for-byte) dengan FINAL LOCK di atas.
- `entry.txt` TIDAK berubah selama proses build (sha256 sama sebelum/sesudah tes).
- `main.ts` ditulis dalam 2 pesan terpisah: tulis penuh → tes run 1 → edit
  perbaikan nyata (verifikasi sha256 + cek trailing newline + log hash) → tes run 2.
- Gerbang kritis TERPENUHI: `main.ts` MENULIS `/output/entry.txt` (bukan cuma
  print ke stdout), lalu baca kembali dan bandingkan byte-for-byte + sha256;
  mismatch → exit 1.

## Status submit

BELUM di-commit / di-push / di-upload / di-submit — upload + push dilakukan
parent sesudah verifikasi (sesuai tugas build lokal ini).
