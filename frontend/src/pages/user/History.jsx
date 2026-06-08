import {
    useEffect,
    useState,
} from "react";

import api from "../../api/axios";

const History = () => {
    const [history,
        setHistory] =
        useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory =
        async () => {
            const { data } =
                await api.get(
                    "/bookings/my"
                );

            setHistory(data);
        };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                Borrowing History
            </h1>

            {history.map(
                (booking) => (
                    <div
                        key={
                            booking._id
                        }
                        className="border rounded p-4 mb-3"
                    >
                        <h2>
                            {
                                booking
                                    .asset
                                    ?.name
                            }
                        </h2>

                        <p>
                            Status:
                            {" "}
                            {
                                booking.status
                            }
                        </p>

                        <p>
                            Quantity:
                            {" "}
                            {
                                booking.quantity
                            }
                        </p>
                    </div>
                )
            )}
        </div>
    );
};

export default History;