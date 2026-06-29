const repository = require("../repositories/postRepository");

class PostService {

    async getAll() {
        return await repository.getAll();
    }

}

module.exports = new PostService();