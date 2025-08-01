class PostService {
    constructor(postRepository, config) {
        this.postRepository = postRepository
        this.config = config
    }

    async createPost(postData) {
        const post = await this.postRepository.create(postData)

        return {
            post: post.toObject()
        }
    }
}

module.exports = PostService