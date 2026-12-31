import { useState } from "react";
import OrganizerLayout from "../../events/OrganizerLayout.jsx";
import { totals } from "./reportTotals.mjs";
import "./OrganizerReportsPage.css";

const number = (value) =>
    value.toLocaleString("en-US");

// Event Ticket Sales Summary

function EventRow({ event }) {

    const {
        title,
        capacity,
        sold,
        available,
        unallocated
    } = event;

    const percent = (count) =>
        capacity ? (100 * count / capacity) : 0;

    return (

        <article className="or-row">

            <div className="or-line">

                <h3>{title}</h3>

                <strong>

                    {number(sold)} of {number(capacity)} sold

                </strong>

            </div>

            <div
                className="or-bar"
                aria-hidden="true"
            >

                <span
                    style={{
                        width: percent(sold) + "%"
                    }}
                />

                <span
                    style={{
                        width: percent(available) + "%"
                    }}
                />

            </div>

            <div className="or-legend">

                <span>

                    Sold {number(sold)}

                </span>

                <span>

                    Available {number(available)}

                </span>

                <span>

                    Unallocated {number(unallocated)}

                </span>

            </div>

        </article>

    );

}

// Organizer Reports Page

export default function OrganizerReportsPage({ events }) {

    const [selection, setSelection] = useState("");

    const visible = events.filter((event) =>

        !selection || String(event.id) === selection

    );

    const summary = totals(visible);

    return (

        <OrganizerLayout>

            <div className="or-page">

                {/* Page Heading */}

                <div className="eh-organizer-heading">

                    <div>

                        <h1>Organizer reports</h1>

                        <p>

                            Preview only · Sample events and tickets from this tab

                        </p>

                    </div>

                    <label>

                        Event

                        <select

                            disabled={!events.length}

                            value={selection}

                            onChange={(event) =>
                                setSelection(event.target.value)
                            }

                        >

                            <option value="">

                                All events

                            </option>

                            {events.map((event) => (

                                <option

                                    key={event.id}

                                    value={event.id}

                                >

                                    {event.title}

                                </option>

                            ))}

                        </select>

                    </label>

                </div>

                {visible.length ? (

                    <>

                        {/* Report Summary */}

                        <dl

                            className="or-summary"

                            aria-live="polite"

                        >

                            <div>

                                <dt>Event capacity</dt>

                                <dd>{number(summary.capacity)}</dd>

                            </div>

                            <div>

                                <dt>Tickets sold</dt>

                                <dd>{number(summary.sold)}</dd>

                            </div>

                            <div>

                                <dt>Available</dt>

                                <dd>{number(summary.available)}</dd>

                            </div>

                            <div>

                                <dt>Unallocated</dt>

                                <dd>{number(summary.unallocated)}</dd>

                            </div>

                        </dl>

                        {/* Ticket Sales */}

                        <section className="eh-management-panel">

                            <div className="eh-management-header">

                                <h2>Ticket sales by event</h2>

                                <p>

                                    Available tickets can be sold.
                                    Unallocated places have no ticket type yet.

                                </p>

                            </div>

                            {visible.map((event) => (

                                <EventRow

                                    key={event.id}

                                    event={event}

                                />

                            ))}

                        </section>

                        {/* Bookings Section */}

                        <section className="eh-management-panel">

                            <div className="eh-management-header">

                                <h2>Bookings</h2>

                                <p>

                                    Booking counts are unavailable in this
                                    report preview. View demo reservations
                                    in Booking Management.

                                </p>

                                <a href="/organizer/bookings">

                                    View bookings →

                                </a>

                            </div>

                        </section>

                    </>

                ) : (

                    <div className="eh-management-empty">

                        <p role="status">

                            No events to report yet.

                        </p>

                        <a href="/organizer/events">

                            Manage events →

                        </a>

                    </div>

                )}

                <a href="/organizer/ticket-types">

                    View ticket types →

                </a>

            </div>

        </OrganizerLayout>

    );

}