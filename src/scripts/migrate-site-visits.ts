import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import pool from '../lib/db';

async function migrate() {
  console.log('🚀 Creating site_visits table in Neon PostgreSQL...');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    await client.query(`
      CREATE TABLE IF NOT EXISTS site_visits (
        id BIGSERIAL PRIMARY KEY,
        visitor_id VARCHAR(64) NOT NULL,
        path VARCHAR(255) NOT NULL,
        referrer VARCHAR(512),
        user_agent VARCHAR(512),
        ip_hash VARCHAR(64),
        device_type VARCHAR(32) DEFAULT 'desktop',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_site_visits_created_at ON site_visits(created_at);
      CREATE INDEX IF NOT EXISTS idx_site_visits_path ON site_visits(path);
      CREATE INDEX IF NOT EXISTS idx_site_visits_visitor ON site_visits(visitor_id);
    `);

    await client.query('COMMIT');
    console.log('🎉 site_visits migration finished successfully!');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((err) => {
  console.error(err);
  process.exit(1);
});
