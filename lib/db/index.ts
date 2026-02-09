import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { dbConfig } from "@/lib/config/database";

const connectionString =
  dbConfig.url ||
  `postgres://${dbConfig.user}:${encodeURIComponent(dbConfig.password || "")}@${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`;

const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool, { schema });
