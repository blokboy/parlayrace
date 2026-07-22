/** biome-ignore-all lint/performance/noNamespaceImport: Don't care */
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.ts';

const databaseUrl =
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_PRISMA_URL ??
  process.env.POSTGRES_URL_NON_POOLING;

if (!databaseUrl) {
  throw new Error('Missing Supabase Postgres connection string');
}

const client = postgres(databaseUrl);

export const db = drizzle({
  client,
  schema,
  casing: 'snake_case',
});
