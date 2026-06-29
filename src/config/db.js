const { Pool } = require("pg");

const pool = new Pool({
    connectionString: "postgresql://postgres:dai-middlewares-jwt@db.lfrmyfsgcjpssximofuz.supabase.co:5432/postgres",
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = pool;