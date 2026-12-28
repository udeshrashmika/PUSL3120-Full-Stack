import { useEffect, useRef } from "react";
import "./BookingConfirmationModal.css";

function BookingConfirmationModal({ onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!dialogRef.current.open) {
            dialogRef.current.showModal();
        }
    }, []);

    return (
        <dialog ref={dialogRef} className="booking-modal" onClose={onClose} aria-labelledby="confirmation-title">
            <button className="booking-modal-close" onClick={() => dialogRef.current.close()} aria-label="Close confirmation">×</button>
            <div className="booking-modal-check">✓</div>
            <h2 id="confirmation-title">Booking confirmed</h2>
            <p>Your fictional booking for Sunset Sessions is ready.</p>
            <strong className="booking-reference">EH-10242</strong>
            <button className="booking-confirm-button" onClick={() => window.location.assign("/my-bookings")}>View my bookings</button>
        </dialog>
    );
}

export default BookingConfirmationModal;

