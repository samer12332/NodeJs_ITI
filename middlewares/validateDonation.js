const { body, validationResult } = require("express-validator");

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

const validateCreateDonation = [
    body("amount")
        .notEmpty()
        .withMessage("amount is required")
        .isNumeric()
        .withMessage("amount must be a number")
        .custom((value) => {
            if (Number(value) < 10) {
                throw new Error("amount must be at least 10");
            }

            return true;
        }),

    body().custom((value) => {
        const allowedFields = ["amount"];

        const unknownFields = Object.keys(value).filter(
            (field) => !allowedFields.includes(field),
        );

        if (unknownFields.length > 0) {
            throw new Error(
                `Unknown fields are not allowed: ${unknownFields.join(", ")}`,
            );
        }

        return true;
    }),

    handleValidationErrors,
];

module.exports = {
    validateCreateDonation,
};
