import "../auth/AuthLayout.css";
import "./AdminLayout.css";

const navigation = [
    {
        label: "Overview",
        href: "/admin"
    },
    {
        label: "Users",
        href: "/admin/users"
    },
    {
        label: "Events",
        href: "/admin/events"
    },
    {
        label: "Categories",
        href: "/admin/categories"
    },
    {
        label: "Venues",
        href: "/admin/venues"
    },
    {
        label: "Bookings",
        href: "/admin/bookings"
    },
    {
        label: "Reports",
        href: "/admin/reports"
    },
    {
        label: "Settings",
        href: "/admin/settings"
    }
];

export default function AdminLayout({ active, children }) {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";

    function isActive(label, href) {

        if (active) {
            return label === active;
        }

        if (label === "Overview") {
            return (
                pathname === "/admin" ||
                pathname === "/admin/dashboard"
            );
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );

    }

    return (

        <div className="auth-layout">

            {/* Admin Header */}

            <header className="auth-header">

                <a
                    className="auth-brand"
                    href="/admin"
                >

                    <span
                        className="auth-brand-icon"
                        aria-hidden="true"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>

                    <span>
                        Event<span>Hub</span>
                    </span>

                </a>

                <div className="auth-header-actions">

                    <span className="auth-role">
                        Admin
                    </span>

                </div>

            </header>

            <div className="eh-admin-body">

                {/* Admin Sidebar */}

                <aside className="eh-admin-sidebar">

                    <p>Admin workspace</p>

                    <nav aria-label="Admin navigation">

                        {navigation.map(({ label, href }) => (

                            <a

                                key={label}

                                href={href}

                                aria-current={
                                    isActive(label, href)
                                        ? "page"
                                        : undefined
                                }

                            >

                                {label}

                            </a>

                        ))}

                        <a href="/discover">
                            Attendee site
                        </a>

                    </nav>

                </aside>

                {/* Admin Page Content */}

                <main className="eh-admin-main">

                    {children}

                </main>

            </div>

        </div>

    );

}