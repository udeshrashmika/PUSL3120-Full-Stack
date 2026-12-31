import "./PreviewNavigation.css";

const navigation = {

    attendee: [
        ["Discover", "/discover"],
        ["My bookings", "/my-bookings"],
        ["Saved events", "/saved-events"],
        ["My profile", "/profile"],
        ["Password & security", "/account/security"],
        ["Sign in", "/sign-in"],
        ["Register", "/register"],
        ["Forgot password", "/forgot-password"]
    ],

    organizer: [
        ["Overview", "/organizer/overview"],
        ["My events", "/organizer/events"],
        ["Create event", "/organizer/events/create"],
        ["Ticket types", "/organizer/ticket-types"],
        ["Venues", "/organizer/venues"],
        ["Schedules", "/organizer/schedules"],
        ["Bookings", "/organizer/bookings"],
        ["Reports", "/organizer/reports"],
        ["Account settings", "/organizer/account-settings"]
    ],

    admin: [
        ["Overview", "/admin"],
        ["Users", "/admin/users"],
        ["Events", "/admin/events"],
        ["Categories", "/admin/categories"],
        ["Venues", "/admin/venues"],
        ["Bookings", "/admin/bookings"],
        ["Reports", "/admin/reports"],
        ["Settings", "/admin/settings"]
    ]

};


const workspaces = [
    ["attendee", "Attendee", "/discover"],
    ["organizer", "Organizer", "/organizer/overview"],
    ["admin", "Admin", "/admin"]
];


export default function PreviewNavigation() {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";

    const role = pathname.startsWith("/admin")
        ? "admin"
        : pathname.startsWith("/organizer")
            ? "organizer"
            : "attendee";

    return (

        <div className="eh-preview-navigation">

            <div className="eh-preview-rolebar">

                <span className="eh-preview-label">
                    EventHub UI Preview
                </span>

                {workspaces.map(([key, label, path]) => (

                    <a
                        key={key}
                        href={path}
                        className={role === key ? "selected" : ""}
                    >
                        {label}
                    </a>

                ))}

            </div>

            <nav
                className="eh-preview-links"
                aria-label={`${role} navigation`}
            >

                {navigation[role].map(([label, path]) => (

                    <a
                        key={path}
                        href={path}
                        className={pathname === path ? "active" : ""}
                        aria-current={
                            pathname === path ? "page" : undefined
                        }
                    >
                        {label}
                    </a>

                ))}

            </nav>

        </div>

    );

}