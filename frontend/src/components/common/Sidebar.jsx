import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <div className="w-64 min-h-screen border-r p-5">
            <h1 className="text-2xl font-bold mb-8">Asset Manager</h1>

            <div className="space-y-3">
                <Link to="/admin">Dashboard</Link>

                <Link to="/admin/assets">Assets</Link>

                <Link to="/admin/bookings">Requests</Link>

                <Link to="/admin/allocations">Allocations</Link>
            </div>
        </div>
    );
};

export default Sidebar;
