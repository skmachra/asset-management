import {
    useEffect,
    useState,
} from "react";

import api from "../../api/axios";

const MyBookings = () => {
    const [bookings, setBookings] =
        useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings =
        async () => {
            const { data } =
                await api.get(
                    "/bookings/my"
                );

            setBookings(data);
        };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                My Requests
            </h1>

            <div className="space-y-4">
                {bookings.map(
                    (booking) => (
                        <div
                            key={
                                booking._id
                            }
                            className="border rounded p-4"
                        >
                            <h3 className="font-semibold">
                                {
                                    booking
                                        .asset
                                        ?.name
                                }
                            </h3>

                            <p>
                                Quantity:
                                {
                                    booking.quantity
                                }
                            </p>

                            <p>
                                Status:
                                {
                                    booking.status
                                }
                            </p>

                            <p>
                                Purpose:
                                {
                                    booking.purpose
                                }
                            </p>

                            <p>
                                From:
                                {new Date(
                                    booking.startDate
                                ).toLocaleDateString()}
                            </p>

                            <p>
                                To:
                                {new Date(
                                    booking.endDate
                                ).toLocaleDateString()}
                            </p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default MyBookings;