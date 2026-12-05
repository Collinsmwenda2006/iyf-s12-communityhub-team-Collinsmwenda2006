const mongoose = require('mongoose');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

const serializeUser = (user) => ({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
});

const getAllUsers = async (req, res) => {
    const users = await User.find().sort({ createdAt: 1 });
    res.json(users.map(serializeUser));
};

const getUserById = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        throw new ApiError('Invalid user ID', 400);
    }

    const user = await User.findById(req.params.id);
    if (!user) throw new ApiError('User not found', 404);
    res.json(serializeUser(user));
};

const createUser = async (req, res) => {
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();

    try {
        const user = await User.create({ name, email });
        res.status(201).json(serializeUser(user));
    } catch (error) {
        if (error.code === 11000) {
            throw new ApiError('Email is already registered', 409);
        }
        throw error;
    }
};

module.exports = { getAllUsers, getUserById, createUser };
