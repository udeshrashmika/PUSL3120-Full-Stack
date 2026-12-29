import { useState, useEffect, useRef } from "react";
import "./SchedulePreviewPages.css";

const events = [
    { title: "Sunset Sessions", category: "Music", date: "Sat, 23 Jan 2027", sold: 186, capacity: 500 },
    { title: "Future Forward 2027", category: "Technology", date: "Sat, 30 Jan 2027", sold: 124, capacity: 300 },
    { title: "Colombo Street Food Fest", category: "Food & Culture", date: "Sat, 6 Feb 2027", sold: 342, capacity: 800 }
];

const schedules = [
    { id: 1, event: "Sunset Sessions", activity: "Doors open", time: "17:00" },
    { id: 2, event: "Sunset Sessions", activity: "Live performances", time: "18:00" },
    { id: 3, event: "Future Forward 2027", activity: "Opening keynote", time: "09:00" },
    { id: 4, event: "Colombo Street Food Fest", activity: "Festival opens", time: "11:00" }
];

function formatTime(time) {
    const [hour, minute] = time.split(":").map(Number);
    return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}

function Workspace({ role = "Organizer", active, children }) {
    const menu = role === "Admin"
        ? ["Overview", "Users", "Events", "Categories", "Venues", "Bookings", "Reports", "Settings"]
        : ["Overview", "My events", "Ticket types", "Venues", "Schedules", "Bookings", "Reports", "Account settings"];

    const routes = role === "Admin"
        ? { Settings: "/admin/settings" }
        : {
            Overview: "/organizer/overview",
            Schedules: "/organizer/schedules",
            "Account settings": "/organizer/account-settings"
        };

    return (
        <div className="ks-shell">
            <header className="ks-header">
                <a className="ks-brand" href="/">
                    <span className="ks-logo">EH</span>
                    Event<span>Hub</span>
                </a>
                <strong>{role} workspace</strong>
                <span className="ks-role">{role}</span>
            </header>

            <div className="ks-layout">
                <aside className="ks-sidebar">
                    <h3>{role} workspace</h3>
                    <nav aria-label={`${role} navigation`}>
                        {menu.map((item) => routes[item] ? (
                            <a key={item} href={routes[item]}
                                className={active === item ? "ks-active" : ""}
                                aria-current={active === item ? "page" : undefined}>
                                {item}
                            </a>
                        ) : (
                            <span key={item}>{item}</span>
                        ))}
                    </nav>
                    <a href="/">Attendee site</a>
                    <p>Fictional data - UI preview</p>
                </aside>

                <main className="ks-main">
                    {children}
                </main>
            </div>
        </div>
    );
}

