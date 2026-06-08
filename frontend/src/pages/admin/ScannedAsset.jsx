import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
} from "react-router-dom";

import api from "../../api/axios";

const ScannedAsset = () => {
    const { id } =
        useParams();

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
            <div>
                Loading...
            </div>
        );

    return (
        <div className="p-6">
            <h1 className="text-4xl font-bold">
                {asset.name}
            </h1>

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
        </div>
    );
};

export default ScannedAsset;