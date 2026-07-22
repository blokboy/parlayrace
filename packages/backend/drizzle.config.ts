import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

if (!process.env.POSTGRES_URL_NON_POOLING && !process.env.POSTGRES_URL) {
  config();
  if (!process.env.POSTGRES_URL_NON_POOLING && !process.env.POSTGRES_URL) {
    config({ path: '../../apps/web/.env.local' });
  }
}

const databaseUrl =
  process.env.POSTGRES_URL_NON_POOLING ?? process.env.POSTGRES_URL;

if (!databaseUrl) {
  throw new Error('Supabase Postgres connection string is not defined');
}

export default defineConfig({
  out: './supabase/migrations',
  schema: './src/schema.ts',
  dialect: 'postgresql',
  migrations: {
    prefix: 'supabase',
  },
  casing: 'snake_case',
  dbCredentials: {
    url: databaseUrl,
  },
});
