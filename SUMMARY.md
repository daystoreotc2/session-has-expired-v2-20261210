# Summary — Your Session Has Expired: The One-Line Version That Hurts

Competition `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`,
prize $10 (highest in round 6), opens 10 Dec 2026 07:10 WIB, closes
12 Dec 2026 23:50 WIB. Kit `init` was attempted at build time
(~00:08 WIB) and refused because the competition had not opened yet
(anchor round emits 2026-12-10T00:10:00Z); built to the sibling
one-liner shape (`entry.txt` + `main.ts`) per instructions. Re-run
`init` after 07:10 WIB before pushing/submitting.

## Chosen entry (89 characters, one line)

Your session has expired — and "Are you still there?" was the last thing that ever asked.

## Selection

Sixteen candidates drafted in-session (full list + critique in
BUILD_LOG.md): lost-work pain ("forty minutes of work, gone, because
you stopped to think"), the perfect-paragraph variant, security irony
("logged out of the account you were trying to secure"), deadline punch
("Your session has expired, but the deadline hasn't"), seat/price and
verification-code variants, and an ex joke (rejected as cheap). The
winner turns the universal idle prompt "Are you still there?" into the
last evidence anyone checked on you — the hurt is abandonment, not
annoyance, so it lingers after the tech joke fades.

## Verification

`node main.ts` run grader-style from `/` with `MAKEFUN_OUTPUT_DIR` set:
exit 0, output byte-identical to `entry.txt`. Local git commit only;
not pushed, not submitted, nothing paid.
