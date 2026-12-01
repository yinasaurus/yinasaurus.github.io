---
title: "94 Sec"
ctf: "CyberBlitz 2026"
---

## The short version

The lobby clock and the security desk disagree by a fixed amount. Once that offset is applied, only one 94-second blackout matches a real incident.

## What they gave me

`sensor_window.csv`, `lobby_events.sqlite`, and a photo of the desk, `incident_report.jpg`.

## What I did

![Security desk photo, with the clock offset on the yellow note](/writeups/94-sec-desk.jpg)

I used Python 3 and the standard library. The script reads the CSV and the SQLite log. The yellow note in the photo says the lobby controller is fast by 17342 ms. The green note says the Wednesday drill is severity 5. The CSV is that Wednesday, 1 July 2026. Desk time is controller time minus 17342.

Two zones lost light for exactly 94000 ms, lobby-east and lobby-west, one second apart on the controller. After the correction, only lobby-east lands on a desk row with the same zone, the same duration, and severity 5. That row is case 7319. The nearby lobby-east rows are decoys, and lobby-west does not hit a lobby-west row.

## Flag

`CYBLTZ2026{d47e29ac836f10b2}`
