---
title: "Parcel 404"
ctf: "CyberBlitz 2026"
---

## The short version

The dispatch API wants a staff token. The integration page lets you create the HMAC secret that token is checked with.

## What they gave me

ByteExpress. Public parcels are listed. `CYB-404` is not. The FAQ says unclassified parcels go to a dispatch queue that is staff only.

## What I did

I used `curl.exe` to walk the pages, and Python 3 with `hmac` and `hashlib` for the token. No JWT library. Register and log in. The session cookie is an HS256 JWT whose `kid` is a customer key path. The staff page loads, but the queue API says you don't work here.

The integrations page creates a carrier webhook and returns a signing reference. That reference is the same kind of value as `kid`. A token signed with the secret I just set, `kid` set to that reference, and `sub` set to `dispatcher`, is accepted. A customer `sub` is still refused.

The `lost` queue has one parcel, `CYB-404`. Its manifest is the flag.

## Flag

`CYBLTZ2026{k3y_C0Nfus1onn}`
