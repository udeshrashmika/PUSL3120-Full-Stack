
import { useEffect, useState } from "react";
import heroImage from "../../assets/events/discover-hero.png";

import {
    events,
    readSavedEvents,
    writeSavedEvents
} from "./eventData.js";

import "./DiscoverEventsPage.css";

const categories = [
    "Music",
    "Technology",
    "Food & Culture"
];

function DiscoverEventsPage() {

    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("");

    const [filters, setFilters] = useState({
        keyword: "",
        location: "",
        category: ""
    });

    const [savedEvents, setSavedEvents] =
        useState(readSavedEvents);

    const [savedOnly, setSavedOnly] = useState(
        () => new URLSearchParams(
            window.location.search
        ).get("saved") === "true"
    );

    const [message, setMessage] = useState("");

    useEffect(() => {
        writeSavedEvents(savedEvents);
    }, [savedEvents]);

    const filteredEvents = events.filter((event) => {

        const searchText = (
            event.title + " " +
            event.category + " " +
            event.venue
        ).toLowerCase();

        return (
            searchText.includes(
                filters.keyword.toLowerCase()
            ) &&
            (!filters.location ||
                event.location === filters.location) &&
            (!filters.category ||
                event.category === filters.category) &&
            (!savedOnly ||
                savedEvents.includes(event.id))
        );
    });

    function handleSearch(event) {

        event.preventDefault();

        setFilters({
            keyword: keyword.trim(),
            location,
            category
        });
    }

    function handleCategory(selectedCategory) {

        setCategory(selectedCategory);

        setFilters((previous) => ({
            ...previous,
            category: selectedCategory
        }));
    }

    function toggleSavedEvent(eventId) {

        setSavedEvents((previous) =>
            previous.includes(eventId)
                ? previous.filter((id) => id !== eventId)
                : [...previous, eventId]
        );
    }

    function resetFilters() {

        setKeyword("");
        setLocation("");
        setCategory("");
        setSavedOnly(false);

        setFilters({
            keyword: "",
            location: "",
            category: ""
        });
    }

    return (

        <div className="eh-discover">

            {/* Navigation Bar */}

            <header className="eh-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">
                        EH
                    </span>

                    Event<span>Hub</span>

                </a>

                <nav
                    className="eh-navigation"
                    aria-label="Attendee navigation"
                >

                    <button
                        className={!savedOnly ? "eh-active" : ""}
                        onClick={() => {
                            setSavedOnly(false);
                            setMessage("");
                        }}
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
                        className={savedOnly ? "eh-active" : ""}
                        onClick={() => {
                            setSavedOnly(true);
                            setMessage("");
                        }}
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

            <main className="eh-container">

                {/* Hero Section */}

                <section className="eh-hero">

                    <div className="eh-hero-content">

                        <p className="eh-hero-caption">
                            Discover events in Sri Lanka
                        </p>

                        <h1>
                            Make your next
                            <span>memory.</span>
                        </h1>

                        <p className="eh-hero-description">
                            Find inspiring events, live experiences
                            and moments that bring people together.
                        </p>

                    </div>

                    <img
                        src={heroImage}
                        alt="Live music festival at sunset"
                        className="eh-hero-image"
                    />

                </section>

                {/* Search Panel */}

                <form
                    className="eh-search-panel"
                    onSubmit={handleSearch}
                >

                    <div className="eh-form-group">

                        <label htmlFor="event-keyword">
                            Find an event
                        </label>

                        <input
                            id="event-keyword"
                            type="text"
                            placeholder="Event name or keyword"
                            value={keyword}
                            onChange={(event) =>
                                setKeyword(event.target.value)
                            }
                        />

                    </div>

                    <div className="eh-form-group">

                        <label htmlFor="event-location">
                            Location
                        </label>

                        <select
                            id="event-location"
                            value={location}
                            onChange={(event) =>
                                setLocation(event.target.value)
                            }
                        >

                            <option value="">
                                All locations
                            </option>

                            <option value="Colombo">
                                Colombo
                            </option>

                            <option value="Mount Lavinia">
                                Mount Lavinia
                            </option>

                        </select>

                    </div>

                    <div className="eh-form-group">

                        <label htmlFor="event-category">
                            Category
                        </label>

                        <select
                            id="event-category"
                            value={category}
                            onChange={(event) =>
                                setCategory(event.target.value)
                            }
                        >

                            <option value="">
                                All categories
                            </option>

                            {categories.map((item) => (

                                <option key={item} value={item}>
                                    {item}
                                </option>

                            ))}

                        </select>

                    </div>

                    <button
                        className="eh-primary-button eh-search-button"
                        type="submit"
                    >
                        Search events
                    </button>

                </form>

                {/* Notification */}

                {message && (

                    <div className="eh-message" role="status">

                        <span>{message}</span>

                        <button
                            onClick={() => setMessage("")}
                            aria-label="Close message"
                        >
                            ×
                        </button>

                    </div>

                )}

                {/* Upcoming Events */}

                <section className="eh-events-section">

                    <h2>
                        {savedOnly
                            ? "Saved events"
                            : "Upcoming events"}
                    </h2>

                    <p className="eh-section-description">

                        {savedOnly
                            ? "Your saved events for this session."
                            : "Discover your next experience."}

                    </p>

                    <div className="eh-filter-bar">

                        <div className="eh-category-buttons">

                            <button
                                className={
                                    filters.category === ""
                                        ? "eh-selected"
                                        : ""
                                }
                                onClick={() => handleCategory("")}
                            >
                                All events
                            </button>

                            {categories.map((item) => (

                                <button
                                    key={item}
                                    className={
                                        filters.category === item
                                            ? "eh-selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        handleCategory(item)
                                    }
                                >
                                    {item}
                                </button>

                            ))}

                        </div>

                        <span
                            className="eh-event-count"
                            aria-live="polite"
                        >
                            {filteredEvents.length} events found
                        </span>

                    </div>

                    {/* Event Cards */}

                    <div className="eh-events-grid">

                        {filteredEvents.map((event) => (

                            <article
                                className="eh-event-card"
                                key={event.id}
                            >

                                <div className="eh-image-wrapper">

                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="eh-event-image"
                                    />

                                    <div className="eh-event-date">

                                        <strong>
                                            {event.day}
                                        </strong>

                                        <span>
                                            {event.month}
                                        </span>

                                    </div>

                                    <button
                                        className="eh-save-button"
                                        aria-label={
                                            savedEvents.includes(event.id)
                                                ? "Remove saved event"
                                                : "Save event"
                                        }
                                        aria-pressed={
                                            savedEvents.includes(event.id)
                                        }
                                        onClick={() =>
                                            toggleSavedEvent(event.id)
                                        }
                                    >

                                        {savedEvents.includes(event.id)
                                            ? "♥"
                                            : "♡"}

                                    </button>

                                </div>

                                <div className="eh-card-content">

                                    <span className="eh-event-category">

                                        {event.category}

                                    </span>

                                    <h3>{event.title}</h3>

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

                                    <div className="eh-card-footer">

                                        <strong>
                                            {event.price}
                                        </strong>

                                        <button
                                            className="eh-view-button"
                                            onClick={() =>
                                                window.location.assign(
                                                    `/events/${event.id}`
                                                )
                                            }
                                        >
                                            View event
                                        </button>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                    {/* Empty State */}

                    {filteredEvents.length === 0 && (

                        <div className="eh-empty-state">

                            <h3>No events found</h3>

                            <p>
                                Try a different keyword or filter.
                            </p>

                            <button
                                className="eh-primary-button"
                                onClick={resetFilters}
                            >
                                Show all events
                            </button>

                        </div>

                    )}

                </section>

            </main>

            {/* Footer */}

            <footer className="eh-footer">

                <strong>EventHub</strong>

                <span>
                    Event management platform · Demo event data
                </span>

            </footer>

        </div>

    );
}

export default DiscoverEventsPage;
