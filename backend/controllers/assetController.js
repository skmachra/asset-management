const Asset = require("../models/Asset");

const createAsset = async (
    req,
    res
) => {
    try {
        const asset = await Asset.create({
            name: req.body.name,
            category:
                req.body.category,
            description:
                req.body.description,
            totalQuantity:
                req.body.totalQuantity,
            availableQuantity:
                req.body.totalQuantity,
            status: req.body.status,
            image:
                req.file
                    ? `/uploads/${req.file.filename}`
                    : "",
        });

        res.status(201).json(asset);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getAssets = async (
    req,
    res
) => {
    try {
        const keyword =
            req.query.search
                ? {
                      name: {
                          $regex:
                              req.query
                                  .search,
                          $options:
                              "i",
                      },
                  }
                : {};

        const category =
            req.query.category
                ? {
                      category:
                          req.query
                              .category,
                  }
                : {};

        const assets =
            await Asset.find({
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

const getAssetById = async (
    req,
    res
) => {
    try {
        const asset =
            await Asset.findById(
                req.params.id
            );

        if (!asset) {
            return res
                .status(404)
                .json({
                    message:
                        "Asset not found",
                });
        }

        res.json(asset);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const updateAsset = async (
    req,
    res
) => {
    try {
        const asset =
            await Asset.findById(
                req.params.id
            );

        if (!asset) {
            return res
                .status(404)
                .json({
                    message:
                        "Asset not found",
                });
        }

        asset.name =
            req.body.name ||
            asset.name;

        asset.category =
            req.body.category ||
            asset.category;

        asset.description =
            req.body.description ||
            asset.description;

        asset.totalQuantity =
            req.body.totalQuantity ||
            asset.totalQuantity;

        asset.availableQuantity =
            req.body.availableQuantity ||
            asset.availableQuantity;

        asset.status =
            req.body.status ||
            asset.status;

        if (req.file) {
            asset.image =
                `/uploads/${req.file.filename}`;
        }

        const updated =
            await asset.save();

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteAsset = async (
    req,
    res
) => {
    try {
        const asset =
            await Asset.findById(
                req.params.id
            );

        if (!asset) {
            return res
                .status(404)
                .json({
                    message:
                        "Asset not found",
                });
        }

        await asset.deleteOne();

        res.json({
            message:
                "Asset deleted",
        });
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
};