import { describe, expect, it } from "vitest";

import { resolveFunctionType } from "./type-signature.js";

// Code no transform has reprinted, such as a dependency run as it is
// published, keeps its own line breaks and comments in `toString`.
function withSource(source: string): () => void {
  const fn = function () {};
  Object.defineProperty(fn, "toString", { value: () => source });
  return fn;
}

describe("resolveFunctionType reads the parameter list of unprinted source", () => {
  it.each([
    ["on one line", "function (item, index) { return item; }"],
    ["over several lines", "function (\n  item,\n  index,\n) { return item; }"],
    ["with a call in a default", "function (item = String(), index) { return item; }"],
    ["with an arrow in a default", "(item = () => 1, index) => item"],
    ["with a paren in a default string", 'function (item = ")", index) { return item; }'],
    ["with a comment in the list", "function (/* (opt) */ item, index) { return item; }"],
    ["with a line comment in the list", "function (item, // (x)\n  index) { return item; }"],
    ["with a comment before the list", "function /* (c) */ pick(item, index) { return item; }"],
  ])("%s", (_, source) => {
    expect(resolveFunctionType(withSource(source))).toBe(
      "(item: unknown, index: unknown) => unknown",
    );
  });

  it("reads an arrow without parentheses", () => {
    expect(resolveFunctionType(withSource("item => item"))).toBe("(item: unknown) => unknown");
  });

  it("reads a destructured parameter over several lines", () => {
    expect(
      resolveFunctionType(withSource("function ({\n  item,\n}, index) { return item; }")),
    ).toBe("(itemObject: {item: unknown}, index: unknown) => unknown");
  });
});
