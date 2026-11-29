const store = require('../data/store');
const findPost = require('../utils/findPost');
const ApiError = require('../utils/ApiError');

const getComments = (req, res) => {
    const post = findPost(req.params.id);
    res.json(store.comments.filter((c) => c.postId === post.id));
};

const addComment = (req, res) => {
    const post = findPost(req.params.id);
    const { author, text } = req.body;

    const comment = {
        id: store.nextCommentId++,
        postId: post.id,
        author: author.trim(),
        text: text.trim(),
        createdAt: new Date().toISOString()
    };

    store.comments.push(comment);
    res.status(201).json(comment);
};

const deleteComment = (req, res) => {
    const post = findPost(req.params.id);
    const index = store.comments.findIndex(
        (c) => c.id === Number(req.params.commentId) && c.postId === post.id
    );

    if (index === -1) throw new ApiError('Comment not found', 404);

    store.comments.splice(index, 1);
    res.status(204).send();
};

module.exports = { getComments, addComment, deleteComment };
