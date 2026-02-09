import { Client } from "pg";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } = process.env;

async function setupDatabase() {
  const client = new Client({
    user: DB_USER || "postgres",
    password: DB_PASSWORD || "postgres",
    host: DB_HOST || "localhost",
    port: parseInt(DB_PORT || "5432"),
    database: "postgres",
  });

  try {
    await client.connect();

    const res = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = '${DB_NAME}'`,
    );

    if (res.rowCount === 0) {
      console.log(`Database '${DB_NAME}' does not exist. Creating...`);
      await client.query(`CREATE DATABASE "${DB_NAME}"`);
      console.log(`Database '${DB_NAME}' created successfully.`);
    } else {
      console.log(`Database '${DB_NAME}' already exists.`);
    }
  } catch (err) {
    console.error("Error setting up database:", err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

setupDatabase();
