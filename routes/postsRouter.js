const express = require("express");

const postsController = require("../controllers/postsController");
const auth = require("../middlewares/auth");

const {
    validateCreatePost,
    validateUpdatePost,
    validatePostId,
} = require("../middlewares/validatePost");

const router = express.Router();

router.use(auth);

router.post("/", validateCreatePost, postsController.createPost);

router.get("/", postsController.getPosts);

router.get("/:id", validatePostId, postsController.getPostById);

router.put("/:id", validateUpdatePost, postsController.updatePostById);

router.delete("/:id", validatePostId, postsController.deletePostById);

module.exports = router;
