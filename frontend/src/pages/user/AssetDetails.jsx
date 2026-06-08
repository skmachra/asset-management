import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
} from "react-router-dom";

import api from "../../api/axios";

import BookingForm from "../../components/bookings/BookingForm";

const AssetDetails = () => {
    const { id } = useParams();

    const [asset, setAsset] =
        useState(null);

    useEffect(() => {
        fetchAsset();
    }, []);

    const fetchAsset =
        async () => {
            const { data } =
                await api.get(
                    `/assets/${id}`
                );

            setAsset(data);
        };

    if (!asset)
        return (
            <p>Loading...</p>
        );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">
                {asset.name}
            </h1>

            {asset.image && (
                <img
                    src={`http://localhost:5000${asset.image}`}
                    alt={
                        asset.name
                    }
                    className="w-full max-h-96 object-cover rounded mb-6"
                />
            )}

            <p className="mb-4">
                {
                    asset.description
                }
            </p>

            <p>
                Category:
                {
                    asset.category
                }
            </p>

            <p>
                Available:
                {
                    asset.availableQuantity
                }
            </p>

            <div className="mt-8">
                <BookingForm
                    assetId={
                        asset._id
                    }
                    availableQuantity={
                        asset.availableQuantity
                    }
                />
            </div>
        </div>
    );
};

export default AssetDetails;