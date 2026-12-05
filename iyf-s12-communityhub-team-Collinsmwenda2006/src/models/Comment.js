const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
    {
        postId: {
            type: Number,
            required: [true, 'Post ID is required'],
            min: [1, 'Post ID must be positive'],
            index: true,
        },
        author: {
            type: String,
            required: [true, 'Author is required'],
            trim: true,
            minlength: [1, 'Author is required'],
        },
        text: {
            type: String,
            required: [true, 'Comment text is required'],
            trim: true,
            minlength: [1, 'Comment text is required'],
            maxlength: [2000, 'Comment text must be at most 2000 characters'],
        },
    },
    { timestamps: true }
);

commentSchema.index({ postId: 1, createdAt: 1 });

module.exports = mongoose.models.Comment || mongoose.model('Comment', commentSchema);
