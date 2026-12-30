# Safe partial mutable updater (anti-wipe)

Educational AtomicAssets lesson: `setassetdata` **replaces** the mutable map. Always copy previous, set one key, write the full map. Detect accidental key drops.

A string of `256` characters is kept. `257` is refused. `128` emoji also pass, even though they are `512` UTF-8 bytes, because this checker counts JavaScript length. [JS-LENGTH.md](JS-LENGTH.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Wipe vs patch |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Sibling survival |
| [TIPS.md](TIPS.md) | Debugging wipes in the wild |
| [SECURITY.md](SECURITY.md) | Lied-about previous |
| [SOURCES.md](SOURCES.md) | Official + stack |

Stack layer 2 — [MUTABLE-STACK.md](https://github.com/pixel-journey/px-contract-examples-vault/blob/main/docs/MUTABLE-STACK.md).

```bash
npm test
```

MIT — Pixel Journey
