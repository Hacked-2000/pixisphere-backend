const { Client } = require('pg');

async function initPostgres(){
  const conn = process.env.PG_CONNECTION;
  if(!conn) {
    console.warn('PG_CONNECTION not set, skipping postgres initialization.');
    return;
  }
  const client = new Client({ connectionString: conn });
  await client.connect();
  // create simple admin_stats table if not exists
  await client.query(`CREATE TABLE IF NOT EXISTS admin_stats (
    id SERIAL PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    value INTEGER DEFAULT 0
  )`);
  // ensure some keys exist
  const keys = ['clients','partners','pending_verifications','inquiries'];
  for(const k of keys){
    await client.query(`INSERT INTO admin_stats (key, value) VALUES ($1, $2)
      ON CONFLICT (key) DO NOTHING`, [k,0]);
  }
  await client.end();
  console.log('Postgres initialized');
}

module.exports = { initPostgres };
