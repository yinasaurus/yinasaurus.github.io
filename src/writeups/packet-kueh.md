---
title: "Packet Kueh"
ctf: "CyberBlitz 2026"
---

## The short version

Most record IDs show up twice. The CRC keeps one copy, and following `next` from 0 joins the real pieces.

## What they gave me

`packet_kueh.pcap`. A wrapper is `PKUEH|<id>|<next>|<piece>|<checksum>`. Start at ID 0 and follow `next` until 255. The warming-status packets are not wrappers.

## What I did

I used Python and the standard library. The checksum is the CRC32 of the line before the last `|`. Seven lines match, and they are the chain `0 → 4 → 1 → 6 → 2 → 5 → 3 → 255`. The other copy of each ID fails the CRC. Record 20 has a valid CRC and decodes to `training-order`, but nothing points at it.

Join the seven pieces. In chain order they concatenate to `Q1lCTFRaMjAyNntsNHkzcjVfYjNmMHIzX2YxbGwxbkd9`. Base64-decode that.

## Flag

`CYBLTZ2026{l4y3r5_b3f0r3_f1ll1nG}`
