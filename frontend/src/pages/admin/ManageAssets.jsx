import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const ManageAssets = () => {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);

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

    useEffect(() => {
        fetchAssets();
    }, []);

    const deleteAsset = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this asset?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/assets/${id}`);

            setAssets((prev) =>
                prev.filter((asset) => asset._id !== id)
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete asset"
            );
        }
    };

    if (loading) {
        return (
            <div className="p-6">
                Loading assets...
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">
                    Manage Assets
                </h1>

                <Link
                    to="/admin/assets/add"
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Add Asset
                </Link>
            </div>

            {assets.length === 0 ? (
                <div className="bg-white p-6 rounded shadow">
                    No assets found.
                </div>
            ) : (
                <div className="overflow-x-auto bg-white rounded shadow">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-gray-100">
                                <th className="p-3 text-left">
                                    Image
                                </th>

                                <th className="p-3 text-left">
                                    Name
                                </th>

                                <th className="p-3 text-left">
                                    Category
                                </th>

                                <th className="p-3 text-left">
                                    Total
                                </th>

                                <th className="p-3 text-left">
                                    Available
                                </th>

                                <th className="p-3 text-left">
                                    Status
                                </th>

                                <th className="p-3 text-left">
                                    Actions
                                </th>
                                <th>QR</th>
                            </tr>
                        </thead>

                        <tbody>
                            {assets.map((asset) => (
                                <tr
                                    key={asset._id}
                                    className="border-b"
                                >
                                    <td className="p-3">
                                        {asset.image ? (
                                            <img
                                                src={`http://localhost:5000${asset.image}`}
                                                alt={
                                                    asset.name
                                                }
                                                className="w-16 h-16 object-cover rounded"
                                            />
                                        ) : (
                                            <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-xs">
                                                No Image
                                            </div>
                                        )}
                                    </td>

                                    <td className="p-3">
                                        {asset.name}
                                    </td>

                                    <td className="p-3">
                                        {
                                            asset.category
                                        }
                                    </td>

                                    <td className="p-3">
                                        {
                                            asset.totalQuantity
                                        }
                                    </td>

                                    <td className="p-3">
                                        {
                                            asset.availableQuantity
                                        }
                                    </td>

                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded text-sm ${asset.status ===
                                                "available"
                                                ? "bg-green-100"
                                                : asset.status ===
                                                    "maintenance"
                                                    ? "bg-yellow-100"
                                                    : "bg-red-100"
                                                }`}
                                        >
                                            {
                                                asset.status
                                            }
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <div className="flex gap-2">
                                            <Link
                                                to={`/admin/assets/edit/${asset._id}`}
                                                className="bg-blue-500 text-white px-3 py-1 rounded"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    deleteAsset(
                                                        asset._id
                                                    )
                                                }
                                                className="bg-red-500 text-white px-3 py-1 rounded"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                    <td>
                                        {asset.qrCode && (
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={asset.qrCode}
                                                    alt="QR"
                                                    className="w-20"
                                                />
                                                <a
                                                    href={asset.qrCode}
                                                    download={`${asset.name}.png`}
                                                    className="bg-green-600 text-white px-2 py-1 rounded"
                                                >
                                                    QR
                                                </a></div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ManageAssets;