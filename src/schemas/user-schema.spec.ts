import { User } from "./user-schema";
import { describe, expect, it } from "vitest";

<<<<<<< HEAD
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
=======

describe("User schema", () => {
    it("accepts a valid user", () => {
        const user = {
            name: "Alice",
            email: "alice@example.com",
            password: "secret123"
        };

        expect(User.parse(user)).toEqual(user);
    });

    it("trims whitespace from user fields", () => {
        const user = User.parse({
            name: "  Alice  ",
            email: "alice@example.com",
            password: "  secret123  "
        });

        expect(user).toEqual({
            name: "Alice",
            email: "alice@example.com",
            password: "secret123"
        });
    });

    it("rejects names shorter than two characters", () => {
        expect(() => User.parse({
            name: "A",
            email: "alice@example.com",
            password: "secret123"
        })).toThrow("Name need 2 or more caracters");
    });

    it("rejects invalid email addresses", () => {
        expect(() => User.parse({
            name: "Alice",
            email: "not-an-email",
            password: "secret123"
        })).toThrow("Need be a email valid");
    });

    it("rejects passwords shorter than six characters", () => {
        expect(() => User.parse({
            name: "Alice",
            email: "alice@example.com",
            password: "short"
        })).toThrow("The password need have 6 or more caracters");
    });

    it("rejects missing required fields", () => {
        expect(User.safeParse({}).success).toBe(false);
    });
>>>>>>> 7fe7a123aadf723cf8b1fa94a876f537090fa8c3
});

