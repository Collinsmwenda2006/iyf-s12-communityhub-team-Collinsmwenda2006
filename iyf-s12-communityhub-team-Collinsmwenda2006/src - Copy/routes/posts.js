const express = require('express');
const posts = require('../controllers/postsController');
const comments = require('../controllers/commentsController');
const { validatePost, validatePostUpdate, validateComment } = require('../middleware/validate');

const router = express.Router();

router.get('/', posts.getAllPosts);
router.get('/:id', posts.getPostById);
router.post('/', validatePost, posts.createPost);
router.put('/:id', validatePostUpdate, posts.updatePost);
router.delete('/:id', posts.deletePost);
router.patch('/:id/like', posts.likePost);

router.get('/:id/comments', comments.getComments);
router.post('/:id/comments', validateComment, comments.addComment);
router.delete('/:id/comments/:commentId', comments.deleteComment);

module.exports = router;
