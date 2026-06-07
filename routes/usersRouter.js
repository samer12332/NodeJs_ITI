const express = require("express");

const usersController = require("../controllers/usersController");
const auth = require("../middlewares/auth");
const restrictTo = require("../middlewares/restrictTo");

const {
    validateSignup,
    validateLogin,
    validateUpdateUser,
    validateUserId,
} = require("../middlewares/validateUser");

const router = express.Router();

router.post("/signup", validateSignup, usersController.signup);

router.post("/login", validateLogin, usersController.login);

// Old create user route removed/replaced by signup
// router.post("/", validateCreateUser, usersController.createUser);

router.get("/", auth, restrictTo("admin"), usersController.readUsers);

router.get("/:id", auth, validateUserId, usersController.getUserById);

router.put("/:id", auth, validateUpdateUser, usersController.updateUser);

router.delete("/:id", auth, validateUserId, usersController.deleteUser);

module.exports = router;
