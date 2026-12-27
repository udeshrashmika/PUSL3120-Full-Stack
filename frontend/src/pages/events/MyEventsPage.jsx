
import { useState } from "react";
import { events } from "./eventData.js";

import "./DiscoverEventsPage.css";
import "./MyEventsPage.css";

const ticketSummary = {
    1: { sold: 186, capacity: 500 },
    2: { sold: 124, capacity: 300 },
    3: { sold: 342, capacity: 800 }
};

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

function MyEventsPage() {

    const [keyword, setKeyword] = useState("");

    const [publishedIds, setPublishedIds] = useState(
        () => events.map((event) => event.id)
    );

    const [message, setMessage] = useState("");

    const filteredEvents = events.filter((event) => {

        const searchText = (
            event.title + " " +
            event.category + " " +
            event.venue
        ).toLowerCase();

        return searchText.includes(
            keyword.trim().toLowerCase()
        );
    });

    function togglePublication(eventId) {

        const event = events.find(
            (item) => item.id === eventId
        );

        const isPublished =
            publishedIds.includes(eventId);

        setPublishedIds((previous) =>

            previous.includes(eventId)

                ? previous.filter((id) => id !== eventId)

                : [...previous, eventId]

        );

        setMessage(
            event.title +
            (isPublished
                ? " unpublished in preview."
                : " published in preview.")
        );
    }

    function handleNavigation(item) {

        if (item === "My events") {
            setMessage("");
            return;
        }

        setMessage(
            item + " will be connected later."
        );
    }

    function handleCreateEvent() {

        setMessage(
            "Create Event page will be implemented next."
        );
    }

    function handleEditEvent(event) {

        setMessage(
            "Edit Event page for " +
            event.title +
            " will be implemented later."
        );
    }

    return (

        <div className="eh-discover eh-organizer-page">

            {/* Top Navigation */}

            <header className="eh-header eh-organizer-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">
                        EH
                    </span>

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
                                key={item}
                                className={
                                    item === "My events"
                                        ? "eh-sidebar-button eh-sidebar-active"
                                        : "eh-sidebar-button"
                                }
                                aria-current={
                                    item === "My events"
                                        ? "page"
                                        : undefined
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

                {/* Main Workspace */}

                <main className="eh-organizer-main">

                    <div className="eh-organizer-heading">

                        <div>

                            <h1>My events</h1>

                            <p>
                                Manage event listings,
                                schedules and availability.
                            </p>

                        </div>

                        <button
                            className="eh-primary-button eh-create-event"
                            onClick={handleCreateEvent}
                        >
                            + Create event
                        </button>

                    </div>

                    {/* Notifications */}

                    {message && (

                        <div className="eh-message" role="status">

                            <span>{message}</span>

                            <button
                                aria-label="Close message"
                                onClick={() => setMessage("")}
                            >
                                ×
                            </button>

                        </div>

                    )}

                    {/* Event Management Panel */}

                    <section className="eh-management-panel">

                        <div className="eh-management-header">

                            <h2>Events</h2>

                            <p>
                                Track event information and
                                publication status.
                            </p>

                            <div className="eh-management-toolbar">

                                <div className="eh-management-search">

                                    <span aria-hidden="true">
                                        ⌕
                                    </span>

                                    <input
                                        type="search"
                                        placeholder="Search events"
                                        aria-label="Search events"
                                        value={keyword}
                                        onChange={(event) =>
                                            setKeyword(event.target.value)
                                        }
                                    />

                                </div>

                                <span
                                    className="eh-record-count"
                                    aria-live="polite"
                                >
                                    {filteredEvents.length} records
                                </span>

                            </div>

                        </div>

                        {/* Event Table */}

                        <div className="eh-table-wrapper">

                            <table className="eh-events-table">

                                <thead>

                                    <tr>
                                        <th scope="col">Event</th>
                                        <th scope="col">Date</th>
                                        <th scope="col">Tickets</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredEvents.map((event) => {

                                        const isPublished =
                                            publishedIds.includes(event.id);

                                        const tickets =
                                            ticketSummary[event.id];

                                        return (

                                            <tr key={event.id}>

                                                <td>

                                                    <div className="eh-table-event">

                                                        <img
                                                            src={event.image}
                                                            alt=""
                                                        />

                                                        <div>

                                                            <strong>
                                                                {event.title}
                                                            </strong>

                                                            <span>
                                                                {event.category}
                                                            </span>

                                                        </div>

                                                    </div>

                                                </td>

                                                <td>
                                                    {event.date.split(" · ")[0]}
                                                </td>

                                                <td>

                                                    {tickets
                                                        ? `${tickets.sold} / ${tickets.capacity}`
                                                        : "—"}

                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            isPublished
                                                                ? "eh-status-badge eh-published"
                                                                : "eh-status-badge eh-unpublished"
                                                        }
                                                    >

                                                        {isPublished
                                                            ? "Published"
                                                            : "Unpublished"}

                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="eh-table-actions">

                                                        <button
                                                            className="eh-action-button"
                                                            onClick={() =>
                                                                handleEditEvent(event)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="eh-action-button"
                                                            onClick={() =>
                                                                togglePublication(event.id)
                                                            }
                                                        >

                                                            {isPublished
                                                                ? "Unpublish"
                                                                : "Publish"}

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    })}

                                </tbody>

                            </table>

                        </div>

                        {/* Empty State */}

                        {filteredEvents.length === 0 && (

                            <div className="eh-management-empty">

                                <h3>No events found</h3>

                                <p>
                                    Try a different search keyword.
                                </p>

                                <button
                                    className="eh-primary-button"
                                    onClick={() => setKeyword("")}
                                >
                                    Show all events
                                </button>

                            </div>

                        )}

                    </section>

                </main>

            </div>

        </div>

    );
}

export default MyEventsPage;
