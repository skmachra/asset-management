import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
    const [loading, setLoading] = useState(false);

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const fd = new FormData();

            fd.append("name", form.name);
            fd.append("category", form.category);
            fd.append("description", form.description);
            fd.append(
                "totalQuantity",
                form.totalQuantity
            );
            fd.append("status", form.status);

            if (image) {
                fd.append("image", image);
            }

            await api.post("/assets", fd, {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            });

            navigate("/admin/assets");
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.message ||
                    "Failed to create asset"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">
                Add Asset
            </h1>

            <form
                onSubmit={submitHandler}
                className="space-y-4"
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Asset Name"
                    value={form.name}
                    onChange={changeHandler}
                    className="w-full border p-3 rounded"
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={changeHandler}
                    className="w-full border p-3 rounded"
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={changeHandler}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="number"
                    name="totalQuantity"
                    placeholder="Quantity"
                    value={form.totalQuantity}
                    onChange={changeHandler}
                    className="w-full border p-3 rounded"
                    required
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={changeHandler}
                    className="w-full border p-3 rounded"
                >
                    <option value="available">
                        Available
                    </option>

                    <option value="maintenance">
                        Maintenance
                    </option>

                    <option value="unavailable">
                        Unavailable
                    </option>
                </select>

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setImage(
                            e.target.files[0]
                        )
                    }
                    className="w-full"
                />

                <button
                    disabled={loading}
                    className="bg-black text-white px-6 py-3 rounded"
                >
                    {loading
                        ? "Creating..."
                        : "Create Asset"}
                </button>
            </form>
        </div>
    );
};

export default AddAsset;