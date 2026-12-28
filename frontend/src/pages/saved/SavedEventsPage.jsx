import { useState } from "react";
import { events, readSavedEvents, writeSavedEvents } from "../events/eventData.js";
import "../auth/AuthLayout.css";
import "./SavedEventsPage.css";

export default function SavedEventsPage() {
    const [savedIds, setSavedIds] = useState(readSavedEvents);
    const saved = events.filter((event) => savedIds.includes(event.id));

    function removeSaved(eventId) {
        const updated = savedIds.filter((id) => id !== eventId);
        setSavedIds(updated);
        writeSavedEvents(updated);
    }

    return (
        <div className="auth-layout">
            <header className="auth-header">
                <a className="auth-brand" href="/discover">
                    <span className="auth-brand-icon" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </span>
                    <span>Event<span>Hub</span></span>
                </a>
                <nav className="auth-navigation" aria-label="Main navigation">
                    <a href="/discover">Discover</a>
                    <span>My bookings</span>
                    <a href="/saved-events" aria-current="page">Saved events</a>
                </nav>
            </header>

            <main className="saved-main">
                <div className="saved-heading">
                    <div>
                        <h1>Saved events</h1>
                        <p>Your favorite events in one place.</p>
                    </div>
                    <a className="saved-explore" href="/discover">Explore events</a>
                </div>

                {saved.length === 0 && (
                    <p role="status">
                        No saved events yet. Use the heart on an event to save it.
                    </p>
                )}

                <div className="saved-grid">
                    {saved.map((event) => (
                        <article className="saved-card" key={event.id}>
                            <img src={event.image} alt="" />
                            <button
                                type="button"
                                className="saved-heart"
                                aria-label={`Remove ${event.title} from saved events`}
                                onClick={() => removeSaved(event.id)}
                            >
                                &#9829;
                            </button>
                            <div className="saved-body">
                                <span>{event.category}</span>
                                <h2>{event.title}</h2>
                                <p>{event.date}</p>
                                <p>{event.venue}</p>
                                <div className="saved-footer">
                                    <strong>{event.price}</strong>
                                    <a href={`/events/${event.id}`}>View event</a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </main>
        </div>
    );
}
