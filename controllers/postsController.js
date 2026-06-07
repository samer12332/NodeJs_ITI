const postsService = require("../services/postsService");
const ApiError = require("../utils/ApiError");

async function createPost(req, res, next) {
    try {
        const post = {
            ...req.body,
            userId: req.user._id,
        };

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

        const postsWithOwnershipFlag = posts.map((post) => {
            const postObject = post.toObject();

            const postOwnerId = post.userId._id
                ? post.userId._id.toString()
                : post.userId.toString();

            return {
                ...postObject,
                isMine: postOwnerId === req.user._id.toString(),
            };
        });

        res.status(200).json({
            message: "Posts retrieved successfully",
            data: postsWithOwnershipFlag,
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

        const postObject = post.toObject();

        const postOwnerId = post.userId._id
            ? post.userId._id.toString()
            : post.userId.toString();

        res.status(200).json({
            message: "Post retrieved successfully",
            data: {
                ...postObject,
                isMine: postOwnerId === req.user._id.toString(),
            },
        });
    } catch (error) {
        next(error);
    }
}

async function updatePostById(req, res, next) {
    try {
        const { id } = req.params;

        const post = await postsService.getPostById(id);

        if (!post) {
            return next(new ApiError("Post not found", 404));
        }

        const postOwnerId = post.userId._id
            ? post.userId._id.toString()
            : post.userId.toString();

        if (postOwnerId !== req.user._id.toString()) {
            return next(
                new ApiError("You can only update your own posts", 403),
            );
        }

        const updatedPost = await postsService.updatePostById(id, req.body);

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

        const post = await postsService.getPostById(id);

        if (!post) {
            return next(new ApiError("Post not found", 404));
        }

        const postOwnerId = post.userId._id
            ? post.userId._id.toString()
            : post.userId.toString();

        if (postOwnerId !== req.user._id.toString()) {
            return next(
                new ApiError("You can only delete your own posts", 403),
            );
        }

        const deletedPost = await postsService.deletePostById(id);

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
