import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

const Allocations = () => {
    const [allocations, setAllocations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetchAllocations();
    }, []);

    const fetchAllocations = async () => {
        try {
            const { data } = await api.get("/bookings/active");

            setAllocations(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const returnAsset = async (id) => {
        try {
            await api.put(`/bookings/${id}/return`);

            fetchAllocations();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to return asset");
        }
    };

    const issueAsset = async (id) => {
        try {
            await api.put(`/bookings/${id}/issue`);

            fetchAllocations();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to issue asset");
        }
    };

    const filteredAllocations = useMemo(() => {
        if (filter === "all") return allocations;

        return allocations.filter((item) => item.status === filter);
    }, [allocations, filter]);

    const approvedCount = allocations.filter(
        (a) => a.status === "approved",
    ).length;

    const issuedCount = allocations.filter((a) => a.status === "issued").length;

    const overdueCount = allocations.filter((a) => a.status === "overdue").length;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl font-semibold">Loading Allocations...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">Asset Allocations</h1>

                    <p className="text-slate-500 mt-2">
                        Manage issued assets, returns, and overdue inventory.
                    </p>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Ready To Issue</h3>

                        <p className="text-4xl font-bold text-green-600 mt-2">
                            {approvedCount}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Currently Issued</h3>

                        <p className="text-4xl font-bold text-blue-600 mt-2">
                            {issuedCount}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Overdue Assets</h3>

                        <p className="text-4xl font-bold text-red-600 mt-2">
                            {overdueCount}
                        </p>
                    </div>
                </div>

                {/* Filters */}

                <div className="bg-white rounded-2xl shadow p-4 mb-6 flex flex-wrap gap-3">
                    {["all", "approved", "issued", "overdue"].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg capitalize ${filter === status ? "bg-slate-900 text-white" : "bg-slate-100"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Table */}

                <div className="bg-white rounded-2xl shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="p-4 text-left">Asset</th>

                                    <th className="p-4 text-left">User</th>

                                    <th className="p-4 text-left">Quantity</th>

                                    <th className="p-4 text-left">Start Date</th>

                                    <th className="p-4 text-left">End Date</th>

                                    <th className="p-4 text-left">Status</th>

                                    <th className="p-4 text-left">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredAllocations.map((item) => (
                                    <tr key={item._id} className="border-t hover:bg-slate-50">
                                        <td className="p-4 font-medium">{item.asset?.name}</td>

                                        <td className="p-4">
                                            <div>
                                                <p>{item.user?.name}</p>

                                                <p className="text-sm text-slate-500">
                                                    {item.user?.email}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="p-4">{item.quantity}</td>

                                        <td className="p-4">
                                            {new Date(item.startDate).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">
                                            {new Date(item.endDate).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${item.status === "approved"
                                                        ? "bg-green-100 text-green-700"
                                                        : item.status === "issued"
                                                            ? "bg-blue-100 text-blue-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            {item.status === "approved" && (
                                                <button
                                                    onClick={() => issueAsset(item._id)}
                                                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                                                >
                                                    Issue
                                                </button>
                                            )}

                                            {(item.status === "issued" ||
                                                item.status === "overdue") && (
                                                    <button
                                                        onClick={() => returnAsset(item._id)}
                                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                                                    >
                                                        Return
                                                    </button>
                                                )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredAllocations.length === 0 && (
                        <div className="p-10 text-center text-slate-500">
                            No allocations found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Allocations;
