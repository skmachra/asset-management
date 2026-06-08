import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";

const AddAsset = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        category: "",
        description: "",
        totalQuantity: "",
        status: "available",
    });

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const imageHandler = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setImage(file);

        setPreview(URL.createObjectURL(file));
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const fd = new FormData();

            fd.append("name", form.name);

            fd.append("category", form.category);

            fd.append("description", form.description);

            fd.append("totalQuantity", form.totalQuantity);

            fd.append("status", form.status);

            if (image) {
                fd.append("image", image);
            }

            await api.post("/assets", fd, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            navigate("/admin/assets");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create asset");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900">Add Asset</h1>

                        <p className="text-slate-600 mt-1">Create a new inventory item.</p>
                    </div>

                    <Link
                        to="/admin/assets"
                        className="px-4 py-2 bg-white rounded-lg shadow"
                    >
                        Back
                    </Link>
                </div>

                {/* Form Card */}

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submitHandler} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block mb-2 font-medium">Asset Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={changeHandler}
                                    placeholder="Canon DSLR Camera"
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Category</label>

                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={changeHandler}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                                    required
                                >
                                    <option value="">Select Category</option>

                                    <option value="Camera">Camera</option>

                                    <option value="Audio">Audio</option>

                                    <option value="Lighting">Lighting</option>

                                    <option value="Costume">Costume</option>

                                    <option value="Stage Prop">Stage Prop</option>

                                    <option value="Infrastructure">Infrastructure</option>

                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">Description</label>

                            <textarea
                                rows="4"
                                name="description"
                                value={form.description}
                                onChange={changeHandler}
                                placeholder="Describe the asset..."
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block mb-2 font-medium">Quantity</label>

                                <input
                                    type="number"
                                    min="1"
                                    name="totalQuantity"
                                    value={form.totalQuantity}
                                    onChange={changeHandler}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Status</label>

                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={changeHandler}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                >
                                    <option value="available">Available</option>

                                    <option value="maintenance">Maintenance</option>

                                    <option value="unavailable">Unavailable</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block mb-2 font-medium">Asset Image</label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={imageHandler}
                                className="w-full cursor-pointer border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />

                            {preview && (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="mt-4 h-48 w-full object-cover rounded-xl border"
                                />
                            )}
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition disabled:opacity-60"
                            >
                                {loading ? "Creating..." : "Create Asset"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddAsset;
