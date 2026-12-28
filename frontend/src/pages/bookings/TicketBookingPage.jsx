import BookingConfirmationModal from "./BookingConfirmationModal.jsx";
import { useState } from "react";
import "./TicketBookingPage.css";

function TicketBookingPage() {
    const [quantity, setQuantity] = useState("2");
    const ticketPrice = 2500;
    const totalAmount = Math.max(0, Number(quantity)) * ticketPrice;
    const [message, setMessage] = useState("");
    const [showConfirmation, setShowConfirmation] = useState(false);

    function handleDemoBooking(event) {
        event.preventDefault();
        const count = Number(quantity);

        if (!Number.isSafeInteger(count) || count < 1) {
            setMessage("Please enter a valid ticket quantity.");
            return;
        }

        setMessage("");
        setShowConfirmation(true);
    }

    return (
        <div className="eh-discover">
<header className="eh-header">
    <a href="/discover" className="eh-brand">
        <span className="eh-logo">EH</span>
        Event<span>Hub</span>
    </a>
    <nav className="eh-navigation" aria-label="Attendee navigation">
        <button onClick={() => window.location.assign("/discover")}>Discover</button>
        <button onClick={() => window.location.assign("/my-bookings")}>My bookings</button>
        <button disabled>Saved events</button>
    </nav>
    <div className="eh-account">
        <span className="eh-role">Attendee</span>
        <button className="eh-primary-button" disabled>Sign in</button>
    </div>
</header>
<main className="booking-page">
            <a href="/discover">Back to events</a>
            <h1>Book tickets</h1>
            <p>Review your booking details.</p>

            <form className="booking-layout" onSubmit={handleDemoBooking}>
<section className="booking-card">
                <h2>Ticket selection</h2>
<label htmlFor="ticket-type">Ticket type</label>
<select id="ticket-type" name="ticketType">
    <option value="general">General admission - LKR 2,500</option>
</select>
<div className="booking-form-row"><div><label htmlFor="quantity">Quantity</label>
<input id="quantity" name="quantity" type="number" min={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} required />
            </div><div><label htmlFor="attendee-name">Attendee name</label>
<input id="attendee-name" name="attendeeName" type="text" placeholder="Enter your name" required />
</div></div><label htmlFor="attendee-email">Email address</label>
<input id="attendee-email" name="email" type="email" placeholder="Enter your email" required />
<h3>Payment method</h3>
<p>Demo checkout only - no card or bank information required.</p>
</section>
<aside className="booking-summary">
    <h2>Booking summary</h2>
    <h3>Sunset Sessions</h3><p>Sat, 23 Jan 2027 - 6:00 PM</p><p>Mount Lavinia</p>
    <div className="booking-price-row">
    <span>Tickets ({quantity})</span>
    <span>LKR {totalAmount.toLocaleString("en-LK")}</span>
</div>
<div className="booking-price-row">
    <span>Booking fee</span>
    <span>LKR 0</span>
</div>
    <strong>Total: LKR {totalAmount.toLocaleString("en-LK")}</strong>
<button className="booking-confirm-button" type="submit">Confirm demo booking</button>
{message && <p role="status">{message}</p>}
</aside>
</form>
        </main>
{showConfirmation && <BookingConfirmationModal onClose={() => setShowConfirmation(false)} />}
<footer className="eh-footer">
    <strong>EventHub</strong>
    <span>Event management platform</span>
</footer>
</div>
    );
}

export default TicketBookingPage;









