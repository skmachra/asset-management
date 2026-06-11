import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import api from "../../api/axios";

const Assets = () => {
    const [assets, setAssets] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("");

    useEffect(() => {
        fetchAssets();
    }, [search, category]);

    const fetchAssets = async () => {
        try {
            const { data } = await api.get(
                `/assets?search=${search}&category=${category}`,
            );

            setAssets(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">Browse Assets</h1>

                    <p className="text-slate-500 mt-2">
                        Explore available resources and request assets for your activities.
                    </p>
                </div>

                {/* Search & Filters */}

                <div className="bg-white rounded-2xl shadow p-5 mb-8">
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Search assets..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3"
                        >
                            <option value="">All Categories</option>

                            <option value="Camera">Camera</option>

                            <option value="Audio">Audio</option>

                            <option value="Lighting">Lighting</option>

                            <option value="Costume">Costume</option>

                            <option value="Stage Prop">Stage Prop</option>

                            <option value="Infrastructure">Infrastructure</option>

                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                {/* Loading */}

                {loading ? (
                    <div className="text-center py-20 text-xl">Loading Assets...</div>
                ) : assets.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
                        No assets found.
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {assets.map((asset) => (
                            <Link
                                key={asset._id}
                                to={`/assets/${asset._id}`}
                                className="group"
                            >
                                <div className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden h-full">
                                    {/* Image */}

                                    {asset.image ? (
                                        <img
                                            src={`${import.meta.env.VITE_API_URL}${asset.image}`}
                                            alt={asset.name}
                                            className="h-52 w-full object-cover group-hover:scale-105 transition duration-300"
                                        />
                                    ) : (
                                        <div className="h-52 bg-slate-200 flex items-center justify-center text-slate-500">
                                            No Image
                                        </div>
                                    )}

                                    {/* Content */}

                                    <div className="p-5">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="font-bold text-lg">{asset.name}</h3>

                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium ${asset.status === "available"
                                                        ? "bg-green-100 text-green-700"
                                                        : asset.status === "maintenance"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {asset.status}
                                            </span>
                                        </div>

                                        <p className="text-slate-500 text-sm mb-4">
                                            {asset.category}
                                        </p>

                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Available</span>

                                                <span className="font-semibold text-green-600">
                                                    {asset.availableQuantity}
                                                </span>
                                            </div>

                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Total</span>

                                                <span className="font-semibold">
                                                    {asset.totalQuantity}
                                                </span>
                                            </div>
                                        </div>

                                        <button className="w-full mt-5 bg-slate-900 text-white py-3 rounded-xl font-medium group-hover:bg-slate-800 transition">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Assets;
