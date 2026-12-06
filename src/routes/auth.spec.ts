import { describe, expect, it } from "vitest";
import { httpRequest, setupHttpTestEnvironment } from "../test/helpers";

describe("POST /", () => {
  setupHttpTestEnvironment();

  it("returns the authenticated user when both credentials are provided", async () => {
    const response = await httpRequest()
      .post("/")
      .send({ email: "teste@gmail.com", password: "senha" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Home acessado com sucesso",
      user: "teste@gmail.com",
    });
  });

  it.each([
    ["no credentials", {}],
    ["no email", { password: "senha" }],
    ["no password", { email: "teste@gmail.com" }],
    ["empty email", { email: "", password: "senha" }],
    ["empty password", { email: "teste@gmail.com", password: "" }],
  ])("rejects requests with %s", async (_case, body) => {
    const response = await httpRequest().post("/").send(body);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "Usuário não autorizado",
    });
  });
});