const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false, // Set to true if using production-level remote DB with SSL
});

module.exports = pool;
