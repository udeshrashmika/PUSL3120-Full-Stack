import { useEffect, useRef, useState } from "react";

import musicImage from "../../assets/events/sunset-sessions.png";
import technologyImage from "../../assets/events/future-forward.png";

import {
    AttendeeHeader,
    PreviewFooter
} from "../venues/VenuePreviewLayout.jsx";

import "./BookingOverviewPages.css";
import "./BookingConfirmationModal.css";


const DEMO_BOOKINGS_KEY = "eventhub.demo.bookings.v1";


const initialBookings = [

    {
        id: "EH-10241",
        eventId: 2,
        attendee: "Alex Morgan",
        event: "Future Forward 2027",
        date: "Sat, 30 Jan 2027 - 9:00 AM",
        location: "Colombo",
        quantity: 1,
        total: 1800,
        status: "Confirmed",
        ticketType: "Standard pass"
    },

    {
        id: "EH-10242",
        eventId: 1,
        attendee: "Alex Morgan",
        event: "Sunset Sessions",
        date: "Sat, 23 Jan 2027 - 6:00 PM",
        location: "Mount Lavinia",
        quantity: 2,
        total: 5000,
        status: "Confirmed",
        ticketType: "General admission"
    }

];


// Read Session Storage

function readStoredBookings() {

    const stored = JSON.parse(
        sessionStorage.getItem(DEMO_BOOKINGS_KEY) || "[]"
    );

    if (!Array.isArray(stored)) {

        throw new Error("Invalid booking data");

    }

    return stored.filter(booking =>
        booking &&
        typeof booking.id === "string" &&
        typeof booking.event === "string" &&
        Number.isSafeInteger(booking.quantity) &&
        booking.quantity > 0 &&
        Number.isFinite(booking.total) &&
        booking.total >= 0 &&
        ["Confirmed", "Cancelled"].includes(booking.status)
    );

}

function readBookings() {

    let storedBookings;

    try {

        storedBookings = readStoredBookings();

    } catch {

        storedBookings = [];

    }


    const records = new Map(
        initialBookings.map(booking => [
            booking.id,
            booking
        ])
    );


    storedBookings.forEach(booking => {

        records.set(booking.id, {

            ...records.get(booking.id),

            ...booking,

            attendee: booking.attendee || "Demo attendee"

        });

    });


    return Array.from(records.values()).reverse();

}


// Shared Booking State

function usePreviewBookings() {

    const [bookings, setBookings] = useState(readBookings);

    const [notice, setNotice] = useState("");


    function cancelBooking(bookingId) {

        const booking = bookings.find(
            item => item.id === bookingId
        );

        if (!booking || booking.status === "Cancelled") {

            return;

        }


        const confirmed = window.confirm(
            "Are you sure you want to cancel this demo booking?"
        );

        if (!confirmed) {

            return;

        }


        try {

            const records = readStoredBookings();

            const updatedBooking = {

                ...booking,

                status: "Cancelled"

            };


            const updatedRecords = [

                updatedBooking,

                ...records.filter(
                    item => item.id !== bookingId
                )

            ];


            sessionStorage.setItem(
                DEMO_BOOKINGS_KEY,
                JSON.stringify(updatedRecords)
            );


            setBookings(readBookings());

            setNotice(
                "Demo booking cancelled successfully."
            );

        } catch {

            setNotice(
                "Unable to update the demo booking."
            );

        }

    }


    return {
        bookings,
        notice,
        cancelBooking
    };

}


// Event Images

function getBookingImage(eventId) {

    return Number(eventId) === 2
        ? technologyImage
        : musicImage;

}


// Brand

function Brand() {

    return (

        <a className="eh-brand" href="/discover">

            <span className="eh-logo">EH</span>

            Event<span>Hub</span>

        </a>

    );

}


// Digital Ticket Dialog

