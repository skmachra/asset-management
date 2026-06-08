const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        asset: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Asset",
            required: true,
        },

        quantity: {
            type: Number,
            required: true,
        },

        purpose: {
            type: String,
            required: true,
        },

        startDate: {
            type: Date,
            required: true,
        },

        endDate: {
            type: Date,
            required: true,
        },

        issueDate: {
            type: Date,
        },

        returnDate: {
            type: Date,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "approved",
                "rejected",
                "issued",
                "returned",
                "overdue",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Booking",
    bookingSchema
);