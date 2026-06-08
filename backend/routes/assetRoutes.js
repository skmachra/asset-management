const express = require("express");

const {
    createAsset,
    getAssets,
    getAssetById,
    updateAsset,
    deleteAsset,
    getDashboardStats,
    getMostUsedAssets,
    getAssetCategories,
    getBookingsTrend,
} = require("../controllers/assetController");

const { protect } = require("../middleware/authMiddleware");

const { admin } = require("../middleware/adminMiddleware");

const upload = require("../middleware/upload");

const router = express.Router();

router
    .route("/")
    .get(getAssets)
    .post(protect, admin, upload.single("image"), createAsset);

router
    .route("/:id")
    .get(getAssetById)
    .put(protect, admin, upload.single("image"), updateAsset)
    .delete(protect, admin, deleteAsset);
router.get("/analytics/stats", protect, admin, getDashboardStats);

router.get("/analytics/most-used", protect, admin, getMostUsedAssets);

router.get("/analytics/categories", protect, admin, getAssetCategories);

router.get("/analytics/trend", protect, admin, getBookingsTrend);

module.exports = router;
