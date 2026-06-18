const Joi = require('joi');

class PostController {

    constructor(postService) {
        this.postService = postService
    }

    async createPost(req, res) {
        try {

            const mediaItem = Joi.object({
                url: Joi.string().uri().required(),
                type: Joi.string().valid('image', 'video').default('image')
            })

            const schema = Joi.object({
                title: Joi.string().allow('', null),
                content: Joi.string().required(),
                media: Joi.array().items(mediaItem)
            })

            const { error, value } = schema.validate(req.body)

            if (error) {
                return res.status(400).json({ error: error.details[0].message })
            }

            const payload = { ...value }

            // prefer authenticated user as author when available
            if (req.user && req.user.id) {
                payload.author = req.user.id
            }

            // if no authenticated user, require author in payload (Post model requires it)
            if (!payload.author) {
                return res.status(400).json({ error: "author is required" })
            }

            const result = await this.postService.createPost(payload)
            res.status(201).json(result)

        } catch (err) {
            return res.status(400).json({
                status: "failure",
                message: "failed to create post"
            })
        }
    }

    async getAllPost(req, res) {
        try {

            const options = {
                page: parseInt(req.query.page) || 1,
                limit: parseInt(req.query.limit) || 10,
                author: req.query.author, // optional filter
                sort: req.query.sort || '-createdAt'
            }

            const posts = await this.postService.getAllPost(options)
            res.json({
                status: "success",
                message: "fetched all posts",
                data: posts
            })

        } catch (err) {
            return res.status(400).json({
                satus: "failure",
                message: "failed to fetch all posts"
            })
        }
    }

}

module.exports = PostController