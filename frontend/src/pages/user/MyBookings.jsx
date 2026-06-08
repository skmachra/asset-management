import { useEffect, useMemo, useState } from "react";

import api from "../../api/axios";

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);

    const [loading, setLoading] = useState(true);

    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get("/bookings/my");

            setBookings(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredBookings = useMemo(() => {
        if (filter === "all") return bookings;

        return bookings.filter((booking) => booking.status === filter);
    }, [bookings, filter]);

    const pending = bookings.filter((b) => b.status === "pending").length;

    const active = bookings.filter(
        (b) => b.status === "approved" || b.status === "issued",
    ).length;

    const returned = bookings.filter((b) => b.status === "returned").length;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl font-semibold">Loading Requests...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">My Requests</h1>

                    <p className="text-slate-500 mt-2">
                        Track your booking requests, approvals, issued assets, and returns.
                    </p>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Pending</p>

                        <h2 className="text-4xl font-bold text-yellow-600 mt-2">
                            {pending}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Active</p>

                        <h2 className="text-4xl font-bold text-blue-600 mt-2">{active}</h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Returned</p>

                        <h2 className="text-4xl font-bold text-green-600 mt-2">
                            {returned}
                        </h2>
                    </div>
                </div>

                {/* Filters */}

                <div className="bg-white rounded-2xl shadow p-4 mb-6 flex flex-wrap gap-3">
                    {[
                        "all",
                        "pending",
                        "approved",
                        "issued",
                        "returned",
                        "rejected",
                        "overdue",
                    ].map((status) => (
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

                {/* Requests */}

                {filteredBookings.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
                        No requests found.
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-2 gap-6">
                        {filteredBookings.map((booking) => (
                            <div
                                key={booking._id}
                                className="bg-white rounded-2xl shadow p-6"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold">{booking.asset?.name}</h3>

                                        <p className="text-slate-500 mt-1">
                                            {booking.asset?.category}
                                        </p>
                                    </div>

                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${booking.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : booking.status === "approved"
                                                    ? "bg-green-100 text-green-700"
                                                    : booking.status === "issued"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : booking.status === "returned"
                                                            ? "bg-slate-100 text-slate-700"
                                                            : booking.status === "overdue"
                                                                ? "bg-red-100 text-red-700"
                                                                : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Quantity</span>

                                        <span className="font-medium">{booking.quantity}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Purpose</span>

                                        <span className="font-medium text-right max-w-xs">
                                            {booking.purpose}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Start Date</span>

                                        <span>
                                            {new Date(booking.startDate).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-slate-500">End Date</span>

                                        <span>
                                            {new Date(booking.endDate).toLocaleDateString()}
                                        </span>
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

export default MyBookings;
