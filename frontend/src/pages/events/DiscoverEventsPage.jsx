
import { useState } from "react";
import heroImage from "../../assets/events/discover-hero.png";
import musicImage from "../../assets/events/sunset-sessions.png";
import technologyImage from "../../assets/events/future-forward.png";
import foodImage from "../../assets/events/street-food.png";
import "./DiscoverEventsPage.css";

const categories = [
    "Music",
    "Technology",
    "Food & Culture"
];

const events = [
    {
        id: 1,
        title: "Sunset Sessions",
        category: "Music",
        day: "23",
        month: "JAN",
        date: "Sat, 23 Jan 2027 · 6:00 PM",
        venue: "Beachside Open Air, Mount Lavinia",
        location: "Mount Lavinia",
        price: "LKR 2,500",
        image: musicImage
    },
    {
        id: 2,
        title: "Future Forward 2027",
        category: "Technology",
        day: "30",
        month: "JAN",
        date: "Sat, 30 Jan 2027 · 9:00 AM",
        venue: "City Convention Hall, Colombo",
        location: "Colombo",
        price: "LKR 1,800",
        image: technologyImage
    },
    {
        id: 3,
        title: "Colombo Street Food Fest",
        category: "Food & Culture",
        day: "06",
        month: "FEB",
        date: "Sat, 6 Feb 2027 · 11:00 AM",
        venue: "Waterfront Festival Grounds, Colombo",
        location: "Colombo",
        price: "Free entry",
        image: foodImage
    }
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

    const [savedEvents, setSavedEvents] = useState([]);
    const [savedOnly, setSavedOnly] = useState(false);
    const [message, setMessage] = useState("");

    const filteredEvents = events.filter((event) => {

        const searchText = (
            event.title + " " +
            event.category + " " +
            event.venue
        ).toLowerCase();

        return (
            searchText.includes(filters.keyword.toLowerCase()) &&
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

            <header className="eh-header">

                <a href="/discover" className="eh-brand">

                    <span className="eh-logo">
                        EH
                    </span>

                    Event<span>Hub</span>

                </a>

                <nav className="eh-navigation"
                    aria-label="Attendee navigation">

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
                                        <span aria-hidden="true">▢</span>
                                        {event.date}
                                    </p>

                                    <p className="eh-event-info">
                                        <span aria-hidden="true">⌖</span>
                                        {event.venue}
                                    </p>

                                    <div className="eh-card-footer">

                                        <strong>
                                            {event.price}
                                        </strong>

                                        <button
                                            className="eh-view-button"
                                            onClick={() =>
                                                setMessage(
                                                    event.title +
                                                    " — Event Details page coming soon."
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
