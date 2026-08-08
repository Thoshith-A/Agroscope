import assert from "node:assert/strict";
import { done, it } from "./harness";

it("passes a true assertion", () => {
  assert.equal(1 + 1, 2);
});

it("passes a second assertion", () => {
  assert.equal(1 + 1, 2);
});

done();
