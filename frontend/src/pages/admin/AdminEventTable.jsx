import { useState } from "react";
import {
    readOrganizerEvents,
    saveOrganizerEvents
} from "../events/organizerEventData.js";
import "./AdminEventTable.css";

// Reuses the Event Management preview data until the Events API is ready.
export default function AdminEventTable() {
    const [events, setEvents] = useState(readOrganizerEvents);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    const term = search.trim().toLowerCase();
    const visible = events.filter(({ title, category }) =>
        `${title} ${category}`.toLowerCase().includes(term)
    );

    function togglePublication(target) {
        const status = target.status === "Published" ? "Unpublished" : "Published";
        const updated = events.map((event) =>
            event.id === target.id ? { ...event, status } : event
        );

        try {
            saveOrganizerEvents(updated);
            setEvents(updated);
            setMessage(`${target.title} is now ${status.toLowerCase()} in preview.`);
        } catch {
            setMessage("Unable to update the publication status.");
        }
    }

    return (
        <section className="admin-events">
            <div className="admin-events-toolbar">
                <h2>Events</h2>
                <input
                    type="search"
                    aria-label="Search events"
                    placeholder="Search events"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <span>{visible.length} records</span>
                <p role="status">{message}</p>
            </div>

            <div className="admin-events-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Event</th><th>Date</th><th>Tickets</th>
                            <th>Status</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visible.map((event) => (
                            <tr key={event.id}>
                                <td>
                                    <strong>{event.title}</strong>
                                    <small>{event.category}</small>
                                </td>
                                <td>{event.date}</td>
                                <td>{event.sold} / {event.capacity}</td>
                                <td>{event.status}</td>
                                <td>
                                    <a href={`/organizer/events/${event.id}/edit`}>Edit</a>
                                    <button type="button" onClick={() => togglePublication(event)}>
                                        {event.status === "Published" ? "Unpublish" : "Publish"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {visible.length === 0 && (
                            <tr><td colSpan="5">No events found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
