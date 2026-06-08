import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

const BookingRequests = () => {
    const [bookings, setBookings] = useState([]);

    const [loading, setLoading] = useState(true);

    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get("/bookings");

            setBookings(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const approveBooking = async (id) => {
        try {
            await api.put(`/bookings/${id}/approve`);

            fetchBookings();
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const rejectBooking = async (id) => {
        try {
            await api.put(`/bookings/${id}/reject`);

            fetchBookings();
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const filteredBookings = useMemo(() => {
        if (filter === "all") return bookings;

        return bookings.filter((booking) => booking.status === filter);
    }, [bookings, filter]);

    const pendingCount = bookings.filter((b) => b.status === "pending").length;

    const approvedCount = bookings.filter((b) => b.status === "approved").length;

    const rejectedCount = bookings.filter((b) => b.status === "rejected").length;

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
                    <h1 className="text-4xl font-bold">Booking Requests</h1>

                    <p className="text-slate-500 mt-2">
                        Review, approve, and reject asset booking requests.
                    </p>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Pending</h3>

                        <p className="text-4xl font-bold text-yellow-600 mt-2">
                            {pendingCount}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Approved</h3>

                        <p className="text-4xl font-bold text-green-600 mt-2">
                            {approvedCount}
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-slate-500">Rejected</h3>

                        <p className="text-4xl font-bold text-red-600 mt-2">
                            {rejectedCount}
                        </p>
                    </div>
                </div>

                {/* Filters */}

                <div className="bg-white rounded-2xl shadow p-4 mb-6 flex flex-wrap gap-3">
                    {["all", "pending", "approved", "rejected"].map((status) => (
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

                                    <th className="p-4 text-left">Purpose</th>

                                    <th className="p-4 text-left">Dates</th>

                                    <th className="p-4 text-left">Status</th>

                                    <th className="p-4 text-left">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredBookings.map((booking) => (
                                    <tr key={booking._id} className="border-t hover:bg-slate-50">
                                        <td className="p-4 font-medium">{booking.asset?.name}</td>

                                        <td className="p-4">
                                            <div>
                                                <p>{booking.user?.name}</p>

                                                <p className="text-sm text-slate-500">
                                                    {booking.user?.email}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="p-4">{booking.quantity}</td>

                                        <td className="p-4 max-w-xs">{booking.purpose}</td>

                                        <td className="p-4 text-sm">
                                            <div>
                                                {new Date(booking.startDate).toLocaleDateString()}
                                            </div>

                                            <div className="text-slate-500">to</div>

                                            <div>
                                                {new Date(booking.endDate).toLocaleDateString()}
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${booking.status === "pending"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : booking.status === "approved"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {booking.status}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            {booking.status === "pending" && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => approveBooking(booking._id)}
                                                        className="bg-green-600 text-white px-3 py-2 rounded-lg"
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        onClick={() => rejectBooking(booking._id)}
                                                        className="bg-red-600 text-white px-3 py-2 rounded-lg"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredBookings.length === 0 && (
                        <div className="p-10 text-center text-slate-500">
                            No booking requests found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookingRequests;
