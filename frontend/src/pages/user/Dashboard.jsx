import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../../api/axios";

const Dashboard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await api.get("/bookings/dashboard");

            setData(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl font-semibold">Loading Dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Hero */}

                <div className="bg-linear-to-r from-slate-900 to-slate-700 text-white rounded-3xl p-8 mb-8">
                    <h1 className="text-4xl font-bold">Welcome Back</h1>

                    <p className="mt-3 text-slate-200">
                        Request assets, track approvals, and monitor your borrowing
                        activity.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            to="/assets"
                            className="bg-white text-black px-5 py-3 rounded-xl font-medium"
                        >
                            Browse Assets
                        </Link>

                        <Link
                            to="/my-bookings"
                            className="bg-slate-800 px-5 py-3 rounded-xl border border-slate-600"
                        >
                            My Requests
                        </Link>
                    </div>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-4 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Total Requests</p>

                        <h2 className="text-4xl font-bold mt-2">{data.totalRequests}</h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Pending</p>

                        <h2 className="text-4xl font-bold text-yellow-600 mt-2">
                            {data.pendingRequests}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Active Assets</p>

                        <h2 className="text-4xl font-bold text-blue-600 mt-2">
                            {data.activeAssets}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <p className="text-slate-500">Returned</p>

                        <h2 className="text-4xl font-bold text-green-600 mt-2">
                            {data.returnedAssets}
                        </h2>
                    </div>
                </div>

                {/* Quick Actions */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">

                    <Link
                        to="/assets"
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold">
                                    Browse Assets
                                </h3>

                                <p className="text-slate-500 mt-2">
                                    Explore available inventory and submit booking requests.
                                </p>
                            </div>

                            <ArrowRight
                                className="group-hover:translate-x-1 transition"
                            />
                        </div>


                    </Link>

                    <Link
                        to="/my-bookings"
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold">
                                    My Requests
                                </h3>

                                <p className="text-slate-500 mt-2">
                                    Track approvals, rejections and active requests.
                                </p>
                            </div>

                            <ArrowRight
                                className="group-hover:translate-x-1 transition"
                            />
                        </div>


                    </Link>

                    <Link
                        to="/history"
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-semibold">
                                    Borrowing History
                                </h3>

                                <p className="text-slate-500 mt-2">
                                    Review previously borrowed assets and returns.
                                </p>
                            </div>

                            <ArrowRight
                                className="group-hover:translate-x-1 transition"
                            />
                        </div>


                    </Link>

                </div>

                {/* Recent Requests */}

                <div className="bg-white rounded-2xl shadow overflow-hidden">
                    <div className="p-6 border-b">
                        <h2 className="text-2xl font-bold">Recent Requests</h2>
                    </div>

                    {data.recentBookings.length === 0 ? (
                        <div className="p-10 text-center text-slate-500">
                            No booking requests found.
                        </div>
                    ) : (
                        <div className="divide-y">
                            {data.recentBookings.map((booking) => (
                                <div
                                    key={booking._id}
                                    className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                                >
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            {booking.asset?.name}
                                        </h3>

                                        <p className="text-slate-500 text-sm mt-1">
                                            Quantity: {booking.quantity}
                                        </p>
                                    </div>

                                    <span
                                        className={`px-4 py-2 rounded-full text-sm font-medium w-fit ${booking.status === "pending"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : booking.status === "approved"
                                                ? "bg-green-100 text-green-700"
                                                : booking.status === "issued"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : booking.status === "returned"
                                                        ? "bg-slate-100 text-slate-700"
                                                        : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
