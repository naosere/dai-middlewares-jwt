const { Pool } = require("pg");

const pool = new Pool({
    connectionString: "postgresql://postgres:dai-middlewares@db.ivdoiuzaxdbuuzzgnhes.supabase.co:5432/postgres",
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = pool;