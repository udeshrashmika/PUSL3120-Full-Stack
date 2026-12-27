
import { useState } from "react";

import OrganizerLayout from "./OrganizerLayout.jsx";

import {
    readOrganizerEvents,
    saveOrganizerEvents
} from "./organizerEventData.js";

import "./MyEventsPage.css";

function MyEventsPage() {

    const [records, setRecords] =
        useState(readOrganizerEvents);

    const [keyword, setKeyword] = useState("");

    const [message, setMessage] = useState("");

    const filteredEvents = records.filter((event) => {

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

        const event = records.find(
            (item) => item.id === eventId
        );

        if (!event) return;

        const updatedStatus =
            event.status === "Published"
                ? "Unpublished"
                : "Published";

        const updatedRecords = records.map((item) =>

            item.id === eventId

                ? {
                    ...item,
                    status: updatedStatus
                }

                : item

        );

        try {

            saveOrganizerEvents(updatedRecords);

            setRecords(updatedRecords);

            setMessage(
                `${event.title} is now ${updatedStatus.toLowerCase()} in preview.`
            );

        } catch {

            setMessage(
                "Unable to update the publication status."
            );

        }
    }

    function handleEditEvent(event) {

        setMessage(
            "Edit Event page for " +
            event.title +
            " will be implemented next."
        );
    }

    return (

        <OrganizerLayout onNavigate={setMessage}>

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
                    onClick={() =>
                        window.location.assign(
                            "/organizer/events/create"
                        )
                    }
                >
                    + Create event
                </button>

            </div>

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

                            {filteredEvents.map((event) => (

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
                                        {event.sold} / {event.capacity}
                                    </td>

                                    <td>

                                        <span
                                            className={
                                                event.status === "Published"
                                                    ? "eh-status-badge eh-published"
                                                    : "eh-status-badge eh-unpublished"
                                            }
                                        >

                                            {event.status}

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

                                                {event.status === "Published"
                                                    ? "Unpublish"
                                                    : "Publish"}

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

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

        </OrganizerLayout>

    );
}

export default MyEventsPage;
