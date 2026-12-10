# Build log — Your Session Has Expired: The One-Line Version That Hurts

Round 6, free-only, highest prize in the round ($10). Slug
`u-azazex-your-session-has-expired-the-one-line-6bbcc24e`, opens
10 Dec 07:10 WIB, closes 12 Dec 23:50 WIB. Extra polish: 16 candidates.

## Kit check

Ran the on-disk makefun CLI `init` for this slug in a scratch dir
(`kit-init-session/`). It refused: the competition has not opened yet
(anchor round not yet emitted; opens 2026-12-10T00:10:00Z = 07:10 WIB,
nothing written). Per instructions, built to the same one-liner shape as
the siblings — `entry.txt` + `main.ts` — and init can be re-run after
07:10 WIB before any push. The CLI's curl/tar kit-download note was
ignored per standing instructions (known trap; on-disk CLI works).

## Candidates drafted in-session (16)

1. "Your session has expired, and so has the version of you that still
   believed the form would save itself."
2. "Your session has expired — forty minutes of work, gone, because you
   stopped to think."
3. "Your session has expired. Everything you typed is still there, in a
   tab you can no longer touch."
4. "For your security, we logged you out; for your punishment, we kept
   the unsaved draft just out of reach."
5. "Your session has expired, taking the one perfect paragraph you will
   never write that well again."
6. "Please sign in again: the job application closed while you were
   proving you deserved it."
7. "Your session has expired — the seat you chose is now someone else's,
   and the price went up while you were gone."
8. "We kept you safe from hackers and, incidentally, from finishing."
9. "Your session has expired; the verification code arrived one minute
   too late, like everything else today."
10. "For security reasons, you have been logged out of the account you
    were trying to secure."
11. "Your session has expired — and 'Are you still there?' was the last
    thing that ever asked."
12. "Your session has expired. No, your progress was not saved. Yes, we
    knew you would ask."
13. "You were almost done, which is exactly when sessions expire."
14. "Your session has expired — please re-enter the password you just
    reset, for the account you just created, on the form you just filled."
15. "Your session has expired, but the deadline hasn't."
16. "Your session has expired, and the cart remembers you better than
    your ex does."

## Critique

The brief says "the version that hurts" — so the winner should sting
past the tech annoyance. #16 is a cheap laugh, #10/#8 are clever but
cold, #2/#5/#7 are relatable pain but stay about lost work. #15 is the
punchiest short one. #11 does something rarer: it turns a UI prompt into
the last evidence anyone checked on you, so the logout reads as
abandonment. That second, quieter hurt is the one people screenshot.

## Final revision

#11 kept, with one tightening tested and rejected: dropping "ever"
("was the last thing that asked") reads flatter — "ever" is what makes
it final. Runner-up #15 ("but the deadline hasn't") held in reserve if
a shorter line is ever needed. Final line is 89 characters, one line.
`node main.ts` verified from `/` with `MAKEFUN_OUTPUT_DIR`: exit 0,
byte-identical `entry.txt`. Local git commit only — not pushed or
submitted; re-run kit `init` after the 07:10 WIB open before any push.
