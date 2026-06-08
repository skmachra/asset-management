import { useEffect, useState } from "react";

import api from "../../api/axios";

const Allocations = () => {
    const [allocations, setAllocations] = useState([]);

    useEffect(() => {
        fetchAllocations();
    }, []);

    const fetchAllocations = async () => {
        const { data } = await api.get("/bookings/active");

        setAllocations(data);
    };

    const returnAsset = async (id) => {
        await api.put(`/bookings/${id}/return`);

        fetchAllocations();
    };

    const issueAsset = async (id) => {
        await api.put(`/bookings/${id}/issue`);

        fetchAllocations();
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Active Allocations</h1>

            {allocations.map((item) => (
                <div key={item._id} className="border p-4 rounded mb-4">
                    <h2>{item.asset?.name}</h2>

                    <p>User: {item.user?.name}</p>

                    <p>Status: {item.status}</p>

                    {item.status === "approved" && (
                        <button
                            onClick={() => issueAsset(item._id)}
                            className="bg-green-600 text-white px-4 py-2 rounded mt-2"
                        >
                            Issue
                        </button>
                    )}

                    {(item.status === "issued" || item.status === "overdue") && (
                        <button
                            onClick={() => returnAsset(item._id)}
                            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
                        >
                            Return
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Allocations;
