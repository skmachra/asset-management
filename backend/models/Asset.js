const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            default: "",
        },

        totalQuantity: {
            type: Number,
            required: true,
        },

        availableQuantity: {
            type: Number,
            required: true,
        },

        status: {
            type: String,
            enum: [
                "available",
                "unavailable",
                "maintenance",
            ],
            default: "available",
        },

        image: {
            type: String,
            default: "",
        },
        qrCode: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Asset",
    assetSchema
);