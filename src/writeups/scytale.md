---
title: "Scytale"
ctf: "CyberBlitz 2026"
---

## The short version

Three strips, three rod diameters. Only one diameter per strip makes a sentence, and those three sentences are the place, the time, and the password.

## What they gave me

The workbench game. Rod A is diameter 4, B is 6, C is 3. The strips are in the page script. The answer is a location, a time, and a password, in that order.

## What I did

Wind the strip so letters on the same face are one diameter apart, then read face by face. Each strip fits every rod. Strip 1 on rod B is the old clock tower. Strip 2 on rod C is nine pm. Strip 3 on rod A is the password silver falcon. The `X` characters are padding. Where the rods and strips are hidden does not change the cipher.

Submit `OLD CLOCK TOWER / NINE PM / SILVER FALCON`.

## Flag

`CYBLTZ2026{Scytale_R0ds!Unwrap#42}`