export function OrganizerOverviewPage() {
    const stats = [
        ["My events", "3", "3 published"],
        ["Tickets sold", "652", "Across all events"],
        ["Revenue", "LKR 808,200", "Illustrative ticket revenue"],
        ["Total capacity", "1,600", "Available event places"]
    ];

    return (
        <Workspace active="Overview">
            <div className="ks-heading">
                <div>
                    <h1>Organizer overview</h1>
                    <p>Manage your events and track their performance.</p>
                </div>
                <button className="ks-primary" disabled>+ Create event</button>
            </div>

            <div className="ks-stats">
                {stats.map(([label, value, detail]) => (
                    <article className="ks-panel" key={label}>
                        <p>{label}</p>
                        <h2>{value}</h2>
                        <small>{detail}</small>
                    </article>
                ))}
            </div>

            <div className="ks-overview-grid">
                <section className="ks-panel">
                    <h2>Booking activity</h2>
                    <p>Illustrative reservations by week</p>
                    <div className="ks-chart">
                        {[42, 75, 63, 102, 123, 149].map((value, index) => (
                            <div className="ks-chart-column" key={index}>
                                <div className="ks-chart-track">
                                    <span>{value}</span>
                                    <div className="ks-bar" style={{ height: `${value / 1.49}%` }} />
                                </div>
                                <small>W{index + 1}</small>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="ks-panel">
                    <h2>Upcoming events</h2>
                    {events.map((event) => (
                        <div className="ks-upcoming" key={event.title}>
                            <div>
                                <strong>{event.title}</strong>
                                <p>{event.date}</p>
                            </div>
                            <span className="ks-badge">Published</span>
                        </div>
                    ))}
                    <button className="ks-button" disabled>View events</button>
                </section>
            </div>

            <section className="ks-panel">
                <h2>Events</h2>
                <p>Track event information and publication status.</p>

                <div className="ks-table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Event</th>
                                <th>Date</th>
                                <th>Tickets</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((event) => (
                                <tr key={event.title}>
                                    <td><strong>{event.title}</strong><br /><small>{event.category}</small></td>
                                    <td>{event.date}</td>
                                    <td>{event.sold} / {event.capacity}</td>
                                    <td><span className="ks-badge">Published</span></td>
                                    <td>
                                        <button className="ks-button" disabled>Edit</button>
                                        <button className="ks-button" disabled>Unpublish</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </Workspace>
    );
}

function ScheduleModal({ item, onClose, onSave }) {
    const dialog = useRef(null);
    const [draft, setDraft] = useState(item);

    useEffect(() => {
        if (!dialog.current.open) dialog.current.showModal();
    }, []);

    function update(field, value) {
        setDraft((previous) => ({ ...previous, [field]: value }));
    }

    return (
        <dialog ref={dialog} className="ks-modal" onClose={onClose} aria-labelledby="schedule-modal-title">
            <h2 id="schedule-modal-title">{item.id ? "Edit schedule item" : "Add schedule"}</h2>
            <form onSubmit={(event) => {
                event.preventDefault();
                onSave(draft);
            }}>
                <label>
                    Event
                    <select value={draft.event} onChange={(event) => update("event", event.target.value)}>
                        {events.map((event) => <option key={event.title}>{event.title}</option>)}
                    </select>
                </label>
                <label>
                    Activity name
                    <input required value={draft.activity} onChange={(event) => update("activity", event.target.value)} />
                </label>
                <label>
                    Time
                    <input type="time" required value={draft.time} onChange={(event) => update("time", event.target.value)} />
                </label>
                <div className="ks-modal-actions">
                    <button className="ks-button" type="button" onClick={() => dialog.current.close()}>Cancel</button>
                    <button className="ks-primary" type="submit">Save</button>
                </div>
            </form>
        </dialog>
    );
}

export function OrganizerSchedulesPage() {
    const [records, setRecords] = useState(schedules);
    const [search, setSearch] = useState("");
    const [editing, setEditing] = useState(null);

    const filtered = records.filter((record) =>
        `${record.event} ${record.activity}`.toLowerCase().includes(search.toLowerCase())
    );

    function save(item) {
        setRecords((previous) => item.id
            ? previous.map((record) => record.id === item.id ? item : record)
            : [...previous, { ...item, id: Date.now() }]
        );
        setEditing(null);
    }

    return (
        <Workspace active="Schedules">
            <div className="ks-heading">
                <div>
                    <h1>Schedules</h1>
                    <p>Manage the agenda for each event.</p>
                </div>
                <button className="ks-primary" onClick={() =>
                    setEditing({ event: events[0].title, activity: "", time: "09:00" })
                }>+ Add schedule</button>
            </div>

            <section className="ks-panel">
                <h2>Schedules</h2>
                <p>Agenda items and activity times.</p>

                <div className="ks-search">
                    <input placeholder="Search schedules" aria-label="Search schedules"
                        value={search} onChange={(event) => setSearch(event.target.value)} />
                    <span>{filtered.length} records</span>
                </div>

                <div className="ks-table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>Event</th><th>Activity</th><th>Time</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((record) => (
                                <tr key={record.id}>
                                    <td>{record.event}</td>
                                    <td>{record.activity}</td>
                                    <td>{formatTime(record.time)}</td>
                                    <td>
                                        <button className="ks-button" onClick={() => setEditing(record)}>Edit</button>
                                        <button className="ks-button" disabled>Remove</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {editing && <ScheduleModal item={editing} onClose={() => setEditing(null)} onSave={save} />}
        </Workspace>
    );
}

function SettingsPage({ role }) {
    const [message, setMessage] = useState("");

    return (
        <Workspace role={role} active={role === "Admin" ? "Settings" : "Account settings"}>
            <div className="ks-heading">
                <div>
                    <h1>Account settings</h1>
                    <p>Manage your workspace preferences.</p>
                </div>
            </div>
            <section className="ks-panel">
                <h2>Workspace information</h2>

                <form onSubmit={(event) => {
                    event.preventDefault();
                    setMessage("Preferences saved for this UI preview.");
                }}>
                    <div className="ks-form-grid">
                        <label>
                            Display name
                            <input required defaultValue={`Demo ${role}`} />
                        </label>
                        <label>
                            Email address
                            <input type="email" required defaultValue={`${role.toLowerCase()}@example.test`} />
                        </label>
                    </div>
                    <label>
                        Time zone
                        <select defaultValue="Asia/Colombo">
                            <option>Asia/Colombo</option>
                            <option>UTC</option>
                        </select>
                    </label>

                    <div className="ks-modal-actions">
                        <button className="ks-primary" type="submit">Save preferences</button>
                    </div>
                    {message && <p role="status">{message}</p>}
                </form>
            </section>

            <section className="ks-panel">
                <h2>Session</h2>
                <p>Switch to the attendee experience at any time.</p>
                <a className="ks-button" href="/">Return to attendee site</a>
            </section>
        </Workspace>
    );
}

export function OrganizerAccountSettingsPage() {
    return <SettingsPage role="Organizer" />;
}

export function AdminSettingsPage() {
    return <SettingsPage role="Admin" />;
}
