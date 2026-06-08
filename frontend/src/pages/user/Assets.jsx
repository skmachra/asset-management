import {
    useEffect,
    useState,
} from "react";
import { Link } from "react-router-dom";

import api from "../../api/axios";

const Assets = () => {
    const [assets, setAssets] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [category, setCategory] =
        useState("");

    useEffect(() => {
        fetchAssets();
    }, [search, category]);

    const fetchAssets =
        async () => {
            const { data } =
                await api.get(
                    `/assets?search=${search}&category=${category}`
                );

            setAssets(data);
        };

    return (
        <div>
            <input
                placeholder="Search"
                value={search}
                onChange={(e) =>
                    setSearch(
                        e.target.value
                    )
                }
            />

            <select
                value={category}
                onChange={(e) =>
                    setCategory(
                        e.target.value
                    )
                }
            >
                <option value="">
                    All
                </option>

                <option value="Camera">
                    Camera
                </option>

                <option value="Audio">
                    Audio
                </option>

                <option value="Lighting">
                    Lighting
                </option>
            </select>

            {assets.map((a) => (
                <Link
                    key={a._id}
                    to={`/assets/${a._id}`}
                >
                    <div key={a._id}>
                        <h3>{a.name}</h3>

                        <p>
                            {
                                a.category
                            }
                        </p>

                        <p>
                            Available:
                            {
                                a.availableQuantity
                            }
                        </p>
                    </div></Link>
            ))}
        </div>
    );
};

export default Assets;