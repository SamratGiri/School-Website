import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

import * as schema from "@/lib/schema";

let pool: Pool | null = null;
let client: NodePgDatabase<typeof schema> | null = null;

/** True when a DATABASE_URL is present, i.e. the CMS can persist data. */
export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getConnectionString(): string {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local — see .env.example for instructions."
    );
  }
  return connectionString;
}

/** Lazily creates the pg pool + drizzle client. Only throws when a query actually runs. */
export function getDb(): NodePgDatabase<typeof schema> {
  if (!client) {
    pool = new Pool({
      connectionString: getConnectionString(),
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
    client = drizzle(pool, { schema });
  }
  return client;
}

export { schema };
