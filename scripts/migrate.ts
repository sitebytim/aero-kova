import { readFile } from "node:fs/promises";
import { Pool } from "pg";

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    await pool.query("CREATE EXTENSION IF NOT EXISTS citext");
    const sql = await readFile(new URL("../db/migrations/001_init.sql", import.meta.url), "utf8");
    await pool.query(sql);
    console.log("Migration 001_init applied.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
