---
title: "One More Commit Before Kopitiam"
ctf: "CyberBlitz 2026"
---

## The short version

`main` only says the incident branch was deleted. The commit is still in the bundle, and the receipt is the start of its hash.

## What they gave me

`kopitiam.bundle`, whose only ref is `main`, and a receipt: `d3143b8dfed6`. The note says the branch label was removed after the bundle was sealed.

## What I did

I used git. Clone it. `main` is two commits, a README and a status line that says the incident branch was removed. These find the receipt:

```powershell
git fsck --unreachable
git cat-file -t d3143b8dfed6
git cat-file -p d3143b8dfed6
git show d3143b8dfed6:incident_note.txt
```

`git fsck` prints two unreachable commits. The receipt matches `d3143b8dfed6936c6f448dc8033f5b3f6cfb0ff9`, whose message is "record incident note before kopi". Its parent is only the draft, `PENDING-SUPERVISOR-SEAL`. `incident_note.txt` on the receipt commit has the flag.

## Flag

`CYBLTZ2026{r3fL0g_b3f0r3_br34kf457}`
