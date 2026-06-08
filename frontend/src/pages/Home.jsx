import { Link } from "react-router-dom";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

const Home = () => {
    const { user } = useContext(AuthContext);

    if (user) {
        return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} />;
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navbar */}

            <nav className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold">AssetFlow</h1>

                    <div className="flex gap-3">
                        <Link to="/login" className="px-4 py-2 border rounded-lg">
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="px-4 py-2 bg-slate-900 text-white rounded-lg"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}

            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-slate-900 mb-6">
                        Smart Asset Management & Resource Allocation
                    </h1>

                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10">
                        Manage inventory, streamline bookings, track resources, and improve
                        operational efficiency from a single platform.
                    </p>

                    <div className="flex justify-center gap-4">
                        <Link
                            to="/register"
                            className="bg-slate-900 text-white px-8 py-4 rounded-xl font-medium"
                        >
                            Get Started
                        </Link>

                        <Link
                            to="/login"
                            className="border px-8 py-4 rounded-xl font-medium"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}

            <section className="max-w-6xl mx-auto px-6 pb-24">
                <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-4xl font-bold">100+</h3>

                        <p className="text-slate-500 mt-2">Assets Managed</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-4xl font-bold">24/7</h3>

                        <p className="text-slate-500 mt-2">Availability Tracking</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-4xl font-bold">QR</h3>

                        <p className="text-slate-500 mt-2">Asset Operations</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="text-4xl font-bold">Real Time</h3>

                        <p className="text-slate-500 mt-2">Analytics</p>
                    </div>
                </div>
            </section>

            {/* Features */}

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-16">Key Features</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 border rounded-2xl">
                            <h3 className="text-xl font-semibold mb-3">
                                Inventory Management
                            </h3>

                            <p className="text-slate-600">
                                Track assets, categories, quantities, and availability in real
                                time.
                            </p>
                        </div>

                        <div className="p-8 border rounded-2xl">
                            <h3 className="text-xl font-semibold mb-3">Booking Workflow</h3>

                            <p className="text-slate-600">
                                Request, approve, issue, and return assets seamlessly.
                            </p>
                        </div>

                        <div className="p-8 border rounded-2xl">
                            <h3 className="text-xl font-semibold mb-3">Analytics</h3>

                            <p className="text-slate-600">
                                Gain insights through dashboards, charts, and utilization
                                reports.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}

            <footer className="bg-slate-900 text-white py-8 mt-20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    AssetFlow © 2026
                </div>
            </footer>
        </div>
    );
};

export default Home;
