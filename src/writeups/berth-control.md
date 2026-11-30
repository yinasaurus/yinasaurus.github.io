---
title: "Berth Control"
ctf: "CyberBlitz 2026"
---

## The short version

The importer checks the first URL and then follows a redirect. The public redirector is allowed, and it can point at the internal berth.

## What they gave me

The berth desk, and the booking reference from the container challenge. The release also said berth 42 on `berth-api` port 8080. The memo says the training redirector is still on `public.afterlight.local:8080`.

## What I did

Importing the public sample with that booking reference returns a training record. The first URL has to be that public host on port 8080. The redirector lives there, so I sent it a `next` that points at the internal berth record. The response says it imported from that internal URL, and the body is the night-shift release record. Post that record to `/claim`.

## Flag

`CYBLTZ2026{r3D1r3c7_ch3ck3d_0nly_0nc3}`
