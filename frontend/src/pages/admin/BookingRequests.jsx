import {
    useEffect,
    useState,
} from "react";

import api from "../../api/axios";

const BookingRequests = () => {
    const [bookings, setBookings] =
        useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings =
        async () => {
            const { data } =
                await api.get(
                    "/bookings"
                );

            setBookings(data);
        };

    const approveBooking =
        async (id) => {
            try {
                await api.put(
                    `/bookings/${id}/approve`
                );

                fetchBookings();
            } catch (error) {
                alert(
                    error.response
                        ?.data
                        ?.message
                );
            }
        };

    const rejectBooking =
        async (id) => {
            try {
                await api.put(
                    `/bookings/${id}/reject`
                );

                fetchBookings();
            } catch (error) {
                alert(
                    error.response
                        ?.data
                        ?.message
                );
            }
        };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                Booking Requests
            </h1>

            <div className="space-y-4">
                {bookings.map(
                    (booking) => (
                        <div
                            key={
                                booking._id
                            }
                            className="border p-4 rounded"
                        >
                            <h2 className="font-bold">
                                {
                                    booking
                                        .asset
                                        ?.name
                                }
                            </h2>

                            <p>
                                User:
                                {" "}
                                {
                                    booking
                                        .user
                                        ?.name
                                }
                            </p>

                            <p>
                                Quantity:
                                {" "}
                                {
                                    booking.quantity
                                }
                            </p>

                            <p>
                                Purpose:
                                {" "}
                                {
                                    booking.purpose
                                }
                            </p>

                            <p>
                                Status:
                                {" "}
                                {
                                    booking.status
                                }
                            </p>

                            {booking.status ===
                                "pending" && (
                                <div className="flex gap-3 mt-3">
                                    <button
                                        onClick={() =>
                                            approveBooking(
                                                booking._id
                                            )
                                        }
                                        className="bg-green-600 text-white px-4 py-2 rounded"
                                    >
                                        Approve
                                    </button>

                                    <button
                                        onClick={() =>
                                            rejectBooking(
                                                booking._id
                                            )
                                        }
                                        className="bg-red-600 text-white px-4 py-2 rounded"
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default BookingRequests;