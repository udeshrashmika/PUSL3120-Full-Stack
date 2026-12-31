import { useState } from "react";
import { VenueWorkspace } from "./VenuePreviewLayout.jsx";
import EditVenueModal from "./EditVenueModal.jsx";

const initialVenues = [
    {
        id: 1,
        name: "Beachside Open Air",
        location: "Mount Lavinia",
        capacity: 500,
        status: "Available"
    },
    {
        id: 2,
        name: "City Convention Hall",
        location: "Colombo",
        capacity: 300,
        status: "Available"
    },
    {
        id: 3,
        name: "Waterfront Festival Grounds",
        location: "Colombo",
        capacity: 800,
        status: "Available"
    }
];

export default function VenueDirectory({
    admin = false,
    previewEdit = false
}) {
    const [venues, setVenues] = useState(initialVenues);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    const [editing, setEditing] = useState(
        previewEdit ? initialVenues[0] : null
    );

    const query = search.trim().toLowerCase();

    const filtered = venues.filter((venue) =>
        `${venue.name} ${venue.location} ${venue.status}`
            .toLowerCase()
            .includes(query)
    );

    function saveVenue(venue) {
        if (venue.id) {
            setVenues((previous) =>
                previous.map((item) =>
                    item.id === venue.id ? venue : item
                )
            );
        } else {
            setVenues((previous) => [
                ...previous,
                {
                    ...venue,
                    id: Math.max(0, ...previous.map((item) => item.id)) + 1
                }
            ]);
        }

        setEditing(null);
        setMessage("Venue saved for this demo session.");
    }

    function addVenue() {
        setEditing({
            id: null,
            name: "",
            location: "",
            capacity: "",
            status: "Available"
        });
    }

    return (
        <VenueWorkspace
            admin={admin}
            onNotice={() => setMessage("This feature will be connected later.")}
        >
            <div className="vp-heading">
                <div>
                    <h1>Venues</h1>
                    <p className="vp-muted">
                        Manage event locations and venue capacity.
                    </p>
                </div>

                <button
                    className="eh-primary-button"
                    onClick={addVenue}
                >
                    + Add venue
                </button>
            </div>

            {message && (
                <p className="vp-message" role="status">
                    {message}
                </p>
            )}

            <section className="vp-card">
                <h2>Venues</h2>
                <p className="vp-muted">Sample venue directory.</p>

                <div className="vp-search">
                    <input
                        type="search"
                        aria-label="Search venues"
                        placeholder="Search venues"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <span>{filtered.length} records</span>
                </div>

                <div className="vp-table-scroll">
                    <table className="vp-table">
                        <thead>
                            <tr>
                                <th>Venue</th>
                                <th>Location</th>
                                <th>Capacity</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.map((venue) => (
                                <tr key={venue.id}>
                                    <td>{venue.name}</td>
                                    <td>{venue.location}</td>
                                    <td>{venue.capacity}</td>
                                    <td>
                                        <span className={
                                            venue.status === "Available"
                                                ? "vp-status vp-available"
                                                : "vp-status vp-unavailable"
                                        }>
                                            {venue.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="vp-outline"
                                            onClick={() => setEditing(venue)}
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={5}>No venues found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {editing && (
                <EditVenueModal
                    key={editing.id ?? "new"}
                    venue={editing}
                    onClose={() => setEditing(null)}
                    onSave={saveVenue}
                />
            )}
        </VenueWorkspace>
    );
}
