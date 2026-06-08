const express = require("express");

const donationController = require("../controllers/donationController");
const auth = require("../middlewares/auth");
const restrictTo = require("../middlewares/restrictTo");
const validateKashierHash = require("../middlewares/validateKashierHash");

const { validateCreateDonation } = require("../middlewares/validateDonation");

const router = express.Router();

router.get(
    "/all",
    auth,
    restrictTo("admin"),
    donationController.listAllDonations,
);

router.get("/", auth, donationController.listMyDonations);

router.post(
    "/",
    auth,
    validateCreateDonation,
    donationController.createDonation,
);

router.post("/webhook", validateKashierHash, donationController.handleWebhook);

module.exports = router;