function DigitalTicketDialog({
    booking,
    onClose
}) {

    const dialogRef = useRef(null);


    useEffect(() => {

        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {

            dialog.showModal();

        }

    }, []);


    return (

        <dialog
            ref={dialogRef}
            className="booking-modal"
            aria-labelledby="digital-ticket-title"
            onClose={onClose}
        >

            <button
                type="button"
                className="booking-modal-close"
                aria-label="Close ticket"
                onClick={() => dialogRef.current?.close()}
            >

                ×

            </button>


            <h2 id="digital-ticket-title">

                Your ticket

            </h2>

            <h3>{booking.event}</h3>

            <p>{booking.date}</p>


            <hr />


            <p>

                <strong>Attendee:</strong>{" "}
                {booking.attendee || "Demo attendee"}

            </p>

            <p>

                <strong>Tickets:</strong>{" "}
                {booking.quantity}

            </p>

            <p>

                <strong>Location:</strong>{" "}
                {booking.location}

            </p>

            <p>

                <strong>Ticket type:</strong>{" "}
                {booking.ticketType || "General admission"}

            </p>


            <strong className="booking-reference">

                {booking.id}

            </strong>


            <p>

                Status: {booking.status}

            </p>


            <p>

                Total: LKR {booking.total.toLocaleString("en-LK")}

            </p>


            <p>

                Demonstration ticket - not valid for admission.

            </p>


            <button
                type="button"
                className="booking-confirm-button"
                onClick={() => dialogRef.current?.close()}
            >

                Close ticket

            </button>

        </dialog>

    );

}


// Attendee My Bookings Page

export function MyBookingsPage() {

    const {
        bookings,
        notice,
        cancelBooking
    } = usePreviewBookings();

    const [selectedBooking, setSelectedBooking] =
        useState(null);


    return (

        <div className="eh-discover">

            <AttendeeHeader signedIn />


            <main className="bo-main">

                <div className="bo-heading">

                    <div>

                        <h1>My bookings</h1>

                        <p>

                            View and manage your event tickets.

                        </p>

                    </div>

                    <a
                        className="bo-primary"
                        href="/discover"
                    >

                        Explore events

                    </a>

                </div>


                {notice && (

                    <p role="status">

                        {notice}

                    </p>

                )}


                {bookings.length === 0 && (

                    <p role="status">

                        No bookings found.

                    </p>

                )}


                {bookings.map(booking => (

                    <article
                        className="bo-booking-card"
                        key={booking.id}
                    >

                        <img
                            src={getBookingImage(booking.eventId)}
                            alt={booking.event}
                        />


                        <div className="bo-details">

                            <h2>{booking.event}</h2>

                            <span className="bo-status">

                                {booking.status}

                            </span>

                            <p>

                                {booking.date} - {booking.location}

                            </p>

                            <p>

                                {booking.id} ·{" "}
                                {booking.quantity} ticket(s) ·{" "}
                                LKR {booking.total.toLocaleString("en-LK")}

                            </p>

                        </div>


                        <div className="bo-actions">

                            <button
                                type="button"
                                disabled={booking.status === "Cancelled"}
                                onClick={() =>
                                    setSelectedBooking(booking)
                                }
                            >

                                View ticket

                            </button>

                            <button
                                type="button"
                                disabled={booking.status === "Cancelled"}
                                onClick={() =>
                                    cancelBooking(booking.id)
                                }
                            >

                                Cancel booking

                            </button>

                        </div>

                    </article>

                ))}

            </main>


            {selectedBooking && (

                <DigitalTicketDialog
                    booking={selectedBooking}
                    onClose={() =>
                        setSelectedBooking(null)
                    }
                />

            )}


            <PreviewFooter />

        </div>

    );

}


// Organizer Navigation

const organizerMenu = [

    ["Overview", "/organizer/overview"],
    ["My events", "/organizer/events"],
    ["Ticket types", "/organizer/ticket-types"],
    ["Venues", "/organizer/venues"],
    ["Schedules", "/organizer/schedules"],
    ["Bookings", "/organizer/bookings"],
    ["Reports", "/organizer/reports"],
    ["Account settings", "/organizer/account-settings"]

];


// Admin Navigation

