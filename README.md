# Empty Mug, 3 PM: One Text, 160 Characters

[![make.fun competition](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/maulanaf85-hub/empty-mug-3pm-text-20261223/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/maulanaf85-hub/empty-mug-3pm-text-20261223/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

A small program that writes one text message — no more than 160 characters —
as if an empty coffee mug on a desk were texting its owner at 3 PM to beg
for an afternoon refill.

## The text

> hey. it's 3pm, you're yawning, i'm empty, and all i've held since 9am is a ring stain and a grudge. refill me, please, and i'll drop one of them.

The mug has been empty since the 9am coffee, the owner is hitting the 3pm
slump, and the only things left in the mug are a ring stain and a grudge.
One refill, and it will drop one of them. It does not say which.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22+, no dependencies) writes the single text to
`entry.txt` in `MAKEFUN_OUTPUT_DIR`, defaulting to `/output` when graded.
