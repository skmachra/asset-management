import {
    createContext,
    useEffect,
    useState,
} from "react";

import api from "../api/axios";

export const AuthContext =
    createContext();

export const AuthProvider = ({
    children,
}) => {
    const [user, setUser] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const loadUser = async () => {
        try {
            const { data } =
                await api.get("/auth/me");

            setUser(data);
        } catch {
            localStorage.removeItem(
                "token"
            );
        }

        setLoading(false);
    };

    useEffect(() => {
        if (
            localStorage.getItem("token")
        ) {
            loadUser();
        } else {
            setLoading(false);
        }
    }, []);

    const login = (data) => {
        localStorage.setItem(
            "token",
            data.token
        );

        setUser(data);
    };

    const logout = () => {
        localStorage.removeItem(
            "token"
        );

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};