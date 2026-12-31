import "../events/DiscoverEventsPage.css";
import "./VenuePreview.css";

export function AttendeeHeader({ signedIn = false, onNotice }) {
    return (
        <header className="eh-header">
            <a href="/discover" className="eh-brand">
                <span className="eh-logo">EH</span>
                Event<span>Hub</span>
            </a>

            <nav className="eh-navigation" aria-label="Attendee navigation">
                <button onClick={() => window.location.assign("/discover")}>
                    Discover
                </button>
                <button onClick={onNotice}>My bookings</button>
                <button onClick={onNotice}>Saved events</button>
            </nav>

            <div className="eh-account">
                <span className="eh-role">Attendee</span>
                <button className="eh-primary-button" onClick={onNotice}>
                    {signedIn ? "AM" : "Sign in"}
                </button>
            </div>
        </header>
    );
}

export function PreviewFooter() {
    return (
        <footer className="eh-footer">
            <strong>EventHub</strong>
            <span>Event management platform - Fictional UI preview</span>
        </footer>
    );
}

const organizerLinks = [
    "Overview",
    "My events",
    "Ticket types",
    "Venues",
    "Schedules",
    "Bookings",
    "Reports",
    "Account settings"
];

const adminLinks = [
    "Overview",
    "Users",
    "Events",
    "Categories",
    "Venues",
    "Bookings",
    "Reports",
    "Settings"
];

export function VenueWorkspace({ admin = false, children, onNotice }) {
    const role = admin ? "Admin" : "Organizer";
    const links = admin ? adminLinks : organizerLinks;

    return (
        <div className="eh-discover">
            <header className="eh-header">
                <a className="eh-brand" href="/discover">
                    <span className="eh-logo">EH</span>
                    Event<span>Hub</span>
                </a>

                <strong>{role} workspace</strong>

                <div className="eh-account">
                    <span className="eh-role">{role}</span>
                </div>
            </header>

            <div className="vp-workspace">
                <aside className="vp-sidebar">
                    <h3>{role} workspace</h3>

                    <nav aria-label={`${role} navigation`}>
                        {links.map((link) => (
                            <button
                                key={link}
                                className={link === "Venues" ? "vp-active" : ""}
                                aria-current={link === "Venues" ? "page" : undefined}
                                onClick={link === "Venues" ? undefined : onNotice}
                            >
                                {link}
                            </button>
                        ))}

                        <button
                            onClick={() => window.location.assign("/discover")}
                        >
                            Attendee site
                        </button>
                    </nav>

                    <small>Fictional data - UI preview</small>
                </aside>

                <main className="vp-workspace-main">
                    {children}
                </main>
            </div>
        </div>
    );
}
