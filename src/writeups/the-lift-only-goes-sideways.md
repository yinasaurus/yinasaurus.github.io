---
title: "The Lift Only Goes Sideways"
ctf: "CyberBlitz 2026"
---

## The short version

The firmware is not a player for the log. It is a state machine. Replay the CAN frames from state 0 and the labels spell the flag.

## What they gave me

`controller_firmware.bin`, `lift_can.log`, and `maintenance_card.txt`.

## What I did

I used Python and the standard library for the layout, the CRC, and the replay. Capstone was only for finding the record layout. The image is a small x64 PE. `.lift` starts with `LIFTST8`, a count of 132, then records XORed with `0xA5`, then a CRC the maintenance card already prints. Each record is state now, state next, input byte, label.

The handler ignores every CAN id except `0x321`. On a match it takes the first edge whose current state and input byte agree, moves, and emits the label. A miss does nothing. `.data` is empty on disk, so the state starts at 0.

Of the `0x321` frames, 34 hit an edge and 17 do not. The card maps those label bytes to characters.

## Flag

`CYBLTZ2026{51d3w4yS_57473_m4ch1n3}`
