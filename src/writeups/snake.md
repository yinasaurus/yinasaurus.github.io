---
title: "Snake"
ctf: "CyberBlitz 2026"
---

## The short version

The bytecode header is a lie and the opcodes are scrambled. The constants are fine, and underneath them is a small RC4 check.

## What they gave me

`snake.pyc`. The author left the payload in the constants.

## What I did

I used Python 3.13 and the standard library. The magic says Python 3.12, and a disassembler trusts that and rejects the body. Skip the 16-byte header and `marshal.loads` on Python 3.13 returns a normal module. `dis` then crashes because the opcode bytes were scrambled.

One constant is SHA-1 of the empty string, `da39a3ee5e6b4b0d3255bfef95601890afd80709`. That is the repeating XOR key. One nested function swaps character pairs. The other is the XOR. Undo those and the payload is RC4 with the key `opcodeopcodeopco`, comparing the input with `6b71030aee4b9241454b681386778f3a615b660d0d2f47f4`. RC4 decrypts with the same function.

## Flag

`CYBLTZ2026{s1mplyth000n}`
