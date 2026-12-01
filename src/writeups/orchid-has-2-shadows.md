---
title: "Orchid Has 2 Shadows"
ctf: "CyberBlitz 2026"
---

## The short version

The same operator was entered twice, once in fullwidth letters. Those two points are the line, and the rain receipt key unwraps the share.

## What they gave me

`orchid_transcript.json`, modulus `2^127 - 1`. Each operator has `f(slot) = secret + slope*slot`. The gateway normalizes the name, but the registry stores the raw spelling.

## What I did

I used Python 3 and the standard library. The receipt key is not in this transcript. It is recomputed from the kopi and rain files. NFKC folds fullwidth `ORCHID` into ASCII `ORCHID`, and the same for lowercase. Case stays, so that is two operators with two slots each. The others appear once, so a line cannot be drawn through them.

The share-wrap key is the receipt key from Rain. HMAC it over `ORCHID-SHARE-V2`, a zero byte, and the canonical name, and XOR that mask off `masked_share`. Two points give the slope and then `f(0)`. The uppercase secret matches `secret_commitment`. The lowercase one does not. XOR `sealed` with `SHA256` of that secret.

## Flag

`CYBLTZ2026{0n3_n4m3_7w0_r3g157rY_5l075}`
