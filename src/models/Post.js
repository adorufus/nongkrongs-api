const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    content: {
        type: String,
        required: [true, "At least write a content"]
    },

}, {
    timestamps: true
})

module.exports = mongoose.model('Post', postSchema)