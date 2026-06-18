const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    title: {
        type: String,
    },
    content: {
        type: String,
        required: [true, "At least write a content"]
    },
    media: [
        {
            url: String,
            type: {
                type: String,
                enum: ["image", "video"],
                default: "image"
            }
        }
    ],
    likesCount: {
        type: Number,
        default: 0
    },
    commentsCount: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
})

postSchema.index({createdAt: -1})

module.exports = mongoose.model('Post', postSchema)