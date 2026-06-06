const User = require("../models/User");

async function createUser(userData) {
    const user = await User.create(userData);
    return user;
}

async function getUsers() {
    const users = await User.find();
    return users;
}

async function getUserById(id) {
    const user = await User.findById(id);
    return user;
}

async function updateUser(id, updatedData) {
    const user = await User.findByIdAndUpdate(id, updatedData, {
        new: true,
        runValidators: true,
    });

    return user;
}

async function deleteUser(id) {
    const user = await User.findByIdAndDelete(id);
    return user;
}

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
};
