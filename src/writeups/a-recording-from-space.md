---
title: "A Recording from Space"
ctf: "CyberBlitz 2026"
---

## The short version

`chall.flac` is a Scottie 1 SSTV picture. Once the sync locks, the picture is a QR code.

## What they gave me

One FLAC, 48 kHz. The decoder treats it as Scottie 1: a 1900 Hz leader, a short break, the leader again, then VIS code 60. Each line is a 9 ms sync, then green, blue, and red, 320 pixels over 0.13824 seconds.

## What I did

I decoded it in Python with numpy, scipy, Pillow, and miniaudio. The tone is the pixel. 1500 Hz is black and 2300 Hz is white. Lock the sync pulses, sample each colour in that order, and save the RGB image. The raw picture is noisy. The cleaned code reads.

![Scottie 1 picture decoded from the recording](/writeups/space-sstv.png)

![Cleaned QR from that picture](/writeups/space-qr.png)

## What the QR says

`83ThRwrmBavUgykzMdqfdWu2aisXRqaNzcynYKw7W3AQ`

The folder has the decoder and `qr.png`, and no writeup note. Nothing there wraps this string in `CYBLTZ2026{}`.
