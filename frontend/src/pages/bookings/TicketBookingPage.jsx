import { useState } from "react";

import BookingConfirmationModal from "./BookingConfirmationModal.jsx";

import {
    AttendeeHeader,
    PreviewFooter
} from "../venues/VenuePreviewLayout.jsx";

import "./TicketBookingPage.css";


const DEMO_BOOKINGS_KEY = "eventhub.demo.bookings.v1";

const ticketPrice = 2500;


function TicketBookingPage() {

    const [quantity, setQuantity] = useState("2");

    const [message, setMessage] = useState("");

    const [booking, setBooking] = useState(null);


    const count = Number(quantity);

    const validQuantity =
        Number.isSafeInteger(count) &&
        count >= 1 &&
        count <= 314;

    const totalAmount = validQuantity
        ? count * ticketPrice
        : 0;


    function handleDemoBooking(event) {

        event.preventDefault();


        if (!validQuantity) {

            setMessage(
                "Please enter a ticket quantity between 1 and 314."
            );

            return;

        }


        const newBooking = {

            id: `EH-DEMO-${crypto.randomUUID()
                .slice(0, 8)
                .toUpperCase()}`,

            event: "Sunset Sessions",

            eventId: 1,

            date: "Sat, 23 Jan 2027 - 6:00 PM",

            location: "Mount Lavinia",

            ticketType: "General admission",

            quantity: count,

            total: totalAmount,

            status: "Confirmed"

        };


        try {

            const storedBookings = JSON.parse(
                sessionStorage.getItem(DEMO_BOOKINGS_KEY) || "[]"
            );

            if (!Array.isArray(storedBookings)) {

                throw new Error("Invalid demo booking data");

            }

            sessionStorage.setItem(
                DEMO_BOOKINGS_KEY,
                JSON.stringify([
                    newBooking,
                    ...storedBookings
                ])
            );

        } catch {

            setMessage(
                "Unable to save the demo booking. Please try again."
            );

            return;

        }


        setMessage("");

        setBooking(newBooking);

    }


    return (

        <div className="eh-discover">

            {/* Shared Attendee Header */}

            <AttendeeHeader />


            {/* Booking Content */}

            <main className="booking-page">

                <a href="/events/1">

                    Back to event details

                </a>

                <h1>Book tickets</h1>

                <p>Review your booking details.</p>


                <form
                    className="booking-layout"
                    onSubmit={handleDemoBooking}
                >

                    {/* Ticket Selection */}

                    <section className="booking-card">

                        <h2>Ticket selection</h2>


                        <label htmlFor="ticket-type">
                            Ticket type
                        </label>

                        <select
                            id="ticket-type"
                            name="ticketType"
                        >

                            <option value="general">

                                General admission - LKR 2,500

                            </option>

                        </select>


                        <div className="booking-form-row">

                            <div>

                                <label htmlFor="quantity">

                                    Quantity

                                </label>

                                <input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    min={1}
                                    max={314}
                                    step={1}
                                    value={quantity}
                                    onChange={(event) => {

                                        setQuantity(event.target.value);

                                        setMessage("");

                                    }}
                                    required
                                />

                            </div>


                            <div>

                                <label htmlFor="attendee-name">

                                    Attendee name

                                </label>

                                <input
                                    id="attendee-name"
                                    name="attendeeName"
                                    type="text"
                                    placeholder="Enter demo name"
                                    required
                                />

                            </div>

                        </div>


                        <label htmlFor="attendee-email">

                            Email address

                        </label>

                        <input
                            id="attendee-email"
                            name="email"
                            type="email"
                            placeholder="alex@example.test"
                            required
                        />


                        <h3>Payment method</h3>

                        <p>

                            Demo checkout only - no card or bank
                            information required. Use fictional details.

                        </p>

                    </section>


                    {/* Booking Summary */}

                    <aside className="booking-summary">

                        <h2>Booking summary</h2>

                        <h3>Sunset Sessions</h3>

                        <p>Sat, 23 Jan 2027 - 6:00 PM</p>

                        <p>Mount Lavinia</p>


                        <div className="booking-price-row">

                            <span>

                                Tickets ({quantity})

                            </span>

                            <span>

                                LKR {totalAmount.toLocaleString("en-LK")}

                            </span>

                        </div>


                        <div className="booking-price-row">

                            <span>Booking fee</span>

                            <span>LKR 0</span>

                        </div>


                        <strong>

                            Total: LKR {totalAmount.toLocaleString("en-LK")}

                        </strong>


                        <button
                            className="booking-confirm-button"
                            type="submit"
                            disabled={booking !== null}
                        >

                            Confirm demo booking

                        </button>


                        {message && (

                            <p role="status">

                                {message}

                            </p>

                        )}

                    </aside>

                </form>

            </main>


            {/* Booking Confirmation */}

            {booking && (

                <BookingConfirmationModal
                    booking={booking}
                    onClose={() => setBooking(null)}
                />

            )}


            {/* Footer */}

            <PreviewFooter />

        </div>

    );

}

export default TicketBookingPage;