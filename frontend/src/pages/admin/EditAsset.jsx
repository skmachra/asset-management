import { useEffect, useState } from "react";

import { useNavigate, useParams, Link } from "react-router-dom";

import api from "../../api/axios";

const EditAsset = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [currentImage, setCurrentImage] = useState("");

    const [form, setForm] = useState({
        name: "",
        category: "",
        description: "",
        totalQuantity: "",
        availableQuantity: "",
        status: "",
    });

    useEffect(() => {
        fetchAsset();
    }, []);

    const fetchAsset = async () => {
        try {
            const { data } = await api.get(`/assets/${id}`);

            setForm({
                name: data.name,
                category: data.category,
                description: data.description,
                totalQuantity: data.totalQuantity,
                availableQuantity: data.availableQuantity,
                status: data.status,
            });

            if (data.image) {
                setCurrentImage(`${import.meta.env.VITE_API_URL}${data.image}`);
            }
        } catch (err) {
            setError("Failed to load asset");
        } finally {
            setLoading(false);
        }
    };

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
            setSaving(true);

            setError("");

            const fd = new FormData();

            Object.keys(form).forEach((key) => {
                fd.append(key, form[key]);
            });

            if (image) {
                fd.append("image", image);
            }

            await api.put(`/assets/${id}`, fd, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            navigate("/admin/assets");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update asset");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <div className="text-xl font-semibold">Loading Asset...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}

                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900">Edit Asset</h1>

                        <p className="text-slate-600 mt-1">
                            Update asset details and inventory.
                        </p>
                    </div>

                    <Link
                        to="/admin/assets"
                        className="bg-white px-4 py-2 rounded-lg shadow"
                    >
                        Back
                    </Link>
                </div>

                {/* Card */}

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
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                >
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
                                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                            />
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div>
                                <label className="block mb-2 font-medium">Total Quantity</label>

                                <input
                                    type="number"
                                    name="totalQuantity"
                                    value={form.totalQuantity}
                                    onChange={changeHandler}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Available</label>

                                <input
                                    type="number"
                                    name="availableQuantity"
                                    value={form.availableQuantity}
                                    onChange={changeHandler}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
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
                            <label className="block mb-2 font-medium">Update Image</label>

                            <input type="file" accept="image/*" onChange={imageHandler} className="w-full cursor-pointer border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"/>

                            <div className="grid md:grid-cols-2 gap-6 mt-4">
                                {currentImage && (
                                    <div>
                                        <p className="text-sm text-slate-500 mb-2">Current Image</p>

                                        <img
                                            src={currentImage}
                                            alt="Current"
                                            className="h-56 w-full object-cover rounded-xl border"
                                        />
                                    </div>
                                )}

                                {preview && (
                                    <div>
                                        <p className="text-sm text-slate-500 mb-2">New Image</p>

                                        <img
                                            src={preview}
                                            alt="Preview"
                                            className="h-56 w-full object-cover rounded-xl border"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition disabled:opacity-60"
                            >
                                {saving ? "Updating..." : "Update Asset"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditAsset;
