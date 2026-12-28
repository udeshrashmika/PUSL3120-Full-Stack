import { createRoot } from "react-dom/client";
import "../../../index.css";
import { readOrganizerEvents } from "../../events/organizerEventData.js";
import { readPreview } from "../ticketPreview.js";
import { eventSummary } from "./reportTotals.mjs";
import AdminReportsPage from "./AdminReportsPage.jsx";

// Local fixtures only. Live reports require server-side admin authorization.
const root = createRoot(document.getElementById("root"));
try {
    const events = readOrganizerEvents().map(event => ({
        ...eventSummary(event, readPreview(event)),
        status: event.status || "Unknown"
    }));
    root.render(<AdminReportsPage events={events} />);
} catch {
    root.render(<p role="alert">Cannot load the demo. Check event capacity and ticket quantities.</p>);
}
