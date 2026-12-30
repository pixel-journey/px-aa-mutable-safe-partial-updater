# This checker counts JavaScript characters, not UTF-8 bytes

A string value longer than `256` JavaScript characters is refused. The sibling keys stay.

| Value | JavaScript length | UTF-8 bytes | Result |
| --- | --- | --- | --- |
| `256` letters `a` | `256` | `256` | kept |
| `257` letters `a` | `257` | `257` | refused |
| `128` emoji | `256` | `512` | kept |
| `129` emoji | `258` | `516` | refused |

`128` emoji pass this checker and would not pass a memo checker that counts UTF-8 bytes, because those emoji are `512` bytes. The nickname written beside the note is still there.

This file does not call `setassetdata`.
