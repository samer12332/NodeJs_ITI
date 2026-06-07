const { body, param, validationResult } = require("express-validator");

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);

        return res.status(400).json({
            message: "Validation failed",
            errors: errorMessages,
        });
    }

    next();
}

const validateSignup = [
    body("name")
        .notEmpty()
        .withMessage("name is required")
        .isString()
        .withMessage("name must be a string")
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage("name must be between 2 and 50 characters"),

    body("username")
        .notEmpty()
        .withMessage("username is required")
        .isString()
        .withMessage("username must be a string")
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage("username must be between 3 and 30 characters"),

    body("email")
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("email must be valid")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("password is required")
        .isString()
        .withMessage("password must be a string")
        .isLength({ min: 6 })
        .withMessage("password must be at least 6 characters"),

    body("passwordConfirm")
        .notEmpty()
        .withMessage("passwordConfirm is required")
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("passwordConfirm must match password");
            }

            return true;
        }),

    body("role")
        .optional()
        .isIn(["user", "admin"])
        .withMessage("role must be either user or admin"),

    handleValidationErrors,
];

const validateLogin = [
    body("email")
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("email must be valid")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("password is required")
        .isString()
        .withMessage("password must be a string"),

    handleValidationErrors,
];

const validateUpdateUser = [
    param("id")
        .isMongoId()
        .withMessage("user id must be a valid MongoDB ObjectId"),

    body().custom((value) => {
        const allowedFields = ["name", "username", "email", "password", "role"];

        const hasAtLeastOneAllowedField = allowedFields.some(
            (field) => value[field] !== undefined,
        );

        if (!hasAtLeastOneAllowedField) {
            throw new Error(
                "At least one field is required to update the user",
            );
        }

        return true;
    }),

    body("name")
        .optional()
        .isString()
        .withMessage("name must be a string")
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage("name must be between 2 and 50 characters"),

    body("username")
        .optional()
        .isString()
        .withMessage("username must be a string")
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage("username must be between 3 and 30 characters"),

    body("email")
        .optional()
        .isEmail()
        .withMessage("email must be valid")
        .normalizeEmail(),

    body("password")
        .optional()
        .isString()
        .withMessage("password must be a string")
        .isLength({ min: 6 })
        .withMessage("password must be at least 6 characters"),

    body("role")
        .optional()
        .isIn(["user", "admin"])
        .withMessage("role must be either user or admin"),

    handleValidationErrors,
];

const validateUserId = [
    param("id")
        .isMongoId()
        .withMessage("user id must be a valid MongoDB ObjectId"),

    handleValidationErrors,
];

module.exports = {
    validateSignup,
    validateLogin,
    validateUpdateUser,
    validateUserId,
};
