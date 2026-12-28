import { totals } from "./reportTotals.mjs";

export function adminReport(events, search = "", status = "") {
    const term = search.trim().toLowerCase();
    const rows = events.filter(event =>
        (!status || event.status === status) && event.title.toLowerCase().includes(term)
    );
    return { rows, summary: totals(rows) };
}
