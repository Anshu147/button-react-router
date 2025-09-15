import { drizzle } from "drizzle-orm/mysql2";
import { createPool, Pool } from "mysql2";
import { config } from "dotenv";
import * as schema from "./schema";

// Load environment variables
config();

let dbInstance: ReturnType<typeof drizzle> | null = null;
let pool: Pool | null = null;
function createSingletonDB() {
  if (!dbInstance) {
    const poolConfig = {
      host: process.env.DATABASE_HOST || 'localhost',
      user: process.env.DATABASE_USER || 'root',
      password: process.env.DATABASE_PASSWORD || '',
      database: process.env.DATABASE_NAME || 'shopify_floating_add_to_cart',
      connectionLimit: 10,
    };



    pool = createPool(poolConfig);
    dbInstance = drizzle(pool, { schema, mode: "default" });
  }
    return dbInstance;
}

// Export a getter function to get the singleton db
export const db = createSingletonDB();

// Optionally export schema too
export * from "./schema";