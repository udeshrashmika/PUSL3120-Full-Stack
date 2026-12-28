import { useState } from "react";
import musicImage from "../../assets/events/sunset-sessions.png";
import technologyImage from "../../assets/events/future-forward.png";
import "./BookingOverviewPages.css";

const bookings = [
    {
        id: "EH-10241",
        attendee: "Alex Morgan",
        event: "Future Forward 2027",
        date: "Sat, 30 Jan 2027 - 9:00 AM",
        location: "Colombo",
        quantity: 1,
        total: 1800,
        status: "Confirmed",
        image: technologyImage
    },
    {
        id: "EH-10242",
        attendee: "Alex Morgan",
        event: "Sunset Sessions",
        date: "Sat, 23 Jan 2027 - 6:00 PM",
        location: "Mount Lavinia",
        quantity: 2,
        total: 5000,
        status: "Confirmed",
        image: musicImage
    }
];

function Brand() {
    return (
        <a className="eh-brand" href="/discover">
            <span className="eh-logo">EH</span>
            Event<span>Hub</span>
        </a>
    );
}

export function MyBookingsPage() {
    return (
        <div className="eh-discover">
            <header className="eh-header">
                <Brand />
                <nav className="eh-navigation">
                    <button onClick={() => window.location.assign("/discover")}>Discover</button>
                    <button className="eh-active">My bookings</button>
                    <button disabled>Saved events</button>
                </nav>
                <div className="eh-account">
                    <span className="eh-role">Attendee</span>
                    <button className="eh-primary-button" disabled>Sign in</button>
                </div>
            </header>

            <main className="bo-main">
                <div className="bo-heading">
                    <div>
                        <h1>My bookings</h1>
                        <p>View and manage your event tickets.</p>
                    </div>
                    <a className="bo-primary" href="/discover">Explore events</a>
                </div>

                {bookings.map((booking) => (
                    <article className="bo-booking-card" key={booking.id}>
                        <img src={booking.image} alt={booking.event} />
                        <div className="bo-details">
                            <h2>{booking.event}</h2>
                            <span className="bo-status">{booking.status}</span>
                            <p>{booking.date} - {booking.location}</p>
                            <p>{booking.id} - {booking.quantity} ticket(s) - LKR {booking.total.toLocaleString()}</p>
                        </div>
                        <div className="bo-actions">
                            <button disabled>View ticket</button>
                            <button disabled>Cancel booking</button>
                        </div>
                    </article>
                ))}
            </main>

            <footer className="eh-footer">
                <strong>EventHub</strong>
                <span>Event management platform</span>
            </footer>
        </div>
    );
}

function WorkspaceBookings({ role, menu }) {
    const [search, setSearch] = useState("");

    const filtered = bookings.filter((booking) =>
        `${booking.id} ${booking.attendee} ${booking.event}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="eh-discover">
            <header className="eh-header bo-workspace-header">
                <Brand />
                <strong>{role} workspace</strong>
                <span className="eh-role">{role}</span>
            </header>

            <div className="bo-workspace">
                <aside className="bo-sidebar">
                    <h3>{role} workspace</h3>
                    {menu.map((item) => (
                        <div key={item} className={item === "Bookings" ? "bo-selected" : ""}>
                            {item}
                        </div>
                    ))}
                    <a href="/discover">Attendee site</a>
                    <p>Fictional data - UI preview</p>
                </aside>

                <main className="bo-dashboard">
                    <h1>Bookings</h1>
                    <p>View attendee reservations and booking status.</p>

                    <section className="bo-table-card">
                        <h2>Bookings</h2>
                        <p>Fictional reservations and demo bookings.</p>

                        <div className="bo-search">
                            <input aria-label="Search bookings" placeholder="Search bookings"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)} />
                            <span>{filtered.length} records</span>
                        </div>

                        <div className="bo-table-scroll">
                            <table>
                                <thead>
                                    <tr>
                                        {["Booking", "Attendee", "Event", "Tickets", "Total", "Status", "Actions"].map((heading) =>
                                            <th key={heading}>{heading}</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((booking) => (
                                        <tr key={booking.id}>
                                            <td>{booking.id}</td>
                                            <td>{booking.attendee}</td>
                                            <td>{booking.event}</td>
                                            <td>{booking.quantity}</td>
                                            <td>LKR {booking.total.toLocaleString()}</td>
                                            <td><span className="bo-status">{booking.status}</span></td>
                                            <td className="bo-actions">
                                                <button disabled>View</button>
                                                <button disabled>Cancel</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}

export function OrganizerBookingsPage() {
    return <WorkspaceBookings role="Organizer" menu={["Overview", "My events", "Ticket types", "Venues", "Schedules", "Bookings", "Reports", "Account settings"]} />;
}

export function AdminBookingsPage() {
    return <WorkspaceBookings role="Admin" menu={["Overview", "Users", "Events", "Categories", "Venues", "Bookings", "Reports", "Settings"]} />;
}

