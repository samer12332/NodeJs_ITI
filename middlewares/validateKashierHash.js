const crypto = require("crypto");
const _ = require("underscore");
const queryString = require("query-string");

const ApiError = require("../utils/ApiError");

function validateKashierHash(req, res, next) {
    const { data } = req.body;

    if (!data) {
        return next(new ApiError("Webhook data is required", 400));
    }

    const receivedSignature = req.headers["x-kashier-signature"];

    if (!receivedSignature) {
        return next(new ApiError("Kashier signature is required", 401));
    }

    if (!Array.isArray(data.signatureKeys)) {
        return next(new ApiError("signatureKeys must be an array", 400));
    }

    const sortedSignatureKeys = [...data.signatureKeys].sort();

    const pickedData = _.pick(data, sortedSignatureKeys);

    const payload = queryString.stringify(pickedData);

    const generatedSignature = crypto
        .createHmac("sha256", process.env.KASHIER_API_KEY)
        .update(payload)
        .digest("hex");

    if (generatedSignature !== receivedSignature) {
        return next(new ApiError("Invalid signature", 401));
    }

    next();
}

module.exports = validateKashierHash;
