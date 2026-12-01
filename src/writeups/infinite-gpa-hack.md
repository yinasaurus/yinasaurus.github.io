---
title: "Infinite GPA Hack"
ctf: "CyberBlitz 2026"
---

## The short version

The menu is a joke. The flag is in a Base64 blob pushed off the right edge of one line.

## What they gave me

`hack.py`. Running it prints a loading bar and `SUCCESSFULLY HACKED`.

## What I did

I used Python and the standard-library `base64` module. Line 72 looks like it only calls `loading_bar()`. Turn off word wrap, or search for `exec`. After a long run of spaces the same line decodes this and runs it:

```python
import base64

payload = b"dHJ5OgogICAgaWYgb3BlbigiLi9mbGFnLnR4dCIpLnJlYWQoKSA9PSAiQ1lCTFRaMjAyNntpbmYxbjF0M19ncDRfZ2wxdGNofSI6IHByaW50KCJUaGF0J3MgdGhlIGNvcnJlY3QgZmxhZyEiKTsgc3lzLmV4aXQoMCkKZXhjZXB0OgogICAgcGFzcwo="
print(base64.b64decode(payload).decode())
```

That program compares `./flag.txt` with the flag and, if the file is missing, swallows the error so the script still says it was hacked. The comparison string is the flag.

## Flag

`CYBLTZ2026{inf1n1t3_gp4_gl1tch}`
