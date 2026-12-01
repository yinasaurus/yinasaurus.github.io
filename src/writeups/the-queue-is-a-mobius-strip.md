---
title: "The Queue Is a Mobius Strip"
ctf: "CyberBlitz 2026"
---

## The short version

The kiosk signs the lane before the last decode. A slash that is still encoded gets a valid signature, and the gate turns it into the priority lane.

## What they gave me

A ticket kiosk. Lanes are `visitor`, a retired `visitor/express`, and an open `visitor/priority`. A normal ticket is the label plus a signature. The gate admits `visitor` and does not return a flag.

## What I did

I used `curl.exe` to read the pages, and Python 3 for the ticket. Asking for `visitor/priority` is rejected. The kiosk checks the lane after one decode and refuses a `/`. The gate decodes the saved lane again before it routes.

I issued `GET /issue?name=guest&lane=visitor%252fpriority`. One decode still leaves `%2f` in the signed label. There is no slash in that string, so the kiosk signs it. The gate decodes `%2f` to `/` and routes that same signature to `visitor/priority`.

## Flag

`CYBLTZ2026{d0ubL3_d3c0d3_5k1pp3d_7h3_l1n3}`
