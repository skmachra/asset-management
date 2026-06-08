const express = require("express");

const {
    createBooking,
    getMyBookings,
    getBookingById,
    getAllBookings,
    approveBooking,
    rejectBooking,
    issueBooking,
    returnBooking,
    getActiveAllocations,
    getOverdueBookings,
    getUserDashboard,
} = require("../controllers/bookingController");

const { admin } = require("../middleware/adminMiddleware");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);

router.get("/my", protect, getMyBookings);

router.get("/", protect, admin, getAllBookings);

router.put("/:id/approve", protect, admin, approveBooking);
router.put("/:id/reject", protect, admin, rejectBooking);
router.put("/:id/issue", protect, admin, issueBooking);
router.put("/:id/return", protect, admin, returnBooking);
router.get("/active", protect, admin, getActiveAllocations);
router.get("/overdue", protect, admin, getOverdueBookings);
router.get("/dashboard", protect, getUserDashboard);
router.get("/:id", protect, getBookingById);

module.exports = router;
