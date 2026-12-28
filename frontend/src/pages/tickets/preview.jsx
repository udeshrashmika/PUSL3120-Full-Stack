import { createRoot } from "react-dom/client";
import "../../index.css";
import { readOrganizerEvents } from "../events/organizerEventData.js";
import TicketTypesPage from "./TicketTypesPage.jsx";
import { readPreview, savePreview } from "./ticketPreview.js";

// Only this separate Vite preview reads demo data. No test credentials or HTTP writes.
const events = readOrganizerEvents();
createRoot(document.getElementById("root")).render(
    <TicketTypesPage events={events} readTickets={readPreview} saveTickets={savePreview} />
);
