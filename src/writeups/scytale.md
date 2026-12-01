---
title: "Scytale"
ctf: "CyberBlitz 2026"
---

## The short version

Three strips, three rod diameters. Only one diameter per strip makes a sentence, and those three sentences are the place, the time, and the password.

## What they gave me

The workbench game. Rod A is diameter 4, B is 6, C is 3. The strips are in the page script. The answer is a location, a time, and a password, in that order.

## What I did

I unwrapped the strips in Python. The rods and strips in the page script are:

```
Rod A  diameter 4
Rod B  diameter 6
Rod C  diameter 3

Strip 1  TTAHLWHICEOEENEOCRMGILKXEPSDTXELTCOX
Strip 2  ADERWRRAAIIFVTTEFEAORTRDNTAIHRNEKECXPOXMUXARXNIX
Strip 3  TRNIHDSEEIARSSYAESITCITTRLTHEVOETETMPRHEAFEESACTSLOIWCUNOORG
```

Wind the strip so letters on the same face are one diameter apart, then read face by face:

```python
def unwrap(text, diameter):
    return "".join(text[face::diameter] for face in range(diameter))
```

Each strip fits every rod. Strip 1 on rod B comes out as `THEMEETINGPLACEISTHEOLDCLOCKTOWERXXX`. Strip 2 on rod C comes out as `ARRIVEATNINEPMANDWAITFORTHECOURIERAFTERDARKXXXXX`. Strip 3 on rod A comes out as `THESECRETPASSWORDISSILVERFALCONSAYITTOTHECOURIERATTHEMEETING`. The `X` characters are padding. Drop them and the words are the old clock tower, nine pm, and silver falcon. Where the rods and strips are hidden does not change the cipher.

Submit `OLD CLOCK TOWER / NINE PM / SILVER FALCON`.

## Flag

`CYBLTZ2026{Scytale_R0ds!Unwrap#42}`
