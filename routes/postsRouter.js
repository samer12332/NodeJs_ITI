const express = require("express");

const postsController = require("../controllers/postsController");
const {
    validateCreatePost,
    validateUpdatePost,
} = require("../middlewares/validatePost");

const router = express.Router();

router.post("/", validateCreatePost, postsController.createPost);
router.get("/", postsController.getPosts);
router.get("/:id", postsController.getPostById);
router.put("/:id", validateUpdatePost, postsController.updatePostById);
router.delete("/:id", postsController.deletePostById);

module.exports = router;
