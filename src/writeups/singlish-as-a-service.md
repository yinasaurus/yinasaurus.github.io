---
title: "Singlish as a Service"
ctf: "CyberBlitz 2026"
---

## The short version

The midnight file is only tokens. The live cards are the dictionary, and the `|` has to stay in the phrase.

## What they gave me

`phrase_cards.txt` and `midnight.sas`, which is `L4|K2|SP|P7|SP|P7|R9`.

## What I did

I used Python and the standard library. Retired cards are the old spelling. Card 0 maps `play` to `P7`, and card 4 maps `dont|play` to `K2|P7`. The live cards use the leet spelling for those same tokens: `d0n7`, `pL4y`, and `_` for `SP`. Card 2 also gives `CYBLTZ2026{` and `}`.

Split midnight on `|`, replace each token, and join with `|` again:

```python
flag = "|".join(token_to_plain[token] for token in midnight.split("|"))
```

Dropping the separators is what the scoreboard rejects.

## Flag

`CYBLTZ2026{|d0n7|_|pL4y|_|pL4y|}`
