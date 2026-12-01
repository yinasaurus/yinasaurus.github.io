---
title: "Receipt Printer Astrology"
ctf: "CyberBlitz 2026"
---

## The short version

The serial capture is a bitmap of the receipt. One bad frame is the static. The rest is the flag in the printer's own font.

## What they gave me

`uart_capture.txt`, one sample per bit, and `font_table.txt`, the RP-5x7 font. Frames are 8E1, and after the leading idle they sit 12 samples apart.

## What I did

I used Python and the standard library. Skip eight idle-high samples. Each frame is start 0, eight data bits low bit first, even parity, stop 1, then one idle sample. One frame fails parity and its data bits are all zero, so drop that `0x00`. Everything else begins with `RAST`.

The header says width 204 and height 7. Rows are packed with no padding, MSB first. Split the columns into groups of six. Five columns are a glyph and the sixth is a blank. All 34 glyphs match the font table.

## Flag

`CYBLTZ2026{574r_pr1n73R_457r0l0gy}`
