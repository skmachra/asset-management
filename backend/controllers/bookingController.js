const Booking = require("../models/Booking");
const Asset = require("../models/Asset");

const createBooking = async (
    req,
    res
) => {
    try {
        const {
            asset,
            quantity,
            purpose,
            startDate,
            endDate,
        } = req.body;

        const foundAsset =
            await Asset.findById(asset);

        if (!foundAsset) {
            return res.status(404).json({
                message:
                    "Asset not found",
            });
        }

        if (
            quantity >
            foundAsset.availableQuantity
        ) {
            return res.status(400).json({
                message:
                    "Requested quantity exceeds available inventory",
            });
        }

        const booking =
            await Booking.create({
                user: req.user._id,
                asset,
                quantity,
                purpose,
                startDate,
                endDate,
            });

        res.status(201).json(
            booking
        );
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getMyBookings =
    async (req, res) => {
        try {
            const bookings =
                await Booking.find({
                    user: req.user._id,
                })
                    .populate(
                        "asset",
                        "name category image"
                    )
                    .sort({
                        createdAt: -1,
                    });

            res.json(bookings);
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

const getBookingById =
    async (req, res) => {
        try {
            const booking =
                await Booking.findById(
                    req.params.id
                )
                    .populate(
                        "asset"
                    )
                    .populate(
                        "user",
                        "name email"
                    );

            if (!booking) {
                return res
                    .status(404)
                    .json({
                        message:
                            "Booking not found",
                    });
            }

            res.json(booking);
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };
const getAllBookings = async (
    req,
    res
) => {
    try {
        const bookings =
            await Booking.find()
                .populate(
                    "user",
                    "name email"
                )
                .populate(
                    "asset",
                    "name category"
                )
                .sort({
                    createdAt: -1,
                });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const approveBooking = async (
    req,
    res
) => {
    try {
        const booking =
            await Booking.findById(
                req.params.id
            );

        if (!booking) {
            return res.status(404).json({
                message:
                    "Booking not found",
            });
        }

        if (
            booking.status !==
            "pending"
        ) {
            return res.status(400).json({
                message:
                    "Booking already processed",
            });
        }

        const asset =
            await Asset.findById(
                booking.asset
            );

        if (
            booking.quantity >
            asset.availableQuantity
        ) {
            return res.status(400).json({
                message:
                    "Insufficient inventory",
            });
        }

        asset.availableQuantity -=
            booking.quantity;

        await asset.save();

        booking.status =
            "approved";

        await booking.save();

        res.json({
            message:
                "Booking approved",
            booking,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const rejectBooking = async (
    req,
    res
) => {
    try {
        const booking =
            await Booking.findById(
                req.params.id
            );

        if (!booking) {
            return res.status(404).json({
                message:
                    "Booking not found",
            });
        }

        if (
            booking.status !==
            "pending"
        ) {
            return res.status(400).json({
                message:
                    "Booking already processed",
            });
        }

        booking.status =
            "rejected";

        await booking.save();

        res.json({
            message:
                "Booking rejected",
            booking,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getBookingById,
    getAllBookings,
    approveBooking,
    rejectBooking,
};