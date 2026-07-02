import "dotenv/config";
import type { Config } from "drizzle-kit";

console.log("DB URL:", process.env.DATABASE_URL);

export default {
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
    authToken: process.env.DATABASE_AUTH_TOKEN!,
  },
} satisfies Config;
