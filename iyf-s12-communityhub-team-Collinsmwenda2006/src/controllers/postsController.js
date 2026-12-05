const store = require('../data/store');
const Comment = require('../models/Comment');
const findPost = require('../utils/findPost');

const MAX_LIMIT = 100;

// Turns a query value into a positive whole number, or uses the fallback.
const toPositiveInt = (value, fallback) => {
    const number = Number(value);
    return Number.isInteger(number) && number > 0 ? number : fallback;
};

// GET /api/posts?author=&search=&sort=newest|oldest|popular&page=&limit=
const getAllPosts = (req, res) => {
    const { author, search, sort } = req.query;
    let result = [...store.posts]; // copy, so sorting never changes the store

    // typeof checks guard against ?author=a&author=b, which arrives as an array
    if (typeof author === 'string') {
        result = result.filter((p) => p.author.toLowerCase().includes(author.toLowerCase()));
    }

    if (typeof search === 'string') {
        result = result.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    }

    if (sort === 'newest') {
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === 'oldest') {
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === 'popular') {
        result.sort((a, b) => b.likes - a.likes);
    }

    const page = toPositiveInt(req.query.page, 1);
    const limit = Math.min(toPositiveInt(req.query.limit, 10), MAX_LIMIT);
    const start = (page - 1) * limit;

    // The body stays a plain array; paging details go in headers.
    res.set({ 'X-Total-Count': result.length, 'X-Page': page, 'X-Limit': limit });
    res.json(result.slice(start, start + limit));
};

const getPostById = (req, res) => {
    res.json(findPost(req.params.id));
};

const createPost = (req, res) => {
    const { title, content, author } = req.body;

    const newPost = {
        id: store.nextPostId++,
        title: title.trim(),
        content: content.trim(),
        author: author.trim(),
        createdAt: new Date().toISOString(),
        likes: 0
    };

    store.posts.push(newPost);
    res.status(201).json(newPost);
};

const updatePost = (req, res) => {
    const post = findPost(req.params.id);
    const { title, content } = req.body;

    if (title !== undefined) post.title = title.trim();
    if (content !== undefined) post.content = content.trim();
    post.updatedAt = new Date().toISOString();

    res.json(post);
};

const deletePost = async (req, res) => {
    const post = findPost(req.params.id);

    await Comment.deleteMany({ postId: post.id });
    store.posts.splice(store.posts.indexOf(post), 1);

    res.status(204).send();
};

const likePost = (req, res) => {
    const post = findPost(req.params.id);
    post.likes++;
    res.json(post);
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost
};
