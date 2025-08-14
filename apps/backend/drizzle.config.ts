import { DB_DATABASE, DB_HOST, DB_PASSWORD, DB_PORT, DB_USER } from './src/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/models',
  dialect: 'postgresql',
  dbCredentials: {
    host: DB_HOST!,
    port: DB_PORT!,
    user: DB_USER!,
    password: DB_PASSWORD!,
    database: DB_DATABASE!,
  },
});
