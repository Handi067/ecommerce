const { Pool } = require('pg');
const { config } = require('../config/env');

let pool = null;
let available = false;

if (config.dbUrl) {
  pool = new Pool({
    connectionString: config.dbUrl,
    max: 10,
    ssl: config.dbSsl ? { rejectUnauthorized: false } : undefined,
  });

  pool
    .query('SELECT 1')
    .then(() => {
      available = true;
      console.log('Postgres connected successfully');
    })
    .catch((error) => {
      available = false;
      console.warn('Postgres connection failed:', error.message);
    });

  pool.on('error', (error) => {
    available = false;
    console.error('Postgres pool error:', error.message);
  });
}

const query = async (text, params = []) => {
  if (!pool) {
    throw new Error('Database is not configured. Set DATABASE_URL in environment.');
  }

  return pool.query(text, params);
};

module.exports = {
  query,
  isAvailable: () => available,
};
