const { body, validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);
        return res.status(400).json({
            message: "Validation failed",
            status: "fail",
            errors: errorMessages,
        });
    }

    next();
}

const validateCreatePost = [
    body("title")
        .notEmpty()
        .withMessage("Title is required")
        .isString()
        .withMessage("Title must be a string")
        .trim(),

    body("content")
        .notEmpty()
        .withMessage("Content is required")
        .isString()
        .withMessage("Content must be a string")
        .trim(),

    body("author")
        .notEmpty()
        .withMessage("Author is required")
        .isString()
        .withMessage("Author must be a string")
        .trim(),

    handleValidationErrors,
];

const validateUpdatePost = [
    body().custom((value) => {
        const allowedFields = ["title", "content", "author"];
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
        .withMessage("Title must be a string")
        .trim(),

    body("content")
        .optional()
        .isString()
        .withMessage("Content must be a string")
        .trim(),

    body("author")
        .optional()
        .isString()
        .withMessage("Author must be a string")
        .trim(),

    handleValidationErrors,
];

module.exports = {
    validateCreatePost,
    validateUpdatePost,
};
