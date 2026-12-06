import { closeDatabase, sql } from "../db";
import { users } from "../db/schema";
import { db } from "../db";

export async function resetDatabase() {
  await sql`
    TRUNCATE TABLE users RESTART IDENTITY CASCADE
  `;
}

export async function resetAndSeedDatabase() {
  await resetDatabase();
  await db.insert(users).values([
    {
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "analytical",
    },
    {
      name: "Teste",
      email: "teste@gmail.com",
      password: "senha",
    },
  ]);
}

export { closeDatabase };
