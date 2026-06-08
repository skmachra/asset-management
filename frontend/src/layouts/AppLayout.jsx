import React from "react";
import Navbar from "../components/common/Navbar";
const AppLayout = ({ user, children }) => {
    return (
        <>
            <Navbar user={user} />

            <main>{children}</main>
        </>
    );
};

export default AppLayout;
