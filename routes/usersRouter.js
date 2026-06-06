const express = require("express");

const usersController = require("../controllers/usersController");
const {
    validateCreateUser,
    validateUpdateUser,
    validateUserId,
} = require("../middlewares/validateUser");

const router = express.Router();

router.post("/", validateCreateUser, usersController.createUser);

router.get("/", usersController.readUsers);

router.get("/:id", validateUserId, usersController.getUserById);

router.put("/:id", validateUpdateUser, usersController.updateUser);

router.delete("/:id", validateUserId, usersController.deleteUser);

module.exports = router;
