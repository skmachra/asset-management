import { useState } from "react";

import api from "../../api/axios";

const Login = () => {
    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        const { data } =
            await api.post(
                "/auth/login",
                {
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
                Login
            </button>
        </form>
    );
};

export default Login;