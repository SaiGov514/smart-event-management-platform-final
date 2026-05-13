const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/bookingController");
const { ensureAuthenticated } = require("../middleware/authMiddleware");

router.post("/bookings", ensureAuthenticated, bookingController.createBooking);

module.exports = router;
