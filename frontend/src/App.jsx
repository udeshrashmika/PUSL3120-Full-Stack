import { MyBookingsPage, OrganizerBookingsPage, AdminBookingsPage } from "./pages/bookings/BookingOverviewPages.jsx";

import { useEffect, useState } from "react";
import DiscoverEventsPage from "./pages/events/DiscoverEventsPage.jsx";
import TicketBookingPage from "./pages/bookings/TicketBookingPage.jsx";
import "./App.css";

function App() {

    const [status, setStatus] = useState("connecting");

    useEffect(() => {

        const controller = new AbortController();

        async function checkBackend() {

            try {

                const response = await fetch("/api/health", {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Backend request failed");
                }

                const data = await response.json();

                setStatus(
                    data.status === "success"
                        ? "connected"
                        : "disconnected"
                );

            } catch (error) {

                if (error.name !== "AbortError") {
                    setStatus("disconnected");
                }

            }

        }

        checkBackend();

        return () => controller.abort();

    }, []);

    if (window.location.pathname === "/booking") { return <TicketBookingPage />; }

    if (window.location.pathname === "/my-bookings") {
        return <MyBookingsPage />;
    }

    if (window.location.pathname === "/organizer/bookings") {
        return <OrganizerBookingsPage />;
    }

    if (window.location.pathname === "/admin/bookings") {
        return <AdminBookingsPage />;
    }

    if (window.location.pathname === "/discover") {
        return <DiscoverEventsPage />;
    }

    return (

        <main className="app">

            <section className="welcome">

                <h1>EventHub</h1>

                <p className="subtitle">
                    Event Management System
                </p>

                <p>
                    Discover, organize and manage events
                    in one place.
                </p>

                <div
                    className={`connection-status ${status}`}
                    role="status"
                >

                    <span className="status-dot"></span>

                    {status === "connecting"
                        && "Connecting to backend..."}

                    {status === "connected"
                        && "Backend connected"}

                    {status === "disconnected"
                        && "Backend unavailable"}

                </div>

            </section>

        </main>

    );
}

export default App;


