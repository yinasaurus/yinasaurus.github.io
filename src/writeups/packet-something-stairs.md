---
title: "Packet Something Stairs"
ctf: "CyberBlitz 2026"
---

## The short version

The maintenance command was cut into tiny IP fragments. The incident from 94 Sec picks the real copy, and the CRC throws out the lookalikes.

## What they gave me

`stairs.pcap`, plus the corrected incident from 94 Sec: case 7319, lobby-east, desk start `1782902525000`, duration 94000 ms.

## What I did

I used Python 3 and the standard library, and reassembled `stairs.pcap`. The capture is Ethernet, IPv4, UDP. The command is IP id 38058, split so each piece only carries about 8 bytes. I reassembled per source and fragment offset, skipped the UDP header on the first piece, and kept lines that named that incident and arrived as more than one fragment.

Six lobby-east blackout tests all claim the same CRC. Only the one from `10.26.3.27`, 22 fragments, actually matches. The other five have one letter of the receipt changed. A `READINESS_CHECK` for the same case is a single packet, so it is not the one that crossed in pieces. The line that survives ends with `crc32=4d77a334`.

## Flag

`CYBLTZ2026{fr4gm3n75_74k3_7h3_5741rS}`
