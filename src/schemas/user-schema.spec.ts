import { User } from "./user-schema";
import { describe, expect, it } from "vitest";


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
});

