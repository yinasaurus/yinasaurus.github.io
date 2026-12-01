---
title: "Gate 0"
ctf: "CyberBlitz 2026"
---

## The short version

The live board says Terminal Zero does not exist. The service worker still has the last gate it cached.

## What they gave me

The Afterlight departures kiosk. The page registers `/sw.js`, and a meta tag names `/dispatch`.

## What I did

The worker precaches `gate-zero-v5`: two archive files and `/dispatch`. I read them with `curl.exe`, because in PowerShell `curl` is `Invoke-WebRequest`. Python 3 can do the same fetch. The older archive is flight AL2602 at gate `T0-08`, marked retired. The one that replaced it is the same flight at `T0-00`, proof `offline-cache-remembers-T0-00`. The live board never lists that gate. Post that proof to `/dispatch`. The retired proof is the previous archive, not the one the current cache points at.

## Flag

`CYBLTZ2026{0ffL1n3_b04rd_n3v3r_f0rg07}`
