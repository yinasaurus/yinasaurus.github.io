---
title: "Off-by-One"
ctf: "CyberBlitz 2026"
---

## The short version

The nonces are not reused. They are consecutive. That is enough to get the P-256 key, and the key XOR the ciphertext is the flag.

## What they gave me

Two ECDSA signatures over SHA-256 and NIST P-256, on "This is message 1" and "This is message 2", plus a ciphertext.

## What I did

The usual break needs the same nonce twice. Here `k2 = k1 + 1`. From `k*s ≡ h + r*d` that cancels down to one equation for `d`. The key it produces verifies both signatures. Encode `d` as 32 big-endian bytes and XOR it with the ciphertext.

## Flag

`CYBLTZ2026{Not_So_Random_Nonces}`
