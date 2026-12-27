
import "./DiscoverEventsPage.css";
import "./MyEventsPage.css";

const navigationItems = [
    "Overview",
    "My events",
    "Ticket types",
    "Venues",
    "Schedules",
    "Bookings",
    "Reports",
    "Account settings"
];

function OrganizerLayout({ children, onNavigate }) {

    function handleNavigation(item) {

        if (item === "My events") {

            window.location.assign("/organizer/events");

            return;
        }

        onNavigate?.(
            item + " will be connected later."
        );
    }

    return (

        <div className="eh-discover eh-organizer-page">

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
                                key={item}
                                className={
                                    item === "My events"
                                        ? "eh-sidebar-button eh-sidebar-active"
                                        : "eh-sidebar-button"
                                }
                                onClick={() =>
                                    handleNavigation(item)
                                }
                            >

                                <span
                                    className="eh-sidebar-icon"
                                    aria-hidden="true"
                                >
                                    ≡
                                </span>

                                {item}

                            </button>

                        ))}

                    </nav>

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

                <main className="eh-organizer-main">

                    {children}

                </main>

            </div>

        </div>

    );
}

export default OrganizerLayout;
