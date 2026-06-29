const pool = require("../config/db");

class PostRepository {
    async getAll() {
        const query = `
            SELECT
                p.id,
                p.url_imagen,
                p.descripcion,
                p.likes,
                p.fecha_creacion,
                u.id AS usuario_id,
                u.nombre_usuario,
                u.nombre_completo,
                u.foto_perfil
            FROM publicaciones p
            INNER JOIN usuarios u
                ON p.usuario_id = u.id
            ORDER BY p.fecha_creacion DESC;
        `;

        const { rows } = await pool.query(query);

        return rows;
    }
}

module.exports = new PostRepository();