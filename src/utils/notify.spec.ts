import { describe, expect, it, vi } from "vitest";
import { notify } from "./notify";

describe(`A describe test`, () => {
  it(`will send once to destiny`, () => {
    let user = { email: "teste@gmail.com", name: "teste" };
    // vi.fn() test for function from Vitest
    const emailSender = {
      send: vi.fn(),
    };
    notify(user, emailSender);

    expect(emailSender.send).toHaveBeenCalledTimes(1);
    expect(emailSender.send).toHaveBeenCalledWith(
      "teste@gmail.com",
      "Olá, teste",
    );
  });
});
