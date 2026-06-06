const postsService = require("../services/postsService");
const ApiError = require("../utils/ApiError");

async function createPost(req, res, next) {
    try {
        const post = req.body;

        const createdPost = await postsService.createPost(post);

        res.status(201).json({
            message: "Post created successfully",
            data: createdPost,
        });
    } catch (error) {
        next(error);
    }
}

async function getPosts(req, res, next) {
    try {
        const posts = await postsService.getPosts();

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

        const post = await postsService.getPostById(id);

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

        const updatedPost = await postsService.updatePostById(id, updatedData);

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

        const deletedPost = await postsService.deletePostById(id);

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
