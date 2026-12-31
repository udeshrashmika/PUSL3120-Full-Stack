import "./App.css";

import PreviewNavigation from "./components/PreviewNavigation.jsx";

// Authentication
import SignInPage from "./pages/auth/SignInPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage.jsx";
import PasswordSecurityPage from "./pages/auth/PasswordSecurityPage.jsx";

// User Management
import MyProfilePage from "./pages/users/MyProfilePage.jsx";
import AdminUserManagementPage from "./pages/users/AdminUserManagementPage.jsx";

// Event Management
import DiscoverEventsPage from "./pages/events/DiscoverEventsPage.jsx";
import EventDetailsPage from "./pages/events/EventDetailsPage.jsx";
import MyEventsPage from "./pages/events/MyEventsPage.jsx";
import CreateEventPage from "./pages/events/CreateEventPage.jsx";
import EditEventPage from "./pages/events/EditEventPage.jsx";

import {
    readOrganizerEvents
} from "./pages/events/organizerEventData.js";

// Booking Management
import TicketBookingPage from "./pages/bookings/TicketBookingPage.jsx";

import {
    MyBookingsPage,
    OrganizerBookingsPage,
    AdminBookingsPage
} from "./pages/bookings/BookingOverviewPages.jsx";

// Ticket Management
import TicketTypesPage from "./pages/tickets/TicketTypesPage.jsx";

import {
    readPreview,
    savePreview
} from "./pages/tickets/ticketPreview.js";

// Reports
import OrganizerReportsPage from "./pages/tickets/reports/OrganizerReportsPage.jsx";
import AdminReportsPage from "./pages/tickets/reports/AdminReportsPage.jsx";

import {
    eventSummary
} from "./pages/tickets/reports/reportTotals.mjs";

// Admin Management
import AdminOverviewPage from "./pages/admin/AdminOverviewPage.jsx";
import AdminEventsPage from "./pages/admin/AdminEventsPage.jsx";

// Category Management
import AdminCategoriesPage from "./pages/categories/AdminCategoriesPage.jsx";

// Saved Events
import SavedEventsPage from "./pages/saved/SavedEventsPage.jsx";

// Schedule Management
import {
    OrganizerOverviewPage,
    OrganizerSchedulesPage,
    OrganizerAccountSettingsPage,
    AdminSettingsPage
} from "./pages/schedules/SchedulePreviewPages.jsx";

// Venue Management
import OrganizerVenuesPage from "./pages/venues/OrganizerVenuesPage.jsx";
import AdminVenuesPage from "./pages/venues/AdminVenuesPage.jsx";


function TicketTypesPreview() {

    return (
        <TicketTypesPage
            events={readOrganizerEvents()}
            readTickets={readPreview}
            saveTickets={savePreview}
        />
    );

}


function ReportsPreview({ admin = false }) {

    let events;

    try {

        events = readOrganizerEvents().map(event => ({
            ...eventSummary(event, readPreview(event)),
            status: event.status || "Unknown"
        }));

    } catch {

        return (
            <p role="alert">
                Unable to load report preview data.
            </p>
        );

    }

    return admin
        ? <AdminReportsPage events={events} />
        : <OrganizerReportsPage events={events} />;

}


function PageRoutes() {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";


    // Dynamic event routes

    const editEventRoute = pathname.match(
        /^\/organizer\/events\/([^/]+)\/edit$/
    );

    if (editEventRoute) {

        return (
            <EditEventPage eventId={editEventRoute[1]} />
        );

    }

    const eventRoute = pathname.match(
        /^\/events\/([^/]+)$/
    );

    if (eventRoute) {

        return (
            <EventDetailsPage eventId={eventRoute[1]} />
        );

    }


    switch (pathname) {

        // Public pages

        case "/":
        case "/discover":
            return <DiscoverEventsPage />;


        // Authentication

        case "/login":
        case "/sign-in":
            return (
                <SignInPage
                    signInHref="/sign-in"
                    registerHref="/register"
                />
            );

        case "/register":
        case "/sign-up":
            return (
                <RegisterPage signInHref="/sign-in" />
            );

        case "/forgot-password":
            return <ForgotPasswordPage />;


        // Attendee pages

        case "/profile":
        case "/my-profile":
            return <MyProfilePage />;

        case "/account/security":
            return <PasswordSecurityPage />;

        case "/booking":
            return <TicketBookingPage />;

        case "/my-bookings":
            return <MyBookingsPage />;

        case "/saved-events":
            return <SavedEventsPage />;


        // Organizer pages

        case "/organizer":
        case "/organizer/overview":
            return <OrganizerOverviewPage />;

        case "/organizer/events":
            return <MyEventsPage />;

        case "/organizer/events/create":
            return <CreateEventPage />;

        case "/organizer/tickets":
        case "/organizer/ticket-types":
            return <TicketTypesPreview />;

        case "/organizer/venues":
            return <OrganizerVenuesPage />;

        case "/organizer/venues/edit":
            return <OrganizerVenuesPage previewEdit />;

        case "/organizer/schedules":
            return <OrganizerSchedulesPage />;

        case "/organizer/bookings":
            return <OrganizerBookingsPage />;

        case "/organizer/reports":
            return <ReportsPreview />;

        case "/organizer/account-settings":
            return <OrganizerAccountSettingsPage />;


        // Admin pages

        case "/admin":
        case "/admin/dashboard":
            return <AdminOverviewPage />;

        case "/admin/users":
            return <AdminUserManagementPage />;

        case "/admin/events":
            return <AdminEventsPage />;

        case "/admin/categories":
            return <AdminCategoriesPage />;

        case "/admin/venues":
            return <AdminVenuesPage />;

        case "/admin/bookings":
            return <AdminBookingsPage />;

        case "/admin/reports":
            return <ReportsPreview admin />;

        case "/admin/settings":
            return <AdminSettingsPage />;


        // Page not found

        default:
            return (
                <main className="app">
                    <section className="welcome">

                        <h1>Page not found</h1>

                        <p>This page is unavailable.</p>

                        <a href="/discover">
                            Return to EventHub
                        </a>

                    </section>
                </main>
            );

    }

}


function App() {

    return (
        <>
            <PreviewNavigation />
            <PageRoutes />
        </>
    );

}

export default App;