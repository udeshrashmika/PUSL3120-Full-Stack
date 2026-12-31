import { useEffect, useRef } from "react";

import "./BookingConfirmationModal.css";


function BookingConfirmationModal({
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


    function handleClose() {

        dialogRef.current?.close();

    }


    function handleViewBookings() {

        window.location.assign("/my-bookings");

    }


    return (

        <dialog
            ref={dialogRef}
            className="booking-modal"
            onClose={onClose}
            aria-labelledby="confirmation-title"
        >

            {/* Close Button */}

            <button
                type="button"
                className="booking-modal-close"
                onClick={handleClose}
                aria-label="Close confirmation"
            >

                ×

            </button>


            {/* Success Icon */}

            <div
                className="booking-modal-check"
                aria-hidden="true"
            >

                ✓

            </div>


            {/* Confirmation Message */}

            <h2 id="confirmation-title">

                Booking confirmed

            </h2>

            <p>

                Your fictional booking for {booking.event} is ready.

            </p>


            {/* Booking Reference */}

            <strong className="booking-reference">

                {booking.id}

            </strong>


            {/* Booking Information */}

            <p>

                {booking.quantity}{" "}
                {booking.quantity === 1 ? "ticket" : "tickets"}

            </p>

            <p>

                Total: LKR {booking.total.toLocaleString("en-LK")}

            </p>


            {/* My Bookings Navigation */}

            <button
                type="button"
                className="booking-confirm-button"
                onClick={handleViewBookings}
            >

                View my bookings

            </button>


            <p>

                Demo booking only. No real payment has been processed.

            </p>

        </dialog>

    );

}

export default BookingConfirmationModal;