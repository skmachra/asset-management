const Navbar = ({ user }) => {
    const logoutHandler = () => {
        localStorage.removeItem("token");

        window.location.href = "/login";
        window.location.reload();
    };

    const adminLinks = [
        {
            name: "Dashboard",
            path: "/admin",
        },
        {
            name: "Assets",
            path: "/admin/assets",
        },
        {
            name: "Requests",
            path: "/admin/bookings",
        },
    ];

    const userLinks = [
        {
            name: "Dashboard",
            path: "/dashboard",
        },
        {
            name: "Assets",
            path: "/assets",
        },
        {
            name: "My Requests",
            path: "/my-bookings",
        },
    ];
    let links = [];
    if (!user) {
        links = [{ name: "Login", path: "/login" }, { name: "Register", path: "/register" }];
    } else if (user.role === "admin") {
        links = adminLinks;
    } else {
        links = userLinks;
    }

    return (
        <header className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="h-16 flex items-center justify-between">
                    {/* Logo */}

                    <a
                        href={user?.role === "admin" ? "/admin" : "/dashboard"}
                        className="text-2xl font-bold"
                    >
                        AssetFlow
                    </a>

                    {/* Nav */}

                    <nav className="flex items-center gap-6">
                        {links.map((link) => (
                            <a
                                key={link.path}
                                href={link.path}
                                className="text-slate-600 hover:text-black font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* Right */}

                    {user && (
                        <div className="flex items-center gap-4">
                            <span className="hidden md:block text-sm text-slate-500">
                                {user?.name}
                            </span>

                            <button
                                onClick={logoutHandler}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
