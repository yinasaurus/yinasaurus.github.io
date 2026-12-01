---
title: "Fraude Code"
ctf: "CyberBlitz 2026"
---

## The short version

The ncurses front end is a wrapper. The real check is 25 small programs packed inside, and each one wants four characters of the prompt.

## What they gave me

`fraude`, a Linux ELF called Fraude Code / ChudGPT. The flag is the one 100-character prompt that makes all 25 subagents exit 0.

## What I did

I used Python for the decrypt and the inverse, and Capstone once to read the check. The flag is not in `.text`. On a prompt it decrypts `.rsrc` (file offset `0x42b0`, size `0x65050`) with the key `FraudeCodeChudGPTv6.7_AgentKey!!`, where byte `i` is XORed with `(key[i % 32] + i)`. The result is an ELF that demands a prompt of length 100 and splits another blob into 25 children. Child `i` gets characters `4*i` through `4*i+3`.

Every child runs the same three XOR-shift loops. Only the final compare constant changes. Those loops are invertible, so walk each target backwards and pack the four bytes little-endian. Joined, they are the prompt, and the success screen prints that as the answer.

## Flag

`CYBLTZ2026{please_bro_just_ten_more_subagents___please_just_five_million_dollars_more_in_tokens_bro}`
