import { useEffect, useState } from "react";

import { useParams, Link } from "react-router-dom";

import api from "../../api/axios";

const ScannedAsset = () => {
    const { id } = useParams();

    const [asset, setAsset] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        fetchAsset();
    }, []);

    const fetchAsset = async () => {
        try {
            const { data } = await api.get(`/assets/${id}`);

            setAsset(data);
        } catch (err) {
            setError("Failed to load asset");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center">
                <div className="text-xl font-semibold">Loading Asset...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center">
                <div className="bg-white p-8 rounded-2xl shadow">
                    <p className="text-red-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}

                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm mb-3">
                            QR Scan Successful
                        </div>

                        <h1 className="text-4xl font-bold">Asset Details</h1>

                        <p className="text-slate-500 mt-2">
                            Asset information retrieved from QR code.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Link
                            to="/admin/scan"
                            className="bg-white px-4 py-2 rounded-xl shadow"
                        >
                            Scan Again
                        </Link>

                        <Link
                            to={`/admin/assets/edit/${asset._id}`}
                            className="bg-slate-900 text-white px-4 py-2 rounded-xl"
                        >
                            Edit Asset
                        </Link>
                    </div>
                </div>

                {/* Main Card */}

                <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                    <div className="grid lg:grid-cols-2">
                        {/* Image */}

                        <div className="p-8 border-r">
                            {asset.image ? (
                                <img
                                    src={`${import.meta.env.VITE_API_URL}${asset.image}`}
                                    alt={asset.name}
                                    className="w-full h-100 object-cover rounded-2xl"
                                />
                            ) : (
                                <div className="h-100 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-500">
                                    No Image Available
                                </div>
                            )}
                        </div>

                        {/* Details */}

                        <div className="p-8">
                            <h2 className="text-3xl font-bold mb-6">{asset.name}</h2>

                            <div className="space-y-5">
                                <div>
                                    <p className="text-sm text-slate-500">Category</p>

                                    <p className="text-lg font-medium">{asset.category}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">Description</p>

                                    <p className="text-lg">
                                        {asset.description || "No description available"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">Status</p>

                                    <span
                                        className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${asset.status === "available"
                                                ? "bg-green-100 text-green-700"
                                                : asset.status === "maintenance"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {asset.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Inventory Cards */}

                <div className="grid md:grid-cols-3 gap-5 mt-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Total Quantity</h3>

                        <p className="text-4xl font-bold mt-2">{asset.totalQuantity}</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Available</h3>

                        <p className="text-4xl font-bold text-green-600 mt-2">
                            {asset.availableQuantity}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Allocated</h3>

                        <p className="text-4xl font-bold text-blue-600 mt-2">
                            {asset.totalQuantity - asset.availableQuantity}
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}

                <div className="bg-white rounded-2xl shadow p-6 mt-8">
                    <h3 className="text-2xl font-bold mb-4">Quick Actions</h3>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/admin/bookings"
                            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
                        >
                            Manage Requests
                        </Link>

                        <Link
                            to="/admin/allocations"
                            className="bg-green-600 text-white px-5 py-3 rounded-xl"
                        >
                            Issue / Return Assets
                        </Link>

                        <Link
                            to="/admin/assets"
                            className="bg-slate-900 text-white px-5 py-3 rounded-xl"
                        >
                            View All Assets
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScannedAsset;
