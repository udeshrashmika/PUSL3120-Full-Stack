import { useState } from "react";

import OrganizerLayout from "./OrganizerLayout.jsx";

import {
    getOrganizerEvent,
    updateOrganizerEvent,
    deleteOrganizerEvent
} from "./organizerEventData.js";

import "./CreateEventPage.css";
import "./EditEventPage.css";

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

const originalEventDates = {
    1: {
        date: "2027-01-23",
        startTime: "18:00"
    },
    2: {
        date: "2027-01-30",
        startTime: "09:00"
    },
    3: {
        date: "2027-02-06",
        startTime: "11:00"
    }
};

function getInitialForm(event) {

    if (!event) return {};

    const originalDate =
        originalEventDates[event.id];

    const selectedVenue = venues.find(

        (venue) =>
            event.venue.startsWith(venue.name)

    );

    const startingPrice =
        event.startingPrice ??
        (
            Number(
                event.price.replace(/[^\d.]/g, "")
            ) || 0
        );

    return {

        title: event.title,

        category: event.category,

        description: event.description || "",

        date: event.eventDate ||
            originalDate?.date || "",

        startTime: event.startTime ||
            originalDate?.startTime || "",

        venue: selectedVenue?.name || event.venue,

        location:
            selectedVenue?.location || event.location,

        startingPrice: String(startingPrice),

        capacity: String(event.capacity),

        status: event.status

    };
}

function EditEventPage({ eventId }) {

    const [event] = useState(
        () => getOrganizerEvent(eventId)
    );

    const [form, setForm] = useState(
        () => getInitialForm(event)
    );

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

    function handleSubmit(submitEvent) {

        submitEvent.preventDefault();

        setMessage("");

        if (!form.title.trim()) {

            setMessage(
                "Please enter an event title."
            );

            return;
        }

        if (!form.description.trim()) {

            setMessage(
                "Please enter an event description."
            );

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

        if (capacity < event.sold) {

            setMessage(
                `Capacity cannot be lower than ${event.sold} sold tickets.`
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

            updateOrganizerEvent(eventId, form);

            window.location.assign(
                "/organizer/events"
            );

        } catch (error) {

            setMessage(
                error.message || "Unable to update event."
            );

        }
    }

    function handleDelete() {

        if (!event) return;

        if (event.sold > 0) {

            setMessage(
                "Events with sold tickets cannot be deleted."
            );

            return;
        }

        const confirmed = window.confirm(

            `Are you sure you want to delete "${event.title}"?`

        );

        if (!confirmed) return;

        try {

            deleteOrganizerEvent(eventId);

            window.location.assign(
                "/organizer/events"
            );

        } catch (error) {

            setMessage(
                error.message || "Unable to delete event."
            );

        }
    }

    if (!event) {

        return (

            <OrganizerLayout>

                <section className="eh-empty-state">

                    <h2>Event not found</h2>

                    <p>
                        The requested event is unavailable.
                    </p>

                    <a href="/organizer/events">
                        Return to My Events
                    </a>

                </section>

            </OrganizerLayout>

        );
    }

    return (

        <OrganizerLayout onNavigate={setMessage}>

            <a
                className="eh-form-back"
                href="/organizer/events"
            >
                ‹ Events
            </a>

            {/* Heading */}

            <div className="eh-organizer-heading">

                <div>

                    <h1>Edit event</h1>

                    <p>
                        Update event details and ticket availability.
                    </p>

                </div>

            </div>

            {/* Notification */}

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

            {/* Edit Form */}

            <form
                className="eh-create-form"
                onSubmit={handleSubmit}
            >

                <div className="eh-create-grid">

                    {/* Event Information */}

                    <section className="eh-create-panel">

                        <h2>Event information</h2>

                        <div className="eh-create-field">

                            <label htmlFor="edit-title">
                                Event title
                            </label>

                            <input
                                id="edit-title"
                                name="title"
                                type="text"
                                value={form.title}
                                onChange={handleChange}
                                maxLength={150}
                                required
                            />

                        </div>

                        <div className="eh-create-field">

                            <label htmlFor="edit-category">
                                Category
                            </label>

                            <select
                                id="edit-category"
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

                            <label htmlFor="edit-description">
                                Description
                            </label>

                            <textarea
                                id="edit-description"
                                name="description"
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

                                    <label htmlFor="edit-date">
                                        Date
                                    </label>

                                    <input
                                        id="edit-date"
                                        type="date"
                                        name="date"
                                        value={form.date}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="edit-time">
                                        Start time
                                    </label>

                                    <input
                                        id="edit-time"
                                        type="time"
                                        name="startTime"
                                        value={form.startTime}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="edit-venue">
                                        Venue
                                    </label>

                                    <select
                                        id="edit-venue"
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

                                    <label htmlFor="edit-location">
                                        Location
                                    </label>

                                    <input
                                        id="edit-location"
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

                                    <label htmlFor="edit-price">
                                        Starting price (LKR)
                                    </label>

                                    <input
                                        id="edit-price"
                                        name="startingPrice"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={form.startingPrice}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="eh-create-field">

                                    <label htmlFor="edit-capacity">
                                        Capacity
                                    </label>

                                    <input
                                        id="edit-capacity"
                                        name="capacity"
                                        type="number"
                                        min={Math.max(1, event.sold)}
                                        step="1"
                                        value={form.capacity}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            <div className="eh-create-field">

                                <label htmlFor="edit-status">
                                    Status
                                </label>

                                <select
                                    id="edit-status"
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

                                    <option value="Unpublished">
                                        Unpublished
                                    </option>

                                </select>

                            </div>

                        </section>

                    </div>

                </div>

                {/* Form Actions */}

                <div className="eh-create-actions eh-edit-actions">

                    <button
                        type="button"
                        className="eh-delete-event-button"
                        onClick={handleDelete}
                    >
                        Delete event
                    </button>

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
                        Save changes
                    </button>

                </div>

            </form>

        </OrganizerLayout>

    );
}

export default EditEventPage;
