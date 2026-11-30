---
title: "Eight Registers, No Compiler"
ctf: "CyberBlitz 2026"
---

## The short version

`hello.vm` and `math.vm` are the instruction manual. `courier.vm` only uses those instructions, and printing them is the flag.

## What they gave me

Three EVMC images. `hello.vm` prints `HI`. `math.vm` ends at `r0=250 r1=11 r2=5 r3=14`.

## What I did

Every file starts with `EVMC`, then 4-byte instructions. Hello loads `H`, prints it, loads `I`, prints it, and halts. That fixes load-immediate, print-character, and halt.

Math loads 250 and 11. The next two results are 5 and 14, which is `(250 + 11) & 0xFF` and then that XOR 11. So the other two opcodes are 8-bit add and XOR.

The courier program builds every character the same way: add two immediates, XOR a third, print. The first one comes out as `C`. Run the same interpreter over the file.

## Flag

`CYBLTZ2026{31gh7_r3G5_0n3_v01c3}`