const adminMenu = [

    ["Overview", "/admin"],
    ["Users", "/admin/users"],
    ["Events", "/admin/events"],
    ["Categories", "/admin/categories"],
    ["Venues", "/admin/venues"],
    ["Bookings", "/admin/bookings"],
    ["Reports", "/admin/reports"],
    ["Settings", "/admin/settings"]

];


// Organizer and Admin Bookings

function WorkspaceBookings({ role, menu }) {

    const {
        bookings,
        notice,
        cancelBooking
    } = usePreviewBookings();

    const [search, setSearch] = useState("");

    const [selectedBooking, setSelectedBooking] =
        useState(null);


    const filtered = bookings.filter(booking =>

        `${booking.id} ${booking.attendee} ${booking.event}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())

    );


    return (

        <div className="eh-discover">

            <header className="eh-header bo-workspace-header">

                <Brand />

                <strong>{role} workspace</strong>

                <span className="eh-role">

                    {role}

                </span>

            </header>


            <div className="bo-workspace">

                {/* Workspace Sidebar */}

                <aside className="bo-sidebar">

                    <h3>{role} workspace</h3>


                    {menu.map(([label, path]) => (

                        <a
                            key={path}
                            href={path}
                            className={
                                label === "Bookings"
                                    ? "bo-selected bo-nav-link"
                                    : "bo-nav-link"
                            }
                            aria-current={
                                label === "Bookings"
                                    ? "page"
                                    : undefined
                            }
                        >

                            {label}

                        </a>

                    ))}


                    <a href="/discover">

                        Attendee site

                    </a>

                    <p>

                        Fictional data - UI preview

                    </p>

                </aside>


                {/* Booking Dashboard */}

                <main className="bo-dashboard">

                    <h1>Bookings</h1>

                    <p>

                        View attendee reservations and booking status.

                    </p>


                    {notice && (

                        <p role="status">

                            {notice}

                        </p>

                    )}


                    <section className="bo-table-card">

                        <h2>Bookings</h2>

                        <p>

                            Fictional reservations and demo bookings.

                        </p>


                        <div className="bo-search">

                            <input
                                aria-label="Search bookings"
                                placeholder="Search bookings"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                            />

                            <span>

                                {filtered.length} records

                            </span>

                        </div>


                        <div className="bo-table-scroll">

                            <table>

                                <thead>

                                    <tr>

                                        {[
                                            "Booking",
                                            "Attendee",
                                            "Event",
                                            "Tickets",
                                            "Total",
                                            "Status",
                                            "Actions"
                                        ].map(heading => (

                                            <th key={heading}>

                                                {heading}

                                            </th>

                                        ))}

                                    </tr>

                                </thead>


                                <tbody>

                                    {filtered.map(booking => (

                                        <tr key={booking.id}>

                                            <td>{booking.id}</td>

                                            <td>{booking.attendee}</td>

                                            <td>{booking.event}</td>

                                            <td>{booking.quantity}</td>

                                            <td>

                                                LKR {booking.total.toLocaleString("en-LK")}

                                            </td>

                                            <td>

                                                <span className="bo-status">

                                                    {booking.status}

                                                </span>

                                            </td>

                                            <td className="bo-actions">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedBooking(booking)
                                                    }
                                                >

                                                    View

                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={
                                                        booking.status === "Cancelled"
                                                    }
                                                    onClick={() =>
                                                        cancelBooking(booking.id)
                                                    }
                                                >

                                                    Cancel

                                                </button>

                                            </td>

                                        </tr>

                                    ))}


                                    {filtered.length === 0 && (

                                        <tr>

                                            <td colSpan={7}>

                                                No matching bookings.

                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                </main>

            </div>


            {selectedBooking && (

                <DigitalTicketDialog
                    booking={selectedBooking}
                    onClose={() =>
                        setSelectedBooking(null)
                    }
                />

            )}

        </div>

    );

}


// Organizer Bookings Page

export function OrganizerBookingsPage() {

    return (

        <WorkspaceBookings
            role="Organizer"
            menu={organizerMenu}
        />

    );

}


// Admin Bookings Page

export function AdminBookingsPage() {

    return (

        <WorkspaceBookings
            role="Admin"
            menu={adminMenu}
        />

    );

}