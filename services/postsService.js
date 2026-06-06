const Post = require("../models/Post");

async function createPost(postData) {
    const post = await Post.create(postData);
    return post;
}

async function getPosts() {
    const posts = await Post.find().populate("userId", "name email role");
    return posts;
}

async function getPostById(id) {
    const post = await Post.findById(id).populate("userId", "name email role");
    return post;
}

async function updatePostById(id, updatedData) {
    const { userId, ...safeUpdatedData } = updatedData;

    const post = await Post.findByIdAndUpdate(id, safeUpdatedData, {
        new: true,
        runValidators: true,
    }).populate("userId", "name email role");

    return post;
}

async function deletePostById(id) {
    const post = await Post.findByIdAndDelete(id);
    return post;
}

module.exports = {
    createPost,
    getPosts,
    getPostById,
    updatePostById,
    deletePostById,
};
