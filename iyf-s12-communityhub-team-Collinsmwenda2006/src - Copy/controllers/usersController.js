const store = require('../data/store');
const ApiError = require('../utils/ApiError');

const getAllUsers = (req, res) => {
    res.json(store.users);
};

const getUserById = (req, res) => {
    const user = store.users.find((u) => u.id === Number(req.params.id));
    if (!user) throw new ApiError('User not found', 404);
    res.json(user);
};

const createUser = (req, res) => {
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();

    if (store.users.some((u) => u.email === email)) {
        throw new ApiError('Email is already registered', 409);
    }

    const user = { id: store.nextUserId++, name, email };
    store.users.push(user);
    res.status(201).json(user);
};

module.exports = { getAllUsers, getUserById, createUser };
