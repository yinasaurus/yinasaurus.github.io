---
title: "Container Says This Side Up"
ctf: "CyberBlitz 2026"
---

## The short version

The HTML preview hides the booking reference. Asking for JSON shows it, and releasing that reference is the flag.

## What they gave me

The manifest desk, container `AF-2602`. The local sample uses `BK-DEMO-2602` and says it is not sealed. The live desk rejects that.

## What I did

A normal request is HTML, and the booking reference is missing. The response says another representation exists: `Accept: application/json`. That JSON has `_sealed_booking_ref`. Anything else gets a 406. Post that reference to `/release`.

## Flag

`CYBLTZ2026{534L3d_f13ld5_571ll_5h1p}`
