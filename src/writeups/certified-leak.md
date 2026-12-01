---
title: "Certified Leak"
ctf: "CyberBlitz 2026"
---

## The short version

The public site is only a brochure. An old DNS name still points at a staging page, and the Wayback Machine kept the copy.

## What they gave me

`northwind-logistics.xyz`, and a tip to look at what they forgot to take down. No files.

## What I did

I used `curl.exe`, because in PowerShell `curl` is `Invoke-WebRequest`, and `Resolve-DnsName` for the leftover host. The site is a static Netlify page. The usual leftovers are just the Netlify 404, and guessing hostnames does not help because Netlify answers for any Host header.

Certificate search only shows the apex and a wildcard, so the old name is not written out there.

```
curl.exe -sS "https://crt.sh/?q=%25.northwind-logistics.xyz&output=json"
```

Passive DNS still has the name:

```
curl.exe -sS "https://api.hackertarget.com/hostsearch/?q=northwind-logistics.xyz"
```

That lists `q3-leak-review.northwind-logistics.xyz`. It now points at GitHub Pages:

```
Resolve-DnsName q3-leak-review.northwind-logistics.xyz -Type CNAME
```

The CNAME is `unablebagel.github.io`, and that pages site is gone. The DNS name was not removed.

Wayback has one successful capture, timestamp `20260928065514`, from 28 September 2026. It is an internal "Q4 settlement review queue" page, marked not for production. The export reference on that page is the flag.

## Flag

`CYBLTZ2026{ct_l0gs_n3ver_forget}`
