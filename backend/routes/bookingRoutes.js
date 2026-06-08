const express = require("express");

const {
    createBooking,
    getMyBookings,
    getBookingById,
    getAllBookings,
    approveBooking,
    rejectBooking,
} = require("../controllers/bookingController");

const {
    admin,
} = require("../middleware/adminMiddleware");
const {
    protect,
} = require("../middleware/authMiddleware");

const router =
    express.Router();

router.post(
    "/",
    protect,
    createBooking
);

router.get(
    "/my",
    protect,
    getMyBookings
);

router.get(
    "/:id",
    protect,
    getBookingById
);
router.get(
    "/",
    protect,
    admin,
    getAllBookings
);

router.put(
    "/:id/approve",
    protect,
    admin,
    approveBooking
);

router.put(
    "/:id/reject",
    protect,
    admin,
    rejectBooking
);

module.exports = router;