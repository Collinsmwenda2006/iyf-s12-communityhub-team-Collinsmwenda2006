const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const findPost = require('../utils/findPost');
const ApiError = require('../utils/ApiError');

const serializeComment = (comment) => ({
    id: comment._id.toString(),
    postId: comment.postId,
    author: comment.author,
    text: comment.text,
    createdAt: comment.createdAt.toISOString(),
});

const getComments = async (req, res) => {
    const post = findPost(req.params.id);
    const comments = await Comment.find({ postId: post.id }).sort({ createdAt: 1 });
    res.json(comments.map(serializeComment));
};

const addComment = async (req, res) => {
    const post = findPost(req.params.id);
    const { author, text } = req.body;

    const comment = await Comment.create({
        postId: post.id,
        author: author.trim(),
        text: text.trim(),
    });

    res.status(201).json(serializeComment(comment));
};

const deleteComment = async (req, res) => {
    const post = findPost(req.params.id);
    if (!mongoose.isValidObjectId(req.params.commentId)) {
        throw new ApiError('Comment not found', 404);
    }

    const comment = await Comment.findOneAndDelete({
        _id: req.params.commentId,
        postId: post.id,
    });
    if (!comment) throw new ApiError('Comment not found', 404);
    res.status(204).send();
};

module.exports = { getComments, addComment, deleteComment };
