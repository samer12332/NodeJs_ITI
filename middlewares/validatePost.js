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

const validateCreatePost = [
    body("title")
        .notEmpty()
        .withMessage("title is required")
        .isString()
        .withMessage("title must be a string")
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage("title must be between 3 and 100 characters"),

    body("content")
        .notEmpty()
        .withMessage("content is required")
        .isString()
        .withMessage("content must be a string")
        .trim()
        .isLength({ min: 10 })
        .withMessage("content must be at least 10 characters"),

    body("userId")
        .notEmpty()
        .withMessage("userId is required")
        .isMongoId()
        .withMessage("userId must be a valid MongoDB ObjectId"),

    handleValidationErrors,
];

const validateUpdatePost = [
    param("id")
        .isMongoId()
        .withMessage("post id must be a valid MongoDB ObjectId"),

    body().custom((value) => {
        const allowedFields = ["title", "content"];

        const hasAtLeastOneAllowedField = allowedFields.some(
            (field) => value[field] !== undefined,
        );

        if (!hasAtLeastOneAllowedField) {
            throw new Error(
                "At least one field is required to update the post",
            );
        }

        return true;
    }),

    body("title")
        .optional()
        .isString()
        .withMessage("title must be a string")
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage("title must be between 3 and 100 characters"),

    body("content")
        .optional()
        .isString()
        .withMessage("content must be a string")
        .trim()
        .isLength({ min: 10 })
        .withMessage("content must be at least 10 characters"),

    handleValidationErrors,
];

const validatePostId = [
    param("id")
        .isMongoId()
        .withMessage("post id must be a valid MongoDB ObjectId"),

    handleValidationErrors,
];

module.exports = {
    validateCreatePost,
    validateUpdatePost,
    validatePostId,
};
