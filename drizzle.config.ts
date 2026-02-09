import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } = process.env;

export default defineConfig({
  out: "./drizzle",
  schema: "./lib/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url:
      process.env.DATABASE_URL ||
      `postgresql://${DB_USER || "postgres"}:${encodeURIComponent(DB_PASSWORD || "postgres")}@${DB_HOST || "localhost"}:${DB_PORT || "5432"}/${DB_NAME || "postgres"}`,
  },
});
