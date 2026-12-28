import { createRoot } from "react-dom/client";
import "../../../index.css";
import { readOrganizerEvents } from "../../events/organizerEventData.js";
import { readPreview } from "../ticketPreview.js";
import OrganizerReportsPage from "./OrganizerReportsPage.jsx";
import { eventSummary } from "./reportTotals.mjs";

const root = createRoot(document.getElementById("root"));
try {
    const events = readOrganizerEvents().map(event => eventSummary(event, readPreview(event)));
    root.render(<OrganizerReportsPage events={events} />);
} catch {
    root.render(<p role="alert">Unable to read preview data. Check the ticket quantities and event capacities before retrying.</p>);
}
