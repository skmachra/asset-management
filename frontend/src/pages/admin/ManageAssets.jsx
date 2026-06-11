import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const ManageAssets = () => {
    const [assets, setAssets] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("");

    const [selectedQR, setSelectedQR] = useState(null);

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        try {
            const { data } = await api.get("/assets");

            setAssets(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteAsset = async (id) => {
        const ok = window.confirm("Delete this asset?");

        if (!ok) return;

        try {
            await api.delete(`/assets/${id}`);

            setAssets((prev) => prev.filter((asset) => asset._id !== id));
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete asset");
        }
    };

    const filteredAssets = useMemo(() => {
        return assets.filter((asset) => {
            const matchesSearch = asset.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory = category === "" || asset.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [assets, search, category]);

    const totalAssets = assets.length;

    const availableAssets = assets.filter((a) => a.status === "available").length;

    const maintenanceAssets = assets.filter(
        (a) => a.status === "maintenance",
    ).length;

    const categories = [...new Set(assets.map((a) => a.category))];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl font-semibold">Loading Assets...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}

                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-4xl font-bold">Asset Management</h1>

                        <p className="text-slate-500 mt-2">
                            Manage inventory, categories, QR codes and availability.
                        </p>
                    </div>

                    <Link
                        to="/admin/assets/add"
                        className="bg-slate-900 text-white px-5 py-3 rounded-xl font-medium hover:bg-slate-800"
                    >
                        + Add Asset
                    </Link>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Total Assets</h3>

                        <p className="text-4xl font-bold mt-2">{totalAssets}</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Available</h3>

                        <p className="text-4xl font-bold mt-2 text-green-600">
                            {availableAssets}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Maintenance</h3>

                        <p className="text-4xl font-bold mt-2 text-yellow-600">
                            {maintenanceAssets}
                        </p>
                    </div>
                </div>

                {/* Filters */}

                <div className="bg-white rounded-2xl shadow p-5 mb-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Search assets..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3"
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3"
                        >
                            <option value="">All Categories</option>

                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Table */}

                <div className="bg-white rounded-2xl shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="p-4 text-left">Asset</th>

                                    <th className="p-4 text-left">Category</th>

                                    <th className="p-4 text-left">Quantity</th>

                                    <th className="p-4 text-left">Status</th>

                                    <th className="p-4 text-left">QR</th>

                                    <th className="p-4 text-left">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredAssets.map((asset) => (
                                    <tr key={asset._id} className="border-t hover:bg-slate-50">
                                        <td className="p-4">
                                            <div className="flex items-center gap-4">
                                                {asset.image ? (
                                                    <img
                                                        src={`${import.meta.env.VITE_API_URL}${asset.image}`}
                                                        alt={asset.name}
                                                        className="w-14 h-14 rounded-xl object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-14 h-14 rounded-xl bg-slate-200" />
                                                )}

                                                <div>
                                                    <p className="font-semibold">{asset.name}</p>

                                                    <p className="text-sm text-slate-500">
                                                        Available: {asset.availableQuantity}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="p-4">{asset.category}</td>

                                        <td className="p-4">
                                            {asset.availableQuantity}/{asset.totalQuantity}
                                        </td>

                                        <td className="p-4">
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
                                        </td>

                                        <td className="p-4">
                                            {asset.qrCode && (
                                                <button
                                                    onClick={() => setSelectedQR(asset)}
                                                    className="bg-slate-900 text-white px-3 py-2 rounded-lg"
                                                >
                                                    View
                                                </button>
                                            )}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <Link
                                                    to={`/admin/assets/edit/${asset._id}`}
                                                    className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => deleteAsset(asset._id)}
                                                    className="bg-red-600 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* QR Modal */}

                {selectedQR && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                            <h2 className="text-2xl font-bold mb-4">{selectedQR.name}</h2>

                            <img src={selectedQR.qrCode} alt="QR" className="mx-auto w-64" />

                            <div className="flex justify-between mt-6">
                                <a
                                    href={selectedQR.qrCode}
                                    download={`${selectedQR.name}.png`}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Download
                                </a>

                                <button
                                    onClick={() => setSelectedQR(null)}
                                    className="bg-slate-900 text-white px-4 py-2 rounded-lg"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageAssets;
