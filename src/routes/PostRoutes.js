const express = require('express')

const createPostRoutes = (container) => {
    const router = express.Router()
    const postController = container.resolve('postController')
    const authMiddleware = container.resolve('authMiddleware')

    router.post('/create', authMiddleware, (req, res) => postController.createPost(req, res))
    router.get('/', authMiddleware, (req, res) => {
        console.log("it works")
    })

    return router
}

module.exports = createPostRoutes