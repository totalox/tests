import { describe, expect, it } from "vitest";
import { httpRequest, setupHttpTestEnvironment } from "../test/helpers";

describe("notes routes", () => {
  setupHttpTestEnvironment();

  it("returns 404 while the notes route is not implemented", async () => {
    const response = await httpRequest().get("/notes");

    expect(response.status).toBe(404);
    expect(response.text).toContain("Cannot GET /notes");
  });
});