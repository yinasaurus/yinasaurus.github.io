---
title: "Ghost Rider"
ctf: "CyberBlitz 2026"
---

## The short version

The marker covers the plate, but it misses the last letter. That letter is the checksum, and only one published shuttle plate ends in it.

## What they gave me

`car.jpg`, the rear of a purple shuttle. The body says Grab and WeRide, and the plate is covered in green. The flag is the plate, uppercase, no spaces.

## What I did

![Rear of the shuttle, plate covered in green](/writeups/ghost-rider-plate.jpg)

The JPEG has no comment, no EXIF, and nothing after the image. Crop the plate and separate the green pixels. The middle is paint. The character on the right edge is not, and it is G.

The livery is a Grab and WeRide Ai.R shuttle. Of the plates published for that service, only `RD3262G` ends in G. The neighbouring plates also move through the Singapore checksum in the right steps, so the visible G belongs to `RD3262`.

## Flag

`CYBLTZ2026{RD3262G}`
