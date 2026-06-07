import { useState } from "react";

import api from "../../api/axios";

const Register = () => {
    const [name, setName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        const { data } =
            await api.post(
                "/auth/register",
                {
                    name,
                    email,
                    password,
                }
            );

        localStorage.setItem(
            "token",
            data.token
        );

        window.location = "/";
    };

    return (
        <form
            onSubmit={submitHandler}
        >
            <input
                placeholder="Name"
                value={name}
                onChange={(e) =>
                    setName(
                        e.target.value
                    )
                }
            />

            <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(
                        e.target.value
                    )
                }
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(
                        e.target.value
                    )
                }
            />

            <button>
                Register
            </button>
        </form>
    );
};

export default Register;