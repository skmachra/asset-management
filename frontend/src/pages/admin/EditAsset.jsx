import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import api from "../../api/axios";

const EditAsset = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(true);

    const [image, setImage] =
        useState(null);

    const [form, setForm] =
        useState({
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

    const fetchAsset =
        async () => {
            try {
                const { data } =
                    await api.get(
                        `/assets/${id}`
                    );

                setForm({
                    name: data.name,
                    category:
                        data.category,
                    description:
                        data.description,
                    totalQuantity:
                        data.totalQuantity,
                    availableQuantity:
                        data.availableQuantity,
                    status:
                        data.status,
                });
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]:
                e.target.value,
        });
    };

    const submitHandler =
        async (e) => {
            e.preventDefault();

            try {
                const fd =
                    new FormData();

                Object.keys(
                    form
                ).forEach((key) => {
                    fd.append(
                        key,
                        form[key]
                    );
                });

                if (image) {
                    fd.append(
                        "image",
                        image
                    );
                }

                await api.put(
                    `/assets/${id}`,
                    fd,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    }
                );

                navigate(
                    "/admin/assets"
                );
            } catch (err) {
                console.log(err);
                alert(
                    err.response
                        ?.data
                        ?.message ||
                        "Update failed"
                );
            }
        };

    if (loading)
        return <p>Loading...</p>;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">
                Edit Asset
            </h1>

            <form
                onSubmit={
                    submitHandler
                }
                className="space-y-4"
            >
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={
                        changeHandler
                    }
                    className="w-full border p-3 rounded"
                />

                <input
                    type="text"
                    name="category"
                    value={
                        form.category
                    }
                    onChange={
                        changeHandler
                    }
                    className="w-full border p-3 rounded"
                />

                <textarea
                    name="description"
                    value={
                        form.description
                    }
                    onChange={
                        changeHandler
                    }
                    className="w-full border p-3 rounded"
                />

                <input
                    type="number"
                    name="totalQuantity"
                    value={
                        form.totalQuantity
                    }
                    onChange={
                        changeHandler
                    }
                    className="w-full border p-3 rounded"
                />

                <input
                    type="number"
                    name="availableQuantity"
                    value={
                        form.availableQuantity
                    }
                    onChange={
                        changeHandler
                    }
                    className="w-full border p-3 rounded"
                />

                <select
                    name="status"
                    value={
                        form.status
                    }
                    onChange={
                        changeHandler
                    }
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
                            e.target
                                .files[0]
                        )
                    }
                />

                <button className="bg-black text-white px-6 py-3 rounded">
                    Update Asset
                </button>
            </form>
        </div>
    );
};

export default EditAsset;