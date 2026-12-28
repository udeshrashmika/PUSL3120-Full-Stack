import { useEffect, useState } from "react";

import DiscoverEventsPage from "./pages/events/DiscoverEventsPage.jsx";
import EventDetailsPage from "./pages/events/EventDetailsPage.jsx";
import MyEventsPage from "./pages/events/MyEventsPage.jsx";
import CreateEventPage from "./pages/events/CreateEventPage.jsx";
import EditEventPage from "./pages/events/EditEventPage.jsx";
import AdminCategoriesPage from "./pages/categories/AdminCategoriesPage.jsx";
import AdminOverviewPage from "./pages/admin/AdminOverviewPage.jsx";
import AdminEventsPage from "./pages/admin/AdminEventsPage.jsx";
import SavedEventsPage from "./pages/saved/SavedEventsPage.jsx";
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

    const pathname = window.location.pathname;

    if (pathname === "/saved-events" || pathname === "/saved-events/") {
        return <SavedEventsPage />;
    }

    if (pathname === "/admin/events" || pathname === "/admin/events/") {
        return <AdminEventsPage />;
    }

    if (pathname === "/admin" || pathname === "/admin/") {
        return <AdminOverviewPage />;
    }
        if (pathname === "/admin/categories" || pathname === "/admin/categories/") {
        return <AdminCategoriesPage />;
    }

    if (
        pathname === "/discover" ||
        pathname === "/discover/"
    ) {
        return <DiscoverEventsPage />;
    }


    if (
        pathname === "/organizer/events/create" ||
        pathname === "/organizer/events/create/"
    ) {
        return <CreateEventPage />;
    }


    const editEventRoute = pathname.match(
        /^\/organizer\/events\/([^/]+)\/edit\/?$/
    );

    if (editEventRoute) {

        return (
            <EditEventPage
                eventId={editEventRoute[1]}
            />
        );

    }


    if (
        pathname === "/organizer/events" ||
        pathname === "/organizer/events/"
    ) {
        return <MyEventsPage />;
    }

    const eventRoute = pathname.match(
        /^\/events\/([^/]+)\/?$/
    );

    if (eventRoute) {

        return (
            <EventDetailsPage
                eventId={eventRoute[1]}
            />
        );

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
