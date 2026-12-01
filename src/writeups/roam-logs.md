---
title: "Roam Logs"
ctf: "CyberBlitz 2026"
---

## The short version

Ten pictures of Layla. The trail is in the EXIF, and each comment is a walk on a keyboard. The shape of the walk is the letter.

## What they gave me

`roam-logs.zip`, `img1.jpg` through `img10.jpg`. The flag is one word, uppercase, no spaces.

## What I did

![One of the ten Layla screenshots](/writeups/roam-logs-layla.jpg)

I used Python 3 and Pillow. Nothing is stuck on after the JPEG. Each file has an EXIF UserComment, tag `0x9286`. The middle token is the walk:

```
QAZXC
ZSEDCSD
RGYGB
TGBNM
CFTGBFG
VFRTYHGFB
WSXCVFRE
BHUJMHJ
XDRFTGB
YTRFGHNBV
```

`QAZXC` is a path: Q down through A to Z, then right along X and C. That is an L.

Log 2 is the one that makes the rule obvious. `ZSEDCSD` is an A, crossbar included. Log 7 looks like a D with a gap, because E stops one key short of W. The note says some patterns are easier seen than read. Close that gap and it is an O. In order the ten shapes are `LAYLAROAMS`.

![Route 1, L](/writeups/roam-logs-route1.png)

![Route 2, A](/writeups/roam-logs-route2.png)

![Route 3, Y](/writeups/roam-logs-route3.png)

![Route 4, L](/writeups/roam-logs-route4.png)

![Route 5, A](/writeups/roam-logs-route5.png)

![Route 6, R](/writeups/roam-logs-route6.png)

![Route 7, O](/writeups/roam-logs-route7.png)

![Route 8, A](/writeups/roam-logs-route8.png)

![Route 9, M](/writeups/roam-logs-route9.png)

![Route 10, S](/writeups/roam-logs-route10.png)

## Flag

`CYBLTZ2026{LAYLAROAMS}`
