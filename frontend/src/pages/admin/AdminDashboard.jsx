import { useEffect, useState } from "react";

import api from "../../api/axios";

import AssetUsageChart from "../../components/charts/AssetUsageChart";
import CategoryChart from "../../components/charts/CategoryChart";
import BookingTrendChart from "../../components/charts/BookingTrendChart";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);

    const [usage, setUsage] = useState([]);

    const [categories, setCategories] = useState([]);

    const [trend, setTrend] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const statsRes = await api.get("/assets/analytics/stats");

        const usageRes = await api.get("/assets/analytics/most-used");

        const catRes = await api.get("/assets/analytics/categories");

        const trendRes = await api.get("/assets/analytics/trend");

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
    };

    if (!stats) return <div>Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-4xl font-bold mb-8">Analytics Dashboard</h1>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="p-5 border rounded">
                    <h3>Total Assets</h3>

                    <p className="text-3xl font-bold">{stats.totalAssets}</p>
                </div>

                <div className="p-5 border rounded">
                    <h3>Available Assets</h3>

                    <p className="text-3xl font-bold">{stats.availableAssets}</p>
                </div>

                <div className="p-5 border rounded">
                    <h3>Active Bookings</h3>

                    <p className="text-3xl font-bold">{stats.activeBookings}</p>
                </div>

                <div className="p-5 border rounded">
                    <h3>Overdue Assets</h3>

                    <p className="text-3xl font-bold">{stats.overdueAssets}</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="border rounded p-4">
                    <h2 className="text-xl font-semibold mb-4">Most Used Assets</h2>

                    <AssetUsageChart data={usage} />
                </div>

                <div className="border rounded p-4">
                    <h2 className="text-xl font-semibold mb-4">Asset Categories</h2>

                    <CategoryChart data={categories} />
                </div>
            </div>

            <div className="border rounded p-4 mt-8">
                <h2 className="text-xl font-semibold mb-4">Bookings Over Time</h2>

                <BookingTrendChart data={trend} />
            </div>
        </div>
    );
};

export default AdminDashboard;
