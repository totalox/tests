import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { fileURLToPath } from "node:url";
import { users } from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const client = postgres(process.env.DATABASE_URL);
const db = drizzle(client);

export async function seedDatabase() {
  await db.delete(users);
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

async function main() {
  await seedDatabase();
  await client.end();
  console.log("Database seeded");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
