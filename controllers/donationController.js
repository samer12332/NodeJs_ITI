const donationService = require("../services/donationService");
const ApiError = require("../utils/ApiError");
const Donation = require("../models/Donation");
const emailService = require("../services/emailService");

async function createDonation(req, res, next) {
    try {
        const { amount } = req.body;

        const donation = await donationService.createDonation(
            amount,
            req.user._id,
        );

        const paymentSession = await donationService.createPaymentLink(
            donation,
            req.user,
        );

        const sessionData = paymentSession.data || paymentSession;

        const updatedDonation = await donationService.updateDonation(
            donation._id,
            {
                providerSessionId: sessionData._id,
                link: sessionData.sessionUrl,
            },
        );

        res.status(200).json({
            message: "Donation payment link created successfully",
            data: updatedDonation,
        });
    } catch (error) {
        next(error);
    }
}

async function handleWebhook(req, res, next) {
    try {
        const { data } = req.body;

        if (!data) {
            return next(new ApiError("Webhook data is required", 400));
        }

        const donationId = data.merchantOrderId;
        const kashierStatus = data.status;

        if (!donationId) {
            return next(new ApiError("merchantOrderId is required", 400));
        }

        const newStatus = kashierStatus === "SUCCESS" ? "completed" : "failed";

        const existingDonation = await Donation.findById(donationId).populate(
            "user",
            "name email",
        );

        if (!existingDonation) {
            return next(new ApiError("Donation not found", 404));
        }

        const previousStatus = existingDonation.status;

        existingDonation.status = newStatus;
        await existingDonation.save();

        if (newStatus === "completed" && previousStatus === "pending") {
            await emailService.sendEmail(
                "donationSuccess",
                {
                    name: existingDonation.user.name,
                    amount: existingDonation.amount,
                    donationId: existingDonation._id.toString(),
                },
                existingDonation.user.email,
                "Thank you for your donation!",
            );
        }

        res.status(200).json({
            message: "Webhook handled successfully",
            data: {
                donationId,
                status: newStatus,
            },
        });
    } catch (error) {
        next(error);
    }
}

async function listMyDonations(req, res, next) {
    try {
        const donations = await donationService.listMyDonations(req.user._id);

        res.status(200).json({
            status: "success",
            data: donations,
        });
    } catch (error) {
        next(error);
    }
}

async function listAllDonations(req, res, next) {
    try {
        const donations = await donationService.listAllDonations();

        res.status(200).json({
            status: "success",
            data: donations,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createDonation,
    handleWebhook,
    listMyDonations,
    listAllDonations,
};
