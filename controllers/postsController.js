const postService = require("../services/postsService");
const ApiError = require("../utils/ApiError");

async function createPost(req, res, next) {
    try {
        const post = req.body;
        const newPost = await postService.createPost(post);

        res.status(201).json({
            message: "Post created successfully",
            data: newPost,
        });
    } catch (error) {
        next(error);
    }
}

async function getPosts(req, res, next) {
    try {
        const posts = await postService.getPosts();
        res.status(200).json({
            message: "Posts retrieved successfully",
            data: posts,
        });
    } catch (error) {
        next(error);
    }
}

async function getPostById(req, res, next) {
    try {
        const { id } = req.params;
        const post = await postService.getPostById(id);
        if (!post) {
            return next(new ApiError("Post not found", 404));
        }
        res.status(200).json({
            message: "Post retrieved successfully",
            data: post,
        });
    } catch (error) {
        next(error);
    }
}

async function updatePostById(req, res, next) {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const updatedPost = await postService.updatePostById(id, updatedData);
        if (!updatedPost) {
            return next(new ApiError("Post not found", 404));
        }
        res.status(200).json({
            message: "Post updated successfully",
            data: updatedPost,
        });
    } catch (error) {
        next(error);
    }
}

async function deletePostById(req, res, next) {
    try {
        const { id } = req.params;
        const deletedPost = await postService.deletePostById(id);
        if (!deletedPost) {
            return next(new ApiError("Post not found", 404));
        }
        res.status(200).json({
            message: "Post deleted successfully",
            data: deletedPost,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createPost,
    getPosts,
    getPostById,
    updatePostById,
    deletePostById,
};
