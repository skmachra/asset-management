import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../../api/axios";
import BookingForm from "../../components/bookings/BookingForm";

const AssetDetails = () => {
    const { id } = useParams();

    const [asset, setAsset] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAsset();
    }, []);

    const fetchAsset = async () => {
        try {
            const { data } = await api.get(`/assets/${id}`);

            setAsset(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading Resource...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Page Header */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">Resource Overview</h1>

                    <p className="text-slate-500 mt-2">
                        Review resource information and submit a booking request.
                    </p>
                </div>

                {/* Main Section */}

                <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">
                    <div className="grid lg:grid-cols-2">
                        {/* Image */}

                        <div>
                            {asset.image ? (
                                <img
                                    src={`${import.meta.env.VITE_API_URL}${asset.image}`}
                                    alt={asset.name}
                                    className="h-full w-full object-cover min-h-112.5"
                                />
                            ) : (
                                <div className="h-112.5 bg-slate-200 flex items-center justify-center">
                                    No Image
                                </div>
                            )}
                        </div>

                        {/* Details */}

                        <div className="p-8">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-4xl font-bold">{asset.name}</h2>

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${asset.status === "available"
                                            ? "bg-green-100 text-green-700"
                                            : asset.status === "maintenance"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {asset.status}
                                </span>
                            </div>

                            <p className="text-slate-500 text-lg mb-6">{asset.category}</p>

                            <p className="text-slate-700 leading-relaxed">
                                {asset.description || "No description available."}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="bg-slate-50 rounded-xl p-5">
                                    <p className="text-slate-500">Available</p>

                                    <p className="text-3xl font-bold text-green-600 mt-2">
                                        {asset.availableQuantity}
                                    </p>
                                </div>

                                <div className="bg-slate-50 rounded-xl p-5">
                                    <p className="text-slate-500">Total Quantity</p>

                                    <p className="text-3xl font-bold mt-2">
                                        {asset.totalQuantity}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Booking Section */}

                <BookingForm
                    assetId={asset._id}
                    assetName={asset.name}
                    availableQuantity={asset.availableQuantity}
                />
            </div>
        </div>
    );
};

export default AssetDetails;
