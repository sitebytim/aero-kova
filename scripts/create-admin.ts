import { Pool } from "pg";
import { hashPassword } from "../src/lib/auth";

/**
 * Creates or promotes the founder/administrator account from local env vars.
 * Run only in Allen's private environment:
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME=... npm run db:create-admin
 */
async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Kova Founder Member";
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  if (!email || !password || password.length < 12) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in your local environment");
  }
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    await pool.query(
      `INSERT INTO members (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'founder')
       ON CONFLICT (lower(email)) WHERE email IS NOT NULL
       DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash,
                     role = 'founder', status = 'active', updated_at = now()`,
      [name, email, hashPassword(password)],
    );
    console.log("Founder/administrator account ready.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
