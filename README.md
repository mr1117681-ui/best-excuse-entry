# Best Excuse Wins

Entry for the make.fun bounty
`u-cukimbekk-best-excuse-wins-ff0b70e9` — "Best Excuse Wins".

## What it does

`main.ts` writes one short line — the funniest excuse for missing a
deadline, in a single sentence — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

The line (119 characters, one sentence):

> I finished it on time, then my cat sat on the keyboard and sent the
> draft to my boss with the subject line 'asdfghjkl'.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/be-out node main.ts
cat /tmp/be-out/entry.txt
```

Requires Node 22.18 or later (TypeScript runs as-is). No dependencies.

## License

MIT — see `LICENSE`.
