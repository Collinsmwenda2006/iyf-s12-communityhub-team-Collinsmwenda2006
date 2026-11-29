const express = require('express');
const users = require('../controllers/usersController');
const { validateUser } = require('../middleware/validate');

const router = express.Router();

router.get('/', users.getAllUsers);
router.get('/:id', users.getUserById);
router.post('/', validateUser, users.createUser);

module.exports = router;
