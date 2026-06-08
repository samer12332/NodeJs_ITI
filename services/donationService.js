const axios = require("axios");

const Donation = require("../models/Donation");

async function createDonation(amount, userId) {
    const donation = await Donation.create({
        amount,
        user: userId,
        status: "pending",
    });

    return donation;
}

async function updateDonation(id, data) {
    const donation = await Donation.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    });

    return donation;
}

async function createPaymentLink(donation, user) {
    try {
        console.log("KASHIER_REDIRECT_URL:", process.env.KASHIER_REDIRECT_URL);
        console.log("KASHIER_WEBHOOK_URL:", process.env.KASHIER_WEBHOOK_URL);

        const response = await axios.post(
            "https://test-api.kashier.io/v3/payment/sessions",
            {
                paymentType: "professional",
                merchantId: process.env.KASHIER_MERCHANT_ID,

                amount: donation.amount.toString(),
                currency: "EGP",

                order: donation._id.toString(),

                description: "Donation payment",

                customer: {
                    name: user.name,
                    email: user.email,
                    reference: user._id.toString(),
                },

                allowedMethods: "card,wallet",

                redirectMethod: "get",

                merchantRedirect: process.env.KASHIER_REDIRECT_URL,

                type: "external",

                display: "en",

                manualCapture: false,

                saveCard: "optional",

                enable3DS: true,

                serverWebhook: process.env.KASHIER_WEBHOOK_URL,
            },
            {
                headers: {
                    Authorization: process.env.KASHIER_SECRET_KEY,
                    "api-key": process.env.KASHIER_API_KEY,
                    "Content-Type": "application/json",
                },
            },
        );

        console.log("Kashier response:", response.data);

        return response.data;
    } catch (error) {
        console.log("Kashier error status:", error.response?.status);
        console.log("Kashier error data:", error.response?.data);
        console.log("Kashier request body error:", error.message);

        throw error;
    }
}

async function listMyDonations(userId) {
    const donations = await Donation.find({ user: userId }).sort({
        createdAt: -1,
    });

    return donations;
}

async function listAllDonations() {
    const donations = await Donation.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });

    return donations;
}

module.exports = {
    createDonation,
    updateDonation,
    createPaymentLink,
    listMyDonations,
    listAllDonations,
};
