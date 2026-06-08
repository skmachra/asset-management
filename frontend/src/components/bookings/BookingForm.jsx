import { useState } from "react";
import api from "../../api/axios";

const BookingForm = ({
    assetId,
    availableQuantity,
}) => {
    const [quantity, setQuantity] =
        useState(1);

    const [purpose, setPurpose] =
        useState("");

    const [startDate, setStartDate] =
        useState("");

    const [endDate, setEndDate] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const submitHandler =
        async (e) => {
            e.preventDefault();

            try {
                setLoading(true);

                await api.post(
                    "/bookings",
                    {
                        asset:
                            assetId,
                        quantity,
                        purpose,
                        startDate,
                        endDate,
                    }
                );

                alert(
                    "Booking request submitted"
                );

                setQuantity(1);
                setPurpose("");
                setStartDate("");
                setEndDate("");
            } catch (error) {
                alert(
                    error.response
                        ?.data
                        ?.message
                );
            } finally {
                setLoading(false);
            }
        };

    return (
        <form
            onSubmit={
                submitHandler
            }
            className="space-y-4"
        >
            <input
                type="number"
                min="1"
                max={
                    availableQuantity
                }
                value={quantity}
                onChange={(e) =>
                    setQuantity(
                        e.target.value
                    )
                }
                className="w-full border p-3 rounded"
            />

            <textarea
                placeholder="Purpose"
                value={purpose}
                onChange={(e) =>
                    setPurpose(
                        e.target.value
                    )
                }
                className="w-full border p-3 rounded"
                required
            />

            <input
                type="date"
                value={startDate}
                onChange={(e) =>
                    setStartDate(
                        e.target.value
                    )
                }
                className="w-full border p-3 rounded"
                required
            />

            <input
                type="date"
                value={endDate}
                onChange={(e) =>
                    setEndDate(
                        e.target.value
                    )
                }
                className="w-full border p-3 rounded"
                required
            />

            <button className="bg-black text-white px-6 py-3 rounded">
                {loading
                    ? "Submitting..."
                    : "Request Asset"}
            </button>
        </form>
    );
};

export default BookingForm;