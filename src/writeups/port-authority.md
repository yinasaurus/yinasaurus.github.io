---
title: "Port Authority"
ctf: "CyberBlitz 2026"
---

## The short version

The label renderer decodes a profile path twice, and the importer only checks it once. That reads the worker's own clearance token.

## What they gave me

The port desk, `label_renderer`, and the berth release record `BR42-A13428DC7E9AAD8EFBFAB5D1`. The sample token is a training canary.

## What I did

I used `curl.exe` for the requests, Capstone to disassemble `label_renderer`, and Python 3 for the clearance script. `/preview?url=` will fetch an internal URL. The cargo API is `api:9000`. A draft manifest comes back with an internal upload URL, and importing it produces a job whose events say the label was generated.

The renderer percent-decodes the profile, joins it onto the profiles directory, and only checks that the string still starts with that directory. `../` still passes, and the file open follows it. The importer rejects `..` and `/` after one decode. Encoding them a second time gets past the importer. The worker decodes once more and the renderer decodes again.

The worker's environment names the clearance manifest. That file says the training token is retired and gives the live token path. Reading that path is the flag.

## Flag

`CYBLTZ2026{7h3_r3nD3r3r_7ru573d_7h3_pr0f1l3}`
