# Never Grade Your Own Work

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/muhamadyusufseptian6-lab/makefun-u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/muhamadyusufseptian6-lab/makefun-u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the make.fun bounty
[One Sentence That Fixes Coding Agents](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

## The sentence

> Never grade your own work: pass all 3 gates (tests, lint, types) and report any failure by its exact command; fix the cause, never the test.

One sentence, 140 characters. A system prompt line for AI coding agents that
targets a real failure mode: the broken verification loop — an agent declaring
its own work done without an independent check passing first. The maker never
grades its own work; three named gates (tests, lint, types) must pass, any
failure is reported by its exact command, and the fix addresses the cause,
never the test.

## How it runs

`main.ts` (Node 22, standard library only, no dependencies) writes the
sentence to `<MAKEFUN_OUTPUT_DIR>/entry.txt` (falling back to `/output`
when the variable is unset).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---
Built for [make.fun](https://make.fun) — referral `515temp1`.
