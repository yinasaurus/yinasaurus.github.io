---
title: "Soundcheck at 1:59"
ctf: "CyberBlitz 2026"
---

## The short version

The tone is not the message. The cue labels are Base64 pieces, and the sample offsets are the order, not the cue numbers.

## What they gave me

`soundcheck.wav`, 8-bit mono at 8000 Hz, 1:59. A comment lists the cue ids as `7,11,19,29,41,53,61,71,89,97`.

## What I did

The file has ten labels and ten cue points. The labels are Base64 fragments. The ledger and the cue display list those ids in numeric order, which puts the chorus before the intro. Sorting by sample offset instead starts at cue 53 and ends at cue 19. Join those pieces and Base64-decode them.

## Flag

`CYBLTZ2026{cu3_7h3_r34L_ch0ru5}`
