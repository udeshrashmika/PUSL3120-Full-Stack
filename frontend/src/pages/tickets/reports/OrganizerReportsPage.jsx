import { useState } from "react";
import OrganizerLayout from "../../events/OrganizerLayout.jsx";
import { totals } from "./reportTotals.mjs";
import "./OrganizerReportsPage.css";

const number = value => value.toLocaleString("en-US");

function EventRow({ event }) {
    const { title, capacity, sold, available, unallocated } = event;
    const percent = count => capacity ? (100 * count / capacity) : 0;
    return <article className="or-row">
        <div className="or-line">
            <h3>{title}</h3>
            <strong>{number(sold)} of {number(capacity)} sold</strong>
        </div>
        <div className="or-bar" aria-hidden="true">
            <span style={{ width: percent(sold) + "%" }} />
            <span style={{ width: percent(available) + "%" }} />
        </div>
        <div className="or-legend">
            <span>Sold {number(sold)}</span>
            <span>Available {number(available)}</span>
            <span>Unallocated {number(unallocated)}</span>
        </div>
    </article>;
}

export default function OrganizerReportsPage({ events }) {
    const [selection, setSelection] = useState("");
    const [notice, setNotice] = useState("");
    const visible = events.filter(event => !selection || event.id === selection);
    const summary = totals(visible);

    function navigate(message) {
        if (message.startsWith("Ticket types ")) {
            window.location.assign("../preview.html");
            return;
        }
        setNotice(message.startsWith("Reports ") ? "" : message);
    }

    return <OrganizerLayout onNavigate={navigate}>
        <div className="or-page">
            <div className="eh-organizer-heading">
                <div>
                    <h1>Organizer reports</h1>
                    <p>Preview only · Sample events and tickets from this tab</p>
                </div>
                <label>Event
                    <select disabled={!events.length} value={selection}
                        onChange={e => setSelection(e.target.value)}>
                        <option value="">All events</option>
                        {events.map(event => <option key={event.id} value={event.id}>{event.title}</option>)}
                    </select>
                </label>
            </div>
            {notice && <p role="status">{notice}</p>}
            {visible.length ? <>
                <dl className="or-summary" aria-live="polite">
                    <div><dt>Event capacity</dt><dd>{number(summary.capacity)}</dd></div>
                    <div><dt>Tickets sold</dt><dd>{number(summary.sold)}</dd></div>
                    <div><dt>Available</dt><dd>{number(summary.available)}</dd></div>
                    <div><dt>Unallocated</dt><dd>{number(summary.unallocated)}</dd></div>
                </dl>
                <section className="eh-management-panel">
                    <div className="eh-management-header">
                        <h2>Ticket sales by event</h2>
                        <p>Available tickets can be sold. Unallocated places have no ticket type yet.</p>
                    </div>
                    {visible.map(event => <EventRow key={event.id} event={event} />)}
                </section>
                <section className="eh-management-panel">
                    <div className="eh-management-header">
                        <h2>Bookings</h2>
                        <p>Booking counts are unavailable in this preview. A single booking can include several tickets.</p>
                    </div>
                </section>
            </> : <p role="status">No events to report yet.</p>}
            <a href="../preview.html">View ticket types →</a>
        </div>
    </OrganizerLayout>;
}
