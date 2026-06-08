const usersService = require("../services/usersService");
const ApiError = require("../utils/ApiError");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const emailService = require("../services/emailService");

async function signup(req, res, next) {
    try {
        const { name, username, email, password, passwordConfirm, role } =
            req.body;

        const user = await User.create({
            name,
            username,
            email,
            password,
            role,
        });

        await emailService.sendEmail(
            "welcome",
            { name: user.name },
            user.email,
            "Welcome to Our Platform!",
        );

        const token = await generateToken({
            id: user._id,
            role: user.role,
        });

        res.status(201).json({
            message: "User signed up successfully",
            token,
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return next(new ApiError("Invalid email or password", 401));
        }

        const isPasswordCorrect = await user.comparePassword(
            password,
            user.password,
        );

        if (!isPasswordCorrect) {
            return next(new ApiError("Invalid email or password", 401));
        }

        const token = await generateToken({
            id: user._id,
            role: user.role,
        });

        user.password = undefined;

        res.status(200).json({
            message: "User logged in successfully",
            token,
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

async function createUser(req, res, next) {
    try {
        const user = req.body;

        const createdUser = await usersService.createUser(user);

        res.status(201).json({
            message: "User created successfully",
            data: createdUser,
        });
    } catch (error) {
        next(error);
    }
}

async function readUsers(req, res, next) {
    try {
        const users = await usersService.getUsers();

        res.status(200).json({
            message: "Users retrieved successfully",
            data: users,
        });
    } catch (error) {
        next(error);
    }
}

async function getUserById(req, res, next) {
    try {
        const { id } = req.params;

        const user = await usersService.getUserById(id);

        if (!user) {
            return next(new ApiError("User not found", 404));
        }

        res.status(200).json({
            message: "User retrieved successfully",
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

async function updateUser(req, res, next) {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const updatedUser = await usersService.updateUser(id, updatedData);

        if (!updatedUser) {
            return next(new ApiError("User not found", 404));
        }

        res.status(200).json({
            message: "User updated successfully",
            data: updatedUser,
        });
    } catch (error) {
        next(error);
    }
}

async function deleteUser(req, res, next) {
    try {
        const { id } = req.params;

        const deletedUser = await usersService.deleteUser(id);

        if (!deletedUser) {
            return next(new ApiError("User not found", 404));
        }

        res.status(200).json({
            message: "User deleted successfully",
            data: deletedUser,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    signup,
    login,
    createUser,
    readUsers,
    getUserById,
    updateUser,
    deleteUser,
};
