---
title: "One More Commit Before Kopitiam"
ctf: "CyberBlitz 2026"
---

## The short version

`main` only says the incident branch was deleted. The commit is still in the bundle, and the receipt is the start of its hash.

## What they gave me

`kopitiam.bundle`, whose only ref is `main`, and a receipt: `d3143b8dfed6`. The note says the branch label was removed after the bundle was sealed.

## What I did

Clone it. `main` is two commits, a README and a status line that says the incident branch was removed. `git fsck --unreachable` finds two commits. The receipt matches the one whose message is "record incident note before kopi". Its parent is only the draft, `PENDING-SUPERVISOR-SEAL`. `incident_note.txt` on the receipt commit has the flag.

## Flag

`CYBLTZ2026{r3fL0g_b3f0r3_br34kf457}`
