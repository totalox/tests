import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app";

describe("POST /", () => {
  it("returns the authenticated user", async () => {
    const response = await request(app)
      .post("/")
      .send({ email: "teste@gmail.com", password: "senha" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Home acessado com sucesso",
      user: "teste@gmail.com",
    });
  });

  it.each([
    {},
    { email: "teste@gmail.com" },
    { password: "senha" },
  ])("rejects requests without both credentials: %o", async (body) => {
    const response = await request(app).post("/").send(body);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: "Usuário não autorizado",
    });
  });
});
