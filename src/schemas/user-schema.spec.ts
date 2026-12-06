import { User } from "./user-schema";
import { describe, expect, it } from "vitest";

describe("User schema", () => {
  it("accepts a valid user", () => {
    const user = {
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "analytical"
    };

    expect(User.safeParse(user)).toEqual({ success: true, data: user });
  });

  it("trims surrounding whitespace before validating and returning fields", () => {
    const result = User.safeParse({
      name: "  Ada Lovelace  ",
      email: "  ada@example.com  ",
      password: "  analytical  "
    });

    expect(result).toEqual({
      success: true,
      data: {
        name: "Ada Lovelace",
        email: "ada@example.com",
        password: "analytical"
      }
    });
  });

  it("accepts values at the minimum lengths", () => {
    expect(
      User.safeParse({
        name: "Al",
        email: "a@b.co",
        password: "123456"
      }).success
    ).toBe(true);
  });

  it.each([
    ["a", "valid@example.com", "123456"],
    ["   ", "valid@example.com", "123456"],
    ["Valid Name", "valid@example.com", "12345"],
    ["Valid Name", "valid@example.com", "      "]
  ])("rejects values shorter than their minimum after trimming", (name, email, password) => {
    expect(User.safeParse({ name, email, password }).success).toBe(false);
  });

  it.each(["", "not-an-email", "missing-domain@", "@missing-user.com"])(
    "rejects invalid email addresses: %s",
    (email) => {
      expect(
        User.safeParse({ name: "Valid Name", email, password: "123456" }).success
      ).toBe(false);
    }
  );

  it.each(["name", "email", "password"])("requires the %s field", (field) => {
    const user = {
      name: "Valid Name",
      email: "valid@example.com",
      password: "123456"
    };
    const input = { ...user, [field]: undefined };

    expect(User.safeParse(input).success).toBe(false);
  });

  it("rejects values with non-string field types", () => {
    expect(
      User.safeParse({
        name: 123,
        email: "valid@example.com",
        password: "123456"
      }).success
    ).toBe(false);
  });
});

