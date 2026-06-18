class PostService {
    constructor(postRepository, config) {
        this.postRepository = postRepository
        this.config = config
    }

    async createPost(postData) {
        const post = await this.postRepository.create(postData)

        // fetch populated post (author) after create to match updated model shape
        const populated = await this.postRepository.findById(post._id)

        return {
            post: populated ? populated.toObject() : post.toObject()
        }
    }

    // added to support controller listing with pagination / filters
    async getAllPost(options = {}) {
        const posts = await this.postRepository.findAll(options)
        return posts.map(p => (typeof p.toObject === 'function' ? p.toObject() : p))
    }
}

module.exports = PostService