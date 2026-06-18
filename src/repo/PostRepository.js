class PostRepository {
    constructor(Post) {
        this.Post = Post
    }

    async create(postData) {
        const post = new this.Post(postData)
        return await post.save();
    }

    async findAllByUser(userId) {
        // model now uses `author` ref
        return await this.Post.find({
            author: userId
        }).populate('author', '-password -email');
    }

    async findById(id) {
        return await this.Post.findById(id)
            .populate('author', '-password -email');
    }

    async findAll(options = {}) {
        const {
            page = 1,
            limit = 10,
            author,      // allow filtering by author
            sort = '-createdAt' // default newest first
        } = options
        const skip = (page - 1) * limit

        const filter = {}
        if (author) filter.author = author

        return await this.Post.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .populate('author', '-password -email')

    }

    async update(id, updateData) {
        return await this.Post.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        }).populate('author', '-password -email');
    }

    async delete(id) {
        return await this.Post.findByIdAndDelete(id);
    }
}

module.exports = PostRepository