const usersService = require("../services/usersService");
const ApiError = require("../utils/ApiError");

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
    createUser,
    readUsers,
    getUserById,
    updateUser,
    deleteUser,
};
