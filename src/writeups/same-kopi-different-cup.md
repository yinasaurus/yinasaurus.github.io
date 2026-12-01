---
title: "Same Kopi, Different Cup"
ctf: "CyberBlitz 2026"
---

## The short version

Every receipt was encrypted with the same XOR stream. The known order is long enough to recover that stream, and midnight is the flag.

## What they gave me

`known_order.txt` and `receipts.txt`. The known order is `ORDER|table=07|drink=kopi-o-kosong|status=paid|`, 47 bytes, and the known receipt is 47 bytes too.

## What I did

I used Python 3 and the standard library. Known, morning, and noon start with the same 13 ciphertext bytes, and the known order starts with `ORDER|table=0`. The next byte changes with the table number, then `|drink` matches again. So it is one keystream on every receipt.

XOR the known receipt with the known order. XOR that stream back onto the other receipts. Morning and noon come out as normal orders, which is the check. Midnight is the flag. The stream also repeats every 32 bytes, but the known order is already longer than midnight, so the period is not needed.

## Flag

`CYBLTZ2026{54m3_571ck_n3w_r3c31pT}`
