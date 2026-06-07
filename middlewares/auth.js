const jwt = require("jsonwebtoken");
const { promisify } = require("util");

const User = require("../models/User");
const ApiError = require("../utils/ApiError");

const verifyToken = promisify(jwt.verify);

async function auth(req, res, next) {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return next(new ApiError("You are not logged in", 401));
        }

        const decoded = await verifyToken(token, process.env.JWT_SECRET);

        const currentUser = await User.findById(decoded.id);

        if (!currentUser) {
            return next(
                new ApiError(
                    "The user belonging to this token no longer exists",
                    401,
                ),
            );
        }

        req.user = currentUser;

        next();
    } catch (error) {
        next(error);
    }
}

module.exports = auth;
