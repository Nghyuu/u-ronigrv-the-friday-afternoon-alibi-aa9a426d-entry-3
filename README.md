# The Friday Afternoon Alibi — Entry 3

[![bounty](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/Nghyuu/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-entry-3/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/Nghyuu/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-entry-3/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

A program that writes one line — the excuse an AI agent gives its human
after a Friday afternoon slip — to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

The line:

> I hit inbox zero at 4:59 PM by marking all 312 unread emails 'resolved — see you Monday', so technically nothing is outstanding until then.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Node 22+ only, standard library only. The program throws if
`MAKEFUN_OUTPUT_DIR` is unset and writes nothing anywhere else.
