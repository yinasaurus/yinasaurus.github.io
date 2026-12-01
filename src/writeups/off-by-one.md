---
title: "Off-by-One"
ctf: "CyberBlitz 2026"
---

## The short version

The nonces are not reused. They are consecutive. That is enough to get the P-256 key, and the key XOR the ciphertext is the flag.

## What they gave me

Two ECDSA signatures over SHA-256 and NIST P-256, on "This is message 1" and "This is message 2", plus a ciphertext.

## What I did

I used Python and the `cryptography` library to check the key. The usual break needs the same nonce twice. Here `k2 = k1 + 1`. The two signatures are SHA-256 over NIST P-256:

```
m1 = This is message 1
r1 = 84918391022880580917404599665324292434691745381102244941556045001372735351319
s1 = 87741392621874592924723018144529307098849418024912183482695319500250268744009

m2 = This is message 2
r2 = 34231198634407520436945515392215999690091853063969785984537880200814831292997
s2 = 53371404715937007600535556326097711593280131994602709883282028166572336213092

ciphertext = 2b6612d7406f3a21d64291885994eaec3502845602262323d33cfb46bf1ad0b1
```

From `k*s ≡ h + r*d` that cancels down to one equation for `d`. The key it produces verifies both signatures:

```
d = 0x683f509b14350811e474eac636e0b5bf5a5dd6376c424c4e8c729428dc7fa3cc
```

Encode `d` as 32 big-endian bytes and XOR it with the ciphertext. That hex decodes to the flag.

## Flag

`CYBLTZ2026{Not_So_Random_Nonces}`
