const jwt = require("jsonwebtoken");
const { promisify } = require("util");

const signToken = promisify(jwt.sign);

async function generateToken(payload) {
    const token = await signToken(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return token;
}

module.exports = generateToken;
