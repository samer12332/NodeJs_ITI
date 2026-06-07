const ApiError = require("../utils/ApiError");

function restrictTo(...allowedRoles) {
    return function (req, res, next) {
        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new ApiError(
                    "You do not have permission to perform this action",
                    403,
                ),
            );
        }

        next();
    };
}

module.exports = restrictTo;
