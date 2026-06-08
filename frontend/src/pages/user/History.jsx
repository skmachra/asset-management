import { useEffect, useMemo, useState } from "react";

import api from "../../api/axios";

const History = () => {
    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const { data } = await api.get("/bookings/my");

            setHistory(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const completedHistory = useMemo(() => {
        return history
            .filter((booking) =>
                ["returned", "rejected", "overdue"].includes(booking.status),
            )
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }, [history]);

    const returnedCount = completedHistory.filter(
        (b) => b.status === "returned",
    ).length;

    const rejectedCount = completedHistory.filter(
        (b) => b.status === "rejected",
    ).length;

    const overdueCount = completedHistory.filter(
        (b) => b.status === "overdue",
    ).length;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl font-semibold">Loading History...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">Borrowing History</h1>

                    <p className="text-slate-500 mt-2">
                        Review your past borrowing activity, completed returns, rejected
                        requests, and overdue records.
                    </p>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Returned Assets</p>

                        <h2 className="text-4xl font-bold text-green-600 mt-2">
                            {returnedCount}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Rejected Requests</p>

                        <h2 className="text-4xl font-bold text-red-600 mt-2">
                            {rejectedCount}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Overdue Records</p>

                        <h2 className="text-4xl font-bold text-orange-600 mt-2">
                            {overdueCount}
                        </h2>
                    </div>
                </div>

                {/* Timeline */}

                {completedHistory.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
                        No borrowing history found.
                    </div>
                ) : (
                    <div className="space-y-5">
                        {completedHistory.map((booking) => (
                            <div
                                key={booking._id}
                                className="bg-white rounded-2xl shadow p-6"
                            >
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                    <div>
                                        <h3 className="text-xl font-bold">{booking.asset?.name}</h3>

                                        <p className="text-slate-500 mt-1">
                                            {booking.asset?.category}
                                        </p>
                                    </div>

                                    <span
                                        className={`px-4 py-2 rounded-full text-sm font-medium ${booking.status === "returned"
                                                ? "bg-green-100 text-green-700"
                                                : booking.status === "rejected"
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="grid md:grid-cols-4 gap-4 mt-6">
                                    <div>
                                        <p className="text-sm text-slate-500">Quantity</p>

                                        <p className="font-semibold mt-1">{booking.quantity}</p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-500">Start Date</p>

                                        <p className="font-semibold mt-1">
                                            {new Date(booking.startDate).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-500">End Date</p>

                                        <p className="font-semibold mt-1">
                                            {new Date(booking.endDate).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-slate-500">Purpose</p>

                                        <p className="font-semibold mt-1 truncate">
                                            {booking.purpose}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default History;
