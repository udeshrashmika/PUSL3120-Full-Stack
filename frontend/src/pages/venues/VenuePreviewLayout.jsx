import "../events/DiscoverEventsPage.css";
import "./VenuePreview.css";

export function AttendeeHeader({ signedIn = false }) {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";

    return (

        <header className="eh-header">

            <a href="/discover" className="eh-brand">

                <span className="eh-logo">
                    EH
                </span>

                Event<span>Hub</span>

            </a>


            <nav
                className="eh-navigation"
                aria-label="Attendee navigation"
            >

                <button
                    className={
                        pathname === "/discover"
                            ? "eh-active"
                            : ""
                    }
                    onClick={() =>
                        window.location.assign("/discover")
                    }
                >
                    Discover
                </button>


                <button
                    className={
                        pathname === "/my-bookings"
                            ? "eh-active"
                            : ""
                    }
                    onClick={() =>
                        window.location.assign("/my-bookings")
                    }
                >
                    My bookings
                </button>


                <button
                    className={
                        pathname === "/saved-events"
                            ? "eh-active"
                            : ""
                    }
                    onClick={() =>
                        window.location.assign("/saved-events")
                    }
                >
                    Saved events
                </button>

            </nav>


            <div className="eh-account">

                <span className="eh-role">
                    Attendee
                </span>


                <button
                    className="eh-primary-button"
                    aria-label={
                        signedIn
                            ? "My profile"
                            : "Sign in"
                    }
                    onClick={() =>
                        window.location.assign(
                            signedIn
                                ? "/profile"
                                : "/sign-in"
                        )
                    }
                >

                    {signedIn ? "AM" : "Sign in"}

                </button>

            </div>

        </header>

    );

}


// Shared Footer

export function PreviewFooter() {

    return (

        <footer className="eh-footer">

            <strong>EventHub</strong>

            <span>

                Event management platform - Fictional UI preview

            </span>

        </footer>

    );

}


// Organizer Navigation

const organizerLinks = [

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


// Admin Navigation

const adminLinks = [

    {
        label: "Overview",
        path: "/admin"
    },

    {
        label: "Users",
        path: "/admin/users"
    },

    {
        label: "Events",
        path: "/admin/events"
    },

    {
        label: "Categories",
        path: "/admin/categories"
    },

    {
        label: "Venues",
        path: "/admin/venues"
    },

    {
        label: "Bookings",
        path: "/admin/bookings"
    },

    {
        label: "Reports",
        path: "/admin/reports"
    },

    {
        label: "Settings",
        path: "/admin/settings"
    }

];


// Shared Venue Workspace

export function VenueWorkspace({
    admin = false,
    children
}) {

    const role = admin ? "Admin" : "Organizer";

    const links = admin
        ? adminLinks
        : organizerLinks;

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";


    function isActive(path) {

        return (
            pathname === path ||
            (
                path !== "/admin" &&
                pathname.startsWith(`${path}/`)
            )
        );

    }


    return (

        <div className="eh-discover">

            {/* Workspace Header */}

            <header className="eh-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">
                        EH
                    </span>

                    Event<span>Hub</span>

                </a>


                <strong>

                    {role} workspace

                </strong>


                <div className="eh-account">

                    <span className="eh-role">

                        {role}

                    </span>

                </div>

            </header>


            {/* Workspace Layout */}

            <div className="vp-workspace">

                <aside className="vp-sidebar">

                    <h3>

                        {role} workspace

                    </h3>


                    <nav aria-label={`${role} navigation`}>

                        {links.map((link) => (

                            <button
                                key={link.path}
                                className={
                                    isActive(link.path)
                                        ? "vp-active"
                                        : ""
                                }
                                aria-current={
                                    isActive(link.path)
                                        ? "page"
                                        : undefined
                                }
                                onClick={() =>
                                    window.location.assign(link.path)
                                }
                            >

                                {link.label}

                            </button>

                        ))}


                        <button
                            onClick={() =>
                                window.location.assign("/discover")
                            }
                        >

                            Attendee site

                        </button>

                    </nav>


                    <small>

                        Fictional data - UI preview

                    </small>

                </aside>


                <main className="vp-workspace-main">

                    {children}

                </main>

            </div>

        </div>

    );

}