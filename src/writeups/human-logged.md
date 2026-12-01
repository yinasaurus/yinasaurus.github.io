---
title: "Human Logged"
ctf: "CyberBlitz 2026"
---

## The short version

The tenant audit is right that no human admin logged in. The support replay still names the person, and the staff page fills in the masked handle.

## What they gave me

ContinuityDesk. The login form is already filled in.

## What I did

I used Python 3 and the standard library. On PowerShell the manual requests need `curl.exe`, because `curl` is `Invoke-WebRequest`. The tenant audit is all harbor, and none of it is an admin login. It also says four foreign rows were omitted, and that the export view keeps them. Two of those share one ticket: a snapshot created by `svc_snapshot`, then an incident replay. The payroll row and the Orchid SSO row are decoys.

The ticket is a locked admin-incident snapshot. Its manifest has `ui`, `request`, and `storage`. The UI says no human admin logged in and masks the owner as `i***`, Head of Trust and Safety. The request fragment is the call support actually replayed, with that same masked handle.

The company directory is public. Handles are first initial plus family name. That role is Iris Tan, so the handle is `itan`. Replay the incident request with that handle. A different person, or a missing header, is rejected.

## Flag

`CYBLTZ2026{s3rv1c3_4cc0un75_l34v3_hum4n_5h4D0w5}`
