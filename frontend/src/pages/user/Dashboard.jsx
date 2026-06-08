import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import api from "../../api/axios";

const Dashboard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        const res = await api.get("/bookings/dashboard");

        setData(res.data);
    };

    if (!data) return <div className="p-6">Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-4xl font-bold mb-8">User Dashboard</h1>

            {/* Cards */}

            <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="border rounded p-5">
                    <h3>Total Requests</h3>

                    <p className="text-3xl font-bold">{data.totalRequests}</p>
                </div>

                <div className="border rounded p-5">
                    <h3>Pending</h3>

                    <p className="text-3xl font-bold">{data.pendingRequests}</p>
                </div>

                <div className="border rounded p-5">
                    <h3>Active Assets</h3>

                    <p className="text-3xl font-bold">{data.activeAssets}</p>
                </div>

                <div className="border rounded p-5">
                    <h3>Returned</h3>

                    <p className="text-3xl font-bold">{data.returnedAssets}</p>
                </div>
            </div>

            {/* Quick Actions */}

            <div className="flex gap-4 mb-8">
                <Link to="/assets" className="bg-black text-white px-5 py-3 rounded">
                    Browse Assets
                </Link>

                <Link
                    to="/my-bookings"
                    className="bg-blue-600 text-white px-5 py-3 rounded"
                >
                    My Requests
                </Link>

                <Link
                    to="/history"
                    className="bg-green-600 text-white px-5 py-3 rounded"
                >
                    History
                </Link>
            </div>

            {/* Recent Requests */}

            <div className="border rounded p-5">
                <h2 className="text-2xl font-bold mb-4">Recent Requests</h2>

                <div className="space-y-3">
                    {data.recentBookings.map((booking) => (
                        <div key={booking._id} className="border rounded p-3">
                            <h3 className="font-semibold">{booking.asset?.name}</h3>

                            <p>Status: {booking.status}</p>

                            <p>Quantity: {booking.quantity}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
