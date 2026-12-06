import { describe, expect, it } from "vitest";
import { httpRequest, setupHttpTestEnvironment } from "../test/helpers";

describe("ping route", () => {
  setupHttpTestEnvironment();

  it("returns 404 while the ping route is not implemented", async () => {
    const response = await httpRequest().get("/ping");

    expect(response.status).toBe(404);
    expect(response.text).toContain("Cannot GET /ping");
  });
});