
import { useEffect, useState } from "react";
import {
    events,
    readSavedEvents,
    writeSavedEvents
} from "./eventData.js";

import "./DiscoverEventsPage.css";
import "./EventDetailsPage.css";

function EventDetailsPage({ eventId }) {

    const event = events.find(
        (item) => String(item.id) === String(eventId)
    );

    const [savedEvents, setSavedEvents] =
        useState(readSavedEvents);

    const [message, setMessage] = useState("");

    useEffect(() => {
        writeSavedEvents(savedEvents);
    }, [savedEvents]);

    const isSaved = savedEvents.includes(event?.id);

    function handleSaveEvent() {

        if (!event) return;

        setSavedEvents((previous) =>
            previous.includes(event.id)
                ? previous.filter((id) => id !== event.id)
                : [...previous, event.id]
        );
    }

    function handleBooking() {

        setMessage(
            "Ticket booking will be available when the Booking Management module is connected."
        );
    }

    return (

        <div className="eh-discover eh-details-page">

            {/* Navigation Bar */}

            <header className="eh-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">EH</span>

                    Event<span>Hub</span>

                </a>

                <nav
                    className="eh-navigation"
                    aria-label="Attendee navigation"
                >

                    <button
                        className="eh-active"
                        onClick={() =>
                            window.location.assign("/discover")
                        }
                    >
                        Discover
                    </button>

                    <button
                        onClick={() =>
                            setMessage(
                                "My Bookings will be connected later."
                            )
                        }
                    >
                        My bookings
                    </button>

                    <button
                        onClick={() =>
                            window.location.assign(
                                "/discover?saved=true"
                            )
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
                        onClick={() =>
                            setMessage(
                                "Sign In will be connected later."
                            )
                        }
                    >
                        Sign in
                    </button>

                </div>

            </header>

            <main className="eh-container eh-details-container">

                <a
                    className="eh-back-link"
                    href="/discover"
                >
                    ‹ Discover events
                </a>

                {message && (

                    <div
                        className="eh-message"
                        role="status"
                    >

                        <span>{message}</span>

                        <button
                            aria-label="Close message"
                            onClick={() => setMessage("")}
                        >
                            ×
                        </button>

                    </div>

                )}

                {!event ? (

                    <section className="eh-empty-state">

                        <h2>Event not found</h2>

                        <p>
                            The requested event is unavailable.
                        </p>

                        <a href="/discover">
                            Return to Discover Events
                        </a>

                    </section>

                ) : (

                    <div className="eh-details-grid">

                        {/* Event Information */}

                        <section className="eh-event-main">

                            <img
                                className="eh-details-image"
                                src={event.image}
                                alt={event.title}
                            />

                            <div className="eh-event-heading">

                                <span className="eh-event-category">

                                    {event.category}

                                </span>

                                <h1>{event.title}</h1>

                                <p className="eh-event-info">

                                    <span aria-hidden="true">
                                        ▢
                                    </span>

                                    {event.date}

                                </p>

                                <p className="eh-event-info">

                                    <span aria-hidden="true">
                                        ⌖
                                    </span>

                                    {event.venue}

                                </p>

                            </div>

                            {/* About Section */}

                            <section className="eh-about-section">

                                <h2>About this event</h2>

                                <p>{event.description}</p>

                            </section>

                            {/* Event Schedule */}

                            <section className="eh-schedule-section">

                                <h2>Event schedule</h2>

                                <div className="eh-schedule-list">

                                    {event.schedule.map(
                                        (item, index) => (

                                            <div
                                                className="eh-schedule-item"
                                                key={index}
                                            >

                                                <strong>
                                                    {item.activity}
                                                </strong>

                                                <span>
                                                    {item.time}
                                                </span>

                                            </div>

                                        )
                                    )}

                                </div>

                            </section>

                        </section>

                        {/* Tickets Section */}

                        <aside className="eh-ticket-panel">

                            <h2>Tickets</h2>

                            <div className="eh-ticket-price">

                                {event.price}

                            </div>

                            <p className="eh-ticket-availability">

                                {event.availableTickets} places available

                            </p>

                            <div className="eh-ticket-benefits">

                                <p>
                                    <span aria-hidden="true">✓</span>
                                    Digital demo ticket
                                </p>

                                <p>
                                    <span aria-hidden="true">✓</span>
                                    View booking in My bookings
                                </p>

                            </div>

                            <button
                                className="eh-primary-button eh-book-button"
                                onClick={handleBooking}
                            >
                                Book tickets
                            </button>

                            <button
                                className="eh-details-save-button"
                                onClick={handleSaveEvent}
                                aria-pressed={isSaved}
                            >

                                {isSaved
                                    ? "♥ Event saved"
                                    : "Save event"}

                            </button>

                            <div className="eh-ticket-notice">

                                Sample prices and availability.
                                No real payment is processed.

                            </div>

                        </aside>

                    </div>

                )}

            </main>

            <footer className="eh-footer">

                <strong>EventHub</strong>

                <span>
                    Event management platform · Demo event data
                </span>

            </footer>

        </div>

    );
}

export default EventDetailsPage;
