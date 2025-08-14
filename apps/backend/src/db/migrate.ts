import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import { DB_DATABASE, DB_HOST, DB_PASSWORD, DB_PORT, DB_USER, NODE_ENV } from '../config';
import { drizzle } from 'drizzle-orm/node-postgres';

const migrationPool = new Pool({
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

const migrationDb = drizzle(migrationPool);

async function migrateDatabase() {
  try {
    await migrate(migrationDb, { migrationsFolder: './drizzle' });
    console.log('🎉 Database migrated successfully');
  } catch (error) {
    console.error('🚨 Error migrating database', error);
    process.exit(1);
  } finally {
    await migrationPool.end();
  }
}

migrateDatabase();
