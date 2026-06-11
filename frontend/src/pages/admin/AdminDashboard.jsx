import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../../api/axios";

import AssetUsageChart from "../../components/charts/AssetUsageChart";
import CategoryChart from "../../components/charts/CategoryChart";
import BookingTrendChart from "../../components/charts/BookingTrendChart";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);

    const [usage, setUsage] = useState([]);

    const [categories, setCategories] = useState([]);

    const [trend, setTrend] = useState([]);

    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, usageRes, catRes, trendRes, bookingsRes] =
                await Promise.all([
                    api.get("/assets/analytics/stats"),
                    api.get("/assets/analytics/most-used"),
                    api.get("/assets/analytics/categories"),
                    api.get("/assets/analytics/trend"),
                    api.get("/bookings"),
                ]);

            setStats(statsRes.data);

            setUsage(
                usageRes.data.map((item) => ({
                    name: item.asset[0]?.name,
                    count: item.totalBookings,
                })),
            );

            setCategories(
                catRes.data.map((item) => ({
                    name: item._id,
                    count: item.count,
                })),
            );

            setTrend(
                trendRes.data.map((item) => ({
                    month: item._id,
                    count: item.count,
                })),
            );

            setBookings(
                bookingsRes.data.filter((booking) => booking.status === "pending"),
            );
        } catch (error) {
            console.log(error);
        }
    };

    if (!stats)
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            {/* Header */}

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>

                <p className="text-slate-600 mt-2">
                    Manage assets, bookings, and inventory from one place.
                </p>
            </div>

            {/* Quick Actions */}

            <div className="grid md:grid-cols-4 gap-4 mb-8">

                <Link
                    to="/admin/assets"
                    className="group bg-white rounded-2xl shadow p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-lg">
                                Assets
                            </h3>

                            <p className="text-slate-500 mt-1">
                                Manage inventory
                            </p>
                        </div>

                        <ArrowRight
                            size={20}
                            className="text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                        />
                    </div>
                </Link>

                <Link
                    to="/admin/bookings"
                    className="group bg-white rounded-2xl shadow p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-lg">
                                Requests
                            </h3>

                            <p className="text-slate-500 mt-1">
                                Review bookings
                            </p>
                        </div>

                        <ArrowRight
                            size={20}
                            className="text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                        />
                    </div>
                </Link>

                <Link
                    to="/admin/allocations"
                    className="group bg-white rounded-2xl shadow p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-lg">
                                Allocations
                            </h3>

                            <p className="text-slate-500 mt-1">
                                Issue & Return
                            </p>
                        </div>

                        <ArrowRight
                            size={20}
                            className="text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                        />
                    </div>
                </Link>

                <Link
                    to="/admin/scan"
                    className="group bg-white rounded-2xl shadow p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-lg">
                                QR Scanner
                            </h3>

                            <p className="text-slate-500 mt-1">
                                Scan assets
                            </p>
                        </div>

                        <ArrowRight
                            size={20}
                            className="text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                        />
                    </div>
                </Link>

            </div>

            {/* Stats */}

            <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-slate-500">Total Assets</h3>

                    <p className="text-4xl font-bold mt-2">{stats.totalAssets}</p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-slate-500">Available</h3>

                    <p className="text-4xl font-bold mt-2">{stats.availableAssets}</p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-slate-500">Active</h3>

                    <p className="text-4xl font-bold mt-2">{stats.activeBookings}</p>
                </div>

                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-slate-500">Overdue</h3>

                    <p className="text-4xl font-bold mt-2 text-red-500">
                        {stats.overdueAssets}
                    </p>
                </div>
            </div>

            {/* Pending Requests */}

            <div className="bg-white rounded-2xl shadow p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Pending Requests</h2>

                    <Link to="/admin/bookings" className="text-blue-600">
                        View All →
                    </Link>
                </div>

                {bookings.length === 0 ? (
                    <p className="text-slate-500">No pending requests.</p>
                ) : (
                    <div className="space-y-3">
                        {bookings.slice(0, 5).map((booking) => (
                            <div
                                key={booking._id}
                                className="border rounded-lg p-4 flex justify-between"
                            >
                                <div>
                                    <h3 className="font-medium">{booking.asset?.name}</h3>

                                    <p className="text-sm text-slate-500">{booking.user?.name}</p>
                                </div>

                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                                    Pending
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Charts */}

            <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Most Used Assets</h2>

                    <AssetUsageChart data={usage} />
                </div>

                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">Categories</h2>

                    <CategoryChart data={categories} />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 mt-6">
                <h2 className="text-xl font-semibold mb-4">Booking Trends</h2>

                <BookingTrendChart data={trend} />
            </div>
        </div>
    );
};

export default AdminDashboard;
