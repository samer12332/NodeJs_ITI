const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        amount: {
            type: Number,
            required: [true, "Amount is required"],
            min: [10, "Amount must be at least 10"],
        },

        status: {
            type: String,
            enum: {
                values: ["pending", "completed", "failed"],
                message: "Status must be pending, completed, or failed",
            },
            default: "pending",
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User is required"],
        },

        providerSessionId: {
            type: String,
        },

        link: {
            type: String,
        },
    },
    {
        timestamps: true,
    },
);

const Donation =
    mongoose.models.Donation || mongoose.model("Donation", donationSchema);

module.exports = Donation;
