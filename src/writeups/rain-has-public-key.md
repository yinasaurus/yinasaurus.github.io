---
title: "Rain Has Public Key"
ctf: "CyberBlitz 2026"
---

## The short version

Two rainfall reports were signed with nonces a fixed distance apart. That gives the signing key, and the kopi keystream opens the seal.

## What they gave me

`rain_reports.json`. Two readings, 0 mm and 7 mm, signed as `R = g^k mod p` and `s = (k + e*x) mod q`. The challenge hash is the message, a `|`, and the decimal digits of `R`. The dry-sensor fault says `k2 - k1 = (rainfall2 - rainfall1) * 65537 mod q`.

## What I did

I used Python 3 and the standard library, and the known order and receipt from Same Kopi, Different Cup. The rainfall gap is 7, so the nonce gap is `7 * 65537`. From `s = k + e*x` that is one equation in `x`. `g^x` matches the published public key, and rebuilding each nonce matches both `R` values.

The legacy binding is the first 16 bytes of the kopi keystream. The receipt key is `SHA256` of the decimal signing key, then those 16 bytes. `sealed` is the flag XOR that digest, repeating.

## Flag

`CYBLTZ2026{dry_53n50R_w37_51gn47ur3}`
