const Asset = require("../models/Asset");
const Booking = require("../models/Booking");
const QRCode = require("qrcode");
const createAsset = async (req, res) => {
    try {
        const asset = new Asset({
            name: req.body.name,
            category: req.body.category,
            description: req.body.description,
            totalQuantity: req.body.totalQuantity,
            availableQuantity: req.body.totalQuantity,
            status: req.body.status,
            image: req.file
                ? `/uploads/${req.file.filename}`
                : "",
        });

        await asset.save();
        const qrData = JSON.stringify({
            assetId: asset._id,
        });

        const qrCode = await QRCode.toDataURL(
            qrData
        );

        asset.qrCode = qrCode;
        await asset.save();

        res.status(201).json(asset);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getAssets = async (req, res) => {
    try {
        const keyword = req.query.search
            ? {
                name: {
                    $regex: req.query.search,
                    $options: "i",
                },
            }
            : {};

        const category = req.query.category
            ? {
                category: req.query.category,
            }
            : {};

        const assets = await Asset.find({
            ...keyword,
            ...category,
        });

        res.json(assets);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getAssetById = async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found",
            });
        }

        res.json(asset);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const updateAsset = async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found",
            });
        }

        asset.name = req.body.name || asset.name;

        asset.category = req.body.category || asset.category;

        asset.description = req.body.description || asset.description;

        asset.totalQuantity = req.body.totalQuantity || asset.totalQuantity;

        asset.availableQuantity =
            req.body.availableQuantity || asset.availableQuantity;

        asset.status = req.body.status || asset.status;

        if (req.file) {
            asset.image = `/uploads/${req.file.filename}`;
        }

        const updated = await asset.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteAsset = async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found",
            });
        }

        await asset.deleteOne();

        res.json({
            message: "Asset deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const totalAssets = await Asset.countDocuments();

        const availableAssets = await Asset.countDocuments({
            availableQuantity: {
                $gt: 0,
            },
        });

        const activeBookings = await Booking.countDocuments({
            status: {
                $in: ["approved", "issued"],
            },
        });

        const overdueAssets = await Booking.countDocuments({
            status: "overdue",
        });

        res.json({
            totalAssets,
            availableAssets,
            activeBookings,
            overdueAssets,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
const getMostUsedAssets = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $group: {
                    _id: "$asset",
                    totalBookings: {
                        $sum: 1,
                    },
                },
            },
            {
                $sort: {
                    totalBookings: -1,
                },
            },
            {
                $limit: 10,
            },
            {
                $lookup: {
                    from: "assets",
                    localField: "_id",
                    foreignField: "_id",
                    as: "asset",
                },
            },
        ]);

        res.json(result);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
const getAssetCategories = async (req, res) => {
    try {
        const result = await Asset.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: {
                        $sum: 1,
                    },
                },
            },
        ]);

        res.json(result);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
const getBookingsTrend = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m",
                            date: "$createdAt",
                        },
                    },
                    count: {
                        $sum: 1,
                    },
                },
            },
            {
                $sort: {
                    _id: 1,
                },
            },
        ]);

        res.json(result);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createAsset,
    getAssets,
    getAssetById,
    updateAsset,
    deleteAsset,
    getDashboardStats,
    getMostUsedAssets,
    getAssetCategories,
    getBookingsTrend,
};
