const store = require('../data/store');
const ApiError = require('./ApiError');

// Returns the post, or throws a 404 that the error handler turns into JSON.
const findPost = (id) => {
    const post = store.posts.find((p) => p.id === Number(id));
    if (!post) throw new ApiError('Post not found', 404);
    return post;
};

module.exports = findPost;
