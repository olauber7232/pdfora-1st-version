import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// For a pure frontend app, we don't actually need a DB, but we provide a dummy connection 
// so the server starts without crashing if it imports this.
// In a real scenario we'd use a DATABASE_URL.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgres://dummy:dummy@localhost:5432/dummy"
});
export const db = drizzle(pool, { schema });