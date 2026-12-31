import "./DiscoverEventsPage.css";
import "./MyEventsPage.css";

const navigationItems = [
    {
        label: "Overview",
        path: "/organizer/overview"
    },
    {
        label: "My events",
        path: "/organizer/events"
    },
    {
        label: "Ticket types",
        path: "/organizer/ticket-types"
    },
    {
        label: "Venues",
        path: "/organizer/venues"
    },
    {
        label: "Schedules",
        path: "/organizer/schedules"
    },
    {
        label: "Bookings",
        path: "/organizer/bookings"
    },
    {
        label: "Reports",
        path: "/organizer/reports"
    },
    {
        label: "Account settings",
        path: "/organizer/account-settings"
    }
];

function OrganizerLayout({ children }) {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";

    function isActive(item) {

        if (item.label === "Overview") {
            return pathname === "/organizer/overview";
        }

        if (item.label === "My events") {

            return (
                pathname === "/organizer" ||
                pathname === "/organizer/events" ||
                pathname.startsWith("/organizer/events/")
            );

        }

        if (item.label === "Ticket types") {

            return (
                pathname === "/organizer/tickets" ||
                pathname === "/organizer/ticket-types"
            );

        }

        return (
            pathname === item.path ||
            pathname.startsWith(`${item.path}/`)
        );

    }

    return (

        <div className="eh-discover eh-organizer-page">

            {/* Organizer Header */}

            <header className="eh-header eh-organizer-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">EH</span>

                    Event<span>Hub</span>

                </a>

                <span className="eh-workspace-title">

                    Organizer workspace

                </span>

                <div className="eh-account">

                    <span className="eh-role">

                        Organizer

                    </span>

                </div>

            </header>

            <div className="eh-organizer-layout">

                {/* Organizer Sidebar */}

                <aside className="eh-organizer-sidebar">

                    <p className="eh-sidebar-title">

                        Organizer workspace

                    </p>

                    <nav
                        className="eh-sidebar-navigation"
                        aria-label="Organizer navigation"
                    >

                        {navigationItems.map((item) => (

                            <button

                                key={item.label}

                                type="button"

                                className={
                                    isActive(item)
                                        ? "eh-sidebar-button eh-sidebar-active"
                                        : "eh-sidebar-button"
                                }

                                aria-current={
                                    isActive(item)
                                        ? "page"
                                        : undefined
                                }

                                onClick={() =>
                                    window.location.assign(item.path)
                                }

                            >

                                <span
                                    className="eh-sidebar-icon"
                                    aria-hidden="true"
                                >
                                    ≡
                                </span>

                                {item.label}

                            </button>

                        ))}

                    </nav>

                    {/* Return to Attendee Website */}

                    <div className="eh-sidebar-bottom">

                        <a
                            href="/discover"
                            className="eh-sidebar-button"
                        >

                            <span
                                className="eh-sidebar-icon"
                                aria-hidden="true"
                            >
                                ↗
                            </span>

                            Attendee site

                        </a>

                        <p>

                            Fictional data · UI preview

                        </p>

                    </div>

                </aside>

                {/* Dynamic Page Content */}

                <main className="eh-organizer-main">

                    {children}

                </main>

            </div>

        </div>

    );

}

export default OrganizerLayout;