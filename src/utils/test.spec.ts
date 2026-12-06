import { test } from "./test";
import { expect, describe, it } from "vitest";

describe("test describe", () => {
  it("test", () => {
    let arg = "Test";
    expect(test(arg)).toBe(console.log("Test"));
  });
  it("testTwo", () => {
    let arg = "Test";
    expect(test(arg)).toThrow(console.log(" Test "));
  });
  it.fails("testThree", () => {
    let arg = "Test";
    expect(test(arg)).toThrow(console.log(" Test "));
  });
});

// TIP, use @ts-expect-error for ignore Typescript problems
