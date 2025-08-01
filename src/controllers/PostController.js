const Joi = require('joi');

class PostController {

    constructor(postService) {
        this.postService = postService
    }

    async createPost(req, res) {
        try {

            const schema = Joi.object({
                title: Joi.string(),
                content: Joi.string().required()
            })

            const {error, value} = schema.validate(req.body)

            if(error) {
                return res.status(400).json({error: error.details[0].message})
            }

            const result = await this.postService.createPost(value)
            res.status(201).json(result)

        } catch (err) {
            return res.status(400).json({
                status: "failure",
                message: "failed to create post"
            })
        } 
    }

}

module.exports = PostController