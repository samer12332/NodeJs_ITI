function globalErrorHandler(err, req, res, next) {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Something went wrong";

    // Mongoose ValidationError
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map((error) => error.message)
            .join(", ");
    }

    // Mongoose CastError
    if (err.name === "CastError") {
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    // MongoDB DuplicateKeyError
    if (err.code === 11000) {
        statusCode = 400;

        const duplicatedField = Object.keys(err.keyValue)[0];
        const duplicatedValue = err.keyValue[duplicatedField];

        message = `${duplicatedField} "${duplicatedValue}" already exists`;
    }

    // JWT invalid token
    if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token. Please login again";
    }

    // JWT expired token
    if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Your token has expired. Please login again";
    }

    res.status(statusCode).json({
        message,
    });
}

module.exports = globalErrorHandler;
