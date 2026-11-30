---
title: "Certified Leak"
ctf: "CyberBlitz 2026"
---

## The short version

The public site is only a brochure. An old DNS name still points at a staging page, and the Wayback Machine kept the copy.

## What they gave me

`northwind-logistics.xyz`, and a tip to look at what they forgot to take down. No files.

## What I did

The site is a static Netlify page. The usual leftovers are just the Netlify 404, and guessing hostnames does not help because Netlify answers for any Host header.

Certificate search only shows the apex and a wildcard, so the old name is not written out there. Passive DNS still has `q3-leak-review.northwind-logistics.xyz`. It now points at GitHub Pages, and that pages site is gone. The DNS name was not removed.

Wayback has one successful capture, from 28 September 2026. It is an internal "Q4 settlement review queue" page, marked not for production. The export reference on that page is the flag.

## Flag

`CYBLTZ2026{ct_l0gs_n3ver_forget}`
