const { pool } = require("./db");

const formatUser = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    password: row.password,
    hasOnboarded: row.has_onboarded,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
};

const User = {
  async create({ name, email, password }) {
    const query = `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING
        id,
        name,
        email,
        password,
        has_onboarded,
        created_at,
        updated_at
    `;

    const values = [
      name.trim(),
      email.trim().toLowerCase(),
      password
    ];

    const result = await pool.query(query, values);

    return formatUser(result.rows[0]);
  },

  async findOne({ email }) {
    const query = `
      SELECT
        id,
        name,
        email,
        password,
        has_onboarded,
        created_at,
        updated_at
      FROM users
      WHERE email = $1
      LIMIT 1
    `;

    const result = await pool.query(query, [
      email.trim().toLowerCase()
    ]);

    return formatUser(result.rows[0]);
  },

  async findById(id) {
    const query = `
      SELECT
        id,
        name,
        email,
        password,
        has_onboarded,
        created_at,
        updated_at
      FROM users
      WHERE id = $1
      LIMIT 1
    `;

    const result = await pool.query(query, [id]);

    return formatUser(result.rows[0]);
  },

  async updateOnboardingStatus(id, hasOnboarded) {
    const query = `
      UPDATE users
      SET
        has_onboarded = $1,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING
        id,
        name,
        email,
        password,
        has_onboarded,
        created_at,
        updated_at
    `;

    const result = await pool.query(query, [
      hasOnboarded,
      id
    ]);

    return formatUser(result.rows[0]);
  }
};

module.exports = User;