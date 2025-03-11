import { readFileSync } from 'fs';
import { join } from 'path';
import pool from './pool';

async function migrate() {
  const sql = readFileSync(join(__dirname, 'migrations/001_init.sql'), 'utf8');
  await pool.query(sql);
  console.log('Migration complete');
  await pool.end();
}

migrate().catch(console.error);
