import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";


const BookingForm = ({ assetId, assetName, availableQuantity }) => {
    const [quantity, setQuantity] = useState(1);

    const [purpose, setPurpose] = useState("");

    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const navigate = useNavigate();
    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            setError("");

            setMessage("");

            await api.post("/bookings", {
                asset: assetId,
                quantity,
                purpose,
                startDate,
                endDate,
            });

            setMessage("Booking request submitted successfully.");

            setQuantity(1);

            setPurpose("");

            setStartDate("");

            setEndDate("");
            setTimeout(() => {
                navigate("/my-bookings");
            }, 1000);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to submit booking.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="mb-8">
                <h2 className="text-3xl font-bold">Request Resource</h2>

                <p className="text-slate-500 mt-2">
                    Submit a booking request for
                    {` ${assetName}`}
                </p>
            </div>

            {message && (
                <div className="mb-6 bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                    {message}
                </div>
            )}

            {error && (
                <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                    {error}
                </div>
            )}

            <form onSubmit={submitHandler} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block mb-2 font-medium">Quantity</label>

                        <input
                            type="number"
                            min="1"
                            max={availableQuantity}
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3"
                            required
                        />

                        <p className="text-sm text-slate-500 mt-2">
                            Available: {availableQuantity}
                        </p>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Purpose</label>

                        <input
                            type="text"
                            value={purpose}
                            onChange={(e) => setPurpose(e.target.value)}
                            placeholder="Event, Photography, Workshop..."
                            className="w-full border border-slate-300 rounded-xl px-4 py-3"
                            required
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block mb-2 font-medium">Start Date</label>

                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">End Date</label>

                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer bg-slate-900 text-white py-4 rounded-xl text-lg font-medium hover:bg-slate-800 transition"
                >
                    {loading ? "Submitting Request..." : "Submit Booking Request"}
                </button>
            </form>
        </div>
    );
};

export default BookingForm;
