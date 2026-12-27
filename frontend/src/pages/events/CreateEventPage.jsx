
import { useState } from "react";
import OrganizerLayout from "./OrganizerLayout.jsx";
import { createOrganizerEvent } from "./organizerEventData.js";

import "./CreateEventPage.css";

const venues = [
    {
        name: "Beachside Open Air",
        location: "Mount Lavinia"
    },
    {
        name: "City Convention Hall",
        location: "Colombo"
    },
    {
        name: "Waterfront Festival Grounds",
        location: "Colombo"
    }
];

const initialForm = {
    title: "",
    category: "Music",
    description: "",
    date: "2027-01-23",
    startTime: "18:00",
    venue: "Beachside Open Air",
    location: "Mount Lavinia",
    startingPrice: "0",
    capacity: "100",
    status: "Draft"
};

function CreateEventPage() {

    const [form, setForm] = useState(initialForm);

    const [message, setMessage] = useState("");

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleVenueChange(event) {

        const selectedVenue = venues.find(
            (venue) => venue.name === event.target.value
        );

        if (!selectedVenue) return;

        setForm((previous) => ({

            ...previous,

            venue: selectedVenue.name,

            location: selectedVenue.location

        }));
    }

    function handleSubmit(event) {

        event.preventDefault();

        setMessage("");

        if (!form.title.trim()) {

            setMessage("Please enter an event title.");

            return;
        }

        if (!form.description.trim()) {

            setMessage("Please enter an event description.");

            return;
        }

        const price = Number(form.startingPrice);

        const capacity = Number(form.capacity);

        if (!Number.isFinite(price) || price < 0) {

            setMessage(
                "Starting price must be zero or greater."
            );

            return;
        }

        if (
            !Number.isSafeInteger(capacity) ||
            capacity < 1
        ) {

            setMessage(
                "Capacity must be a positive whole number."
            );

            return;
        }

        if (!form.date || !form.startTime) {

            setMessage(
                "Please select the event date and start time."
            );

            return;
        }

        try {

            createOrganizerEvent(form);

            window.location.assign("/organizer/events");

        } catch {

            setMessage(
                "Unable to save the event preview. Please try again."
            );

        }
    }

    return (

        <OrganizerLayout onNavigate={setMessage}>

            <a
                href="/organizer/events"
                className="eh-form-back"
            >
                ‹ Events
            </a>

            {/* Page Heading */}

            <div className="eh-organizer-heading">

                <div>

                    <h1>Create event</h1>

                    <p>
                        Add the information attendees need
                        to discover your event.
                    </p>

                </div>

            </div>

            {message && (

                <div className="eh-message" role="status">

                    <span>{message}</span>

                    <button
                        type="button"
                        aria-label="Close message"
                        onClick={() => setMessage("")}
                    >
                        ×
                    </button>

                </div>

            )}

            {/* Event Creation Form */}

            <form
                className="eh-create-form"
                onSubmit={handleSubmit}
            >

                <div className="eh-create-grid">

                    {/* Event Information */}

                    <section className="eh-create-panel">

                        <h2>Event information</h2>

                        <div className="eh-create-field">

                            <label htmlFor="event-title">
                                Event title
                            </label>

                            <input
                                id="event-title"
                                name="title"
                                type="text"
                                value={form.title}
                                onChange={handleChange}
                                maxLength={150}
                                required
                            />

                        </div>

                        <div className="eh-create-field">

                            <label htmlFor="create-category">
                                Category
                            </label>

                            <select
                                id="create-category"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                required
                            >

                                <option value="Music">
                                    Music
                                </option>

                                <option value="Technology">
                                    Technology
                                </option>

                                <option value="Food & Culture">
                                    Food & Culture
                                </option>

                            </select>

                        </div>

                        <div className="eh-create-field">

                            <label htmlFor="event-description">
                                Description
                            </label>

                            <textarea
                                id="event-description"
                                name="description"
                                placeholder="Describe your event for attendees."
                                value={form.description}
                                onChange={handleChange}
                                maxLength={2000}
                                rows={7}
                                required
                            />

                        </div>

                    </section>

                    <div className="eh-create-right">

                        {/* Date and Venue */}

                        <section className="eh-create-panel">

                            <h2>Date &amp; venue</h2>

                            <div className="eh-create-field-grid">

                                <div className="eh-create-field">

                                    <label htmlFor="create-date">
                                        Date
                                    </label>

                                    <input
                                        id="create-date"
                                        type="date"
                                        name="date"
                                        value={form.date}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="create-time">
                                        Start time
                                    </label>

                                    <input
                                        id="create-time"
                                        type="time"
                                        name="startTime"
                                        value={form.startTime}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="create-venue">
                                        Venue
                                    </label>

                                    <select
                                        id="create-venue"
                                        name="venue"
                                        value={form.venue}
                                        onChange={handleVenueChange}
                                        required
                                    >

                                        {venues.map((venue) => (

                                            <option
                                                key={venue.name}
                                                value={venue.name}
                                            >
                                                {venue.name}
                                            </option>

                                        ))}

                                    </select>

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="create-location">
                                        Location
                                    </label>

                                    <input
                                        id="create-location"
                                        name="location"
                                        type="text"
                                        value={form.location}
                                        readOnly
                                    />

                                </div>

                            </div>

                        </section>

                        {/* Tickets and Publication */}

                        <section className="eh-create-panel">

                            <h2>Tickets &amp; publication</h2>

                            <div className="eh-create-field-grid">

                                <div className="eh-create-field">

                                    <label htmlFor="create-price">
                                        Starting price (LKR)
                                    </label>

                                    <input
                                        id="create-price"
                                        type="number"
                                        name="startingPrice"
                                        min="0"
                                        step="0.01"
                                        value={form.startingPrice}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="create-capacity">
                                        Capacity
                                    </label>

                                    <input
                                        id="create-capacity"
                                        type="number"
                                        name="capacity"
                                        min="1"
                                        step="1"
                                        value={form.capacity}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            <div className="eh-create-field">

                                <label htmlFor="create-status">
                                    Status
                                </label>

                                <select
                                    id="create-status"
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="Draft">
                                        Draft
                                    </option>

                                    <option value="Published">
                                        Published
                                    </option>

                                </select>

                            </div>

                        </section>

                    </div>

                </div>

                {/* Form Actions */}

                <div className="eh-create-actions">

                    <button
                        type="button"
                        className="eh-cancel-button"
                        onClick={() =>
                            window.location.assign(
                                "/organizer/events"
                            )
                        }
                    >
                        Cancel
                    </button>

                    <button
                        className="eh-primary-button"
                        type="submit"
                    >
                        Create event
                    </button>

                </div>

            </form>

        </OrganizerLayout>

    );
}

export default CreateEventPage;
