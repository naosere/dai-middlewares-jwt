const service = require("../services/postService");

class PostController {

    async getAll(req, res) {

        try {

            const publicaciones = await service.getAll();

            res.status(200).json(publicaciones);

        } catch (error) {

    console.error("ERROR:");

    console.error(error);

    res.status(500).json({
        mensaje: error.message
    });

}

    }

}

module.exports = new PostController();