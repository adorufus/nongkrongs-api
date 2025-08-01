class PostRepository {
    constructor(Post) {
        this.Post = Post
    }

    async create(postData) {
        const post = new this.Post(postData)
        return await post.save();
    }

    async findAllByUser(userId) {
        return await this.Post.find({
            userId: userId
        })
    }

    async findById(id) {
        return await this.Post.findById(id)
    }

    async findAll(options = {}) {
        const { page = 1, limit = 10 } = options
        const skip = (page - 1) * limit

        return await this.Post.find()
            .skip(skip)
            .limit(limit)

    }

    async update(id, updateData) {
        return await this.Post.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });
    }

    async delete(id) {
        return await this.Post.findByIdAndDelete(id);
    }
}

module.exports = PostRepository