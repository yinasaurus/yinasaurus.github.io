---
title: "Soundcheck at 1:59"
ctf: "CyberBlitz 2026"
---

## The short version

The tone is not the message. The cue labels are Base64 pieces, and the sample offsets are the order, not the cue numbers.

## What they gave me

`soundcheck.wav`, 8-bit mono at 8000 Hz, 1:59. A comment lists the cue ids as `7,11,19,29,41,53,61,71,89,97`.

## What I did

I used Python and only `pathlib`, `struct`, and `base64`. No audio editor. The file has ten labels and ten cue points. The labels are Base64 fragments. The ledger and the cue display list those ids in numeric order, which puts the chorus before the intro. Sorting by sample offset instead starts at cue 53 and ends at cue 19:

```
40000   53  Q1lCT
128000  97  FRaMj
216000  11  AyNnt
304000  71  jdTNf
392000  29  N2gz
480000  89  X3Iz
568000  41  NExf
656000   7  Y2gw
744000  61  cnU1
832000  19  fQ==
```

Join those pieces into `Q1lCTFRaMjAyNntjdTNfN2gzX3IzNExfY2gwcnU1fQ==` and Base64-decode it.

## Flag

`CYBLTZ2026{cu3_7h3_r34L_ch0ru5}`
