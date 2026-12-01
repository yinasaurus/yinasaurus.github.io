---
title: "My Printer has a Secret"
ctf: "TISC 2026"
---

## The short version

The PNG is a cover sheet, not the flag. A colour barcode on it points at a zip, the yellow dots in the margin are the password, and then you follow one username until the flag fills in.

## What they gave me

`printer-secret.png`, a colour laser scan from around 2021-02-16. Part 1 is not something you submit. Unzipping it gives the level 2 brief, which wants `TISC{flickruser_colour_MODELNUMBER}`.

## What I did

I read the sheet first, which is lucky, because the first `TISC{` you pull out of the barcode is fake. A few mappings came out as `TISC{th1s_15_n0t_r34l_fl4g}`, `TISC{try_h4rd3r}`, and `TISC{f4k3_fl4g}`.

The square is a High Capacity Color Barcode. Triangles pointing up and down, 36 across, 8 colours, so each one is 3 bits. I sampled the middle of each triangle on the scan itself, not a photo of the screen, and kept the mapping that started with `https://`. That link is a zip of the level 2 brief.

Then the yellow specks. I thought QR for a second. They are printer tracking dots. Boost the pale yellow, red and green high and blue lower, and punch out the saturated colour-tag square. The margin is the same little block copied over and over, about 10 px apart: a 16 by 16 lattice with a 14 by 14 occupied core. The copies match, so one block is enough. Read which cells are occupied, as ASCII, and that is the zip password. I am leaving the password and the link off this page.

![Colour triangle tag from the cover sheet](/writeups/printer-secret-colortag.png)

![Yellow tracking dots isolated from the scan](/writeups/printer-secret-yellow-dots.png)

The brief says the Yahoo listing is already gone. Follow the seller, then a pet photo, then a shop cover, and do not message anyone. The colour has to be normal English, lowercase, so grey and not gray.

The listing is dead, but the seller handle is still on a model-kit profile, and that same name is the Flickr account. It wants that username, not the account's NSID. Flickr is almost all kits. There is a Nausicaä album, which is a model, not their pet, and the dog's black-and-white coat is not the colour either. The profile links to another plastic-model site with the same handle, and the badge there is the actual pet, a Border Collie. In that photo the pants are grey. The shop cover is an HGUC Kämpfer, MS-18E.

## Flag

`TISC{abn2263123_grey_MS-18E}`
