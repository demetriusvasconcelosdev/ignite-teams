import test from "node:test";
import assert from "node:assert/strict";
import { hasPlayer } from "../src/domain/roster.ts";
test("roster rules", () =>
  assert.equal(hasPlayer([{ name: "Alex", group: "A" }], "B", "Alex"), false));
