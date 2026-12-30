import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { patchMutable } from "./mutable.ts";

const EMOJI = "😀";

describe("256 JavaScript characters fit, and bytes are not counted", () => {
  it("keeps the sibling and accepts 128 emoji", () => {
    const ascii = patchMutable({ nickname: "hero" }, "note", "a".repeat(256));
    assert.equal(ascii.nickname, "hero");
    assert.equal(String(ascii.note).length, 256);
    assert.throws(() => patchMutable({ nickname: "hero" }, "note", "a".repeat(257)), /too long/);
    const emoji = EMOJI.repeat(128);
    assert.equal(emoji.length, 256);
    const next = patchMutable({ nickname: "hero" }, "note", emoji);
    assert.equal(next.nickname, "hero");
    assert.throws(() => patchMutable({ nickname: "hero" }, "note", EMOJI.repeat(129)), /too long/);
  });
});
