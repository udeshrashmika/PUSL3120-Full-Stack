import { useEffect, useRef, useState } from "react";

export default function EditVenueModal({ venue, onClose, onSave }) {
    const dialog = useRef(null);

    const [name, setName] = useState(venue.name);
    const [location, setLocation] = useState(venue.location);
    const [capacity, setCapacity] = useState(venue.capacity);
    const [status, setStatus] = useState(venue.status);

    const [error, setError] = useState("");

    useEffect(() => {
        const element = dialog.current;

        if (!element.open) {
            element.showModal();
        }
    }, []);

    function handleSubmit(event) {
        event.preventDefault();

        const count = Number(capacity);

        if (!name.trim() || !location.trim()) {
            setError("Venue name and location are required.");
            return;
        }

        if (!Number.isSafeInteger(count) || count < 1) {
            setError("Enter a positive whole-number capacity.");
            return;
        }

        onSave({
            ...venue,
            name: name.trim(),
            location: location.trim(),
            capacity: count,
            status
        });
    }

    return (
        <dialog
            ref={dialog}
            className="vp-modal"
            onClose={onClose}
            aria-labelledby="venue-modal-title"
        >
            <div className="vp-between">
                <h2 id="venue-modal-title">
                    {venue.id ? "Edit venue" : "Add venue"}
                </h2>

                <button
                    type="button"
                    className="vp-close"
                    onClick={() => dialog.current.close()}
                    aria-label="Close"
                >
                    &times;
                </button>
            </div>

            <form className="vp-form" onSubmit={handleSubmit}>
                <label>
                    Venue name
                    <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />
                </label>

                <label>
                    Location
                    <input
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        required
                    />
                </label>

                <label>
                    Capacity
                    <input
                        type="number"
                        min={1}
                        step={1}
                        value={capacity}
                        onChange={(event) => setCapacity(event.target.value)}
                        required
                    />
                </label>

                <label>
                    Status
                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                    >
                        <option>Available</option>
                        <option>Unavailable</option>
                    </select>
                </label>

                {error && <p role="alert">{error}</p>}

                <div className="vp-actions">
                    <button
                        type="button"
                        className="vp-outline"
                        onClick={() => dialog.current.close()}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="eh-primary-button"
                    >
                        Save
                    </button>
                </div>
            </form>
        </dialog>
    );
}
