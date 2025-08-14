import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { DB_DATABASE, DB_HOST, DB_PASSWORD, DB_PORT, DB_USER, NODE_ENV } from '../config';

const pool = new Pool({
  host: DB_HOST!,
  port: DB_PORT!,
  user: DB_USER!,
  password: DB_PASSWORD!,
  database: DB_DATABASE!,
  ssl:
    NODE_ENV === 'production'
      ? {
          // TO DO: understand more about these configs when deploying
          rejectUnauthorized: true,
        }
      : false,
});

const db = drizzle(pool);

export { db, pool };
