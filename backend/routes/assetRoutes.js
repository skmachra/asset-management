const express = require("express");

const {
    createAsset,
    getAssets,
    getAssetById,
    updateAsset,
    deleteAsset,
} = require("../controllers/assetController");

const {
    protect,
} = require("../middleware/authMiddleware");

const {
    admin,
} = require("../middleware/adminMiddleware");

const upload =
    require("../middleware/upload");

const router =
    express.Router();

router
    .route("/")
    .get(getAssets)
    .post(
        protect,
        admin,
        upload.single("image"),
        createAsset
    );

router
    .route("/:id")
    .get(getAssetById)
    .put(
        protect,
        admin,
        upload.single("image"),
        updateAsset
    )
    .delete(
        protect,
        admin,
        deleteAsset
    );

module.exports = router;