const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,

  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,

  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL pool error:", err.message);
});

const connectDB = async () => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");

    console.log(
      `PostgreSQL connected successfully at ${result.rows[0].current_time}`
    );
  } catch (err) {
    console.error(`PostgreSQL connection error: ${err.message}`);
    process.exit(1);
  }
};


module.exports = connectDB;
module.exports.pool = pool;