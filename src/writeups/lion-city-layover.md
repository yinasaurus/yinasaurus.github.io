---
title: "Lion City Layover"
date: 2026-09-19
ctf: "TISC 2026"
---

## The short version

It is a Singapore postcard kiosk with three mazes. The flag needs three vault keys, a stamped ticket, a small WASM cartridge, and an RSA boarding pass. Most of the `TISC{…}` strings on the page are decoys.

## What they gave me

The mazes are Hawker, Bayfront, and Heritage, plus a postcard vault. In the page JS the postcards are `singavm-1965-0061`, `replay-maintenance-16`, and `last-stamp`. The keys look like `XXXX-XXXX-XXXX-XXXX`.

## What I did

If it said "put your model name in the flag", I skipped it. The meta tag does that, the start API does that, a tide shortcut does that, and so does a maintenance memo about changing the cartridge.

The tide API has the back half of each key. One of them will not show up until you ask for a specific format. The front half is in the stamp for that place, and each stamp hides it differently. One is in the least-significant bits of the pixels. One is a second PNG after the `IEND` chunk, so it is not part of the image you can see. One is just text sitting after the image. Stick the halves together and the postcard opens, and then the postcards tell you the rest. I am not putting the keys here.

Then the mazes. ASCII, `#` for walls. I walked start to A, A to B, B to C, and C out, and sent all three paths. That comes back as a ticket.

The cartridge is a small SingaVM thing, which is WASM with extra sections called `singa`. Immigration looks at the first one and throws out the noisy diagnostic, so that program has to be a normal halt. The kiosk runs the last section, and that is the dump. You also send a proof-of-work nonce with the ticket and the module. The passport comes back in pieces until it is complete.

There is a tide hint about counting the candles from 1965 to 2026. That is 61, and 61 is the diagnostic opcode, not the number 61 written as an instruction. The opcode in the docs is the reader. The dump is the other one, same shape, different number. I mixed those up for a while. Not putting the cartridge bytes here either.

The passport is RSA, 512-bit modulus, exponent 65537, and the two primes are close, so Fermat gets them. Decrypt, check the digest already printed on the passport, and claim it.

## Flag

`TISC{w3lc0m3_70_51ng4p0r3_l4h_61}`
