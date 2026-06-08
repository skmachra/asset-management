import { useContext } from "react";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthContext } from "./context/AuthContext";

import AppLayout from "./layouts/AppLayout";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

import Home from "./pages/Home";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/user/Dashboard";
import Assets from "./pages/user/Assets";
import AssetDetails from "./pages/user/AssetDetails";
import MyBookings from "./pages/user/MyBookings";
import History from "./pages/user/History";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageAssets from "./pages/admin/ManageAssets";
import AddAsset from "./pages/admin/AddAsset";
import EditAsset from "./pages/admin/EditAsset";
import BookingRequests from "./pages/admin/BookingRequests";
import Allocations from "./pages/admin/Allocations";
import QRScanner from "./pages/admin/QRScanner";
import ScannedAsset from "./pages/admin/ScannedAsset";

function App() {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <AppLayout user={user}>
        <BrowserRouter>
            <Routes>
                {/* PUBLIC */}

                <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />

                <Route
                    path="/register"
                    element={user ? <Navigate to="/" /> : <Register />}
                />

                {/* USER */}

                <Route
                    path="/"
                    element={
                        <Home />
                    }
                />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute user={user}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/assets"
                    element={
                        <ProtectedRoute user={user}>
                            <Assets />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/assets/:id"
                    element={
                        <ProtectedRoute user={user}>
                            <AssetDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-bookings"
                    element={
                        <ProtectedRoute user={user}>
                            <MyBookings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/history"
                    element={
                        <ProtectedRoute user={user}>
                            <History />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN */}

                <Route
                    path="/admin"
                    element={
                        <AdminRoute user={user}>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/bookings"
                    element={
                        <AdminRoute user={user}>
                            <BookingRequests />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/admin/assets"
                    element={
                        <AdminRoute user={user}>
                            <ManageAssets />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/assets/add"
                    element={
                        <AdminRoute user={user}>
                            <AddAsset />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/assets/edit/:id"
                    element={
                        <AdminRoute user={user}>
                            <EditAsset />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/admin/allocations"
                    element={
                        <AdminRoute user={user}>
                            <Allocations />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/admin/scan"
                    element={
                        <AdminRoute user={user}>
                            <QRScanner />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/assets/scan/:id"
                    element={
                        <AdminRoute user={user}>
                            <ScannedAsset />
                        </AdminRoute>
                    }
                />

                {/* 404 */}

                <Route
                    path="*"
                    element={
                        <div className="flex justify-center items-center h-screen text-3xl font-bold">
                            404 | Page Not Found
                        </div>
                    }
                />
            </Routes>
        </BrowserRouter>
        </AppLayout>
    );
}

export default App;
