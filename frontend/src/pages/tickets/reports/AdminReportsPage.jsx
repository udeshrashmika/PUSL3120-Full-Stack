import { useState } from "react";
import { adminReport } from "./adminReport.mjs";
import "./OrganizerReportsPage.css";
import "./AdminReportsPage.css";

const format = value => value.toLocaleString("en-US");

export default function AdminReportsPage({ events }) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const statuses = [...new Set(events.map(event => event.status))];
    const { rows, summary } = adminReport(events, search, status);

    return <div className="ar-preview">
        <header><strong>Event<span>Hub</span></strong> Admin workspace</header>
        <main className="or-page">
            <h1>Admin reports</h1>
            <p>Demo only · Sample events in this tab. Live platform data is unavailable.</p>
            <div className="ar-controls">
                <label>Find an event
                    <input type="search" placeholder="Search by event name" value={search}
                        onChange={e => setSearch(e.target.value)} />
                </label>
                <label>Event status
                    <select value={status} onChange={e => setStatus(e.target.value)}>
                        <option value="">All statuses</option>
                        {statuses.map(value => <option key={value}>{value}</option>)}
                    </select>
                </label>
                <button onClick={() => { setSearch(""); setStatus(""); }}>Reset filters</button>
            </div>
            <dl className="or-summary" aria-live="polite">
                <div><dt>Events shown</dt><dd>{rows.length}</dd></div>
                <div><dt>Tickets sold</dt><dd>{format(summary.sold)}</dd></div>
                <div><dt>Available</dt><dd>{format(summary.available)}</dd></div>
                <div><dt>Unallocated</dt><dd>{format(summary.unallocated)}</dd></div>
            </dl>
            <section className="ar-panel">
                <h2>Ticket sales</h2>
                <p>Sales are shown against the full capacity of each event.</p>
                {rows.length === 0 && <p role="status">No matching events. Try resetting the filters.</p>}
                {rows.map(row => <article key={row.id}>
                    <div><h3>{row.title}</h3><small>{row.status}</small></div>
                    <div>
                        <strong>{format(row.sold)} / {format(row.capacity)} sold</strong>
                        <progress aria-label={row.title + " tickets sold"} max={row.capacity || 1} value={row.sold} />
                    </div>
                    <div>{format(row.available)} available<small>{format(row.unallocated)} unallocated</small></div>
                </article>)}
            </section>
            <section className="ar-panel">
                <h2>Bookings</h2>
                <p>Booking counts are unavailable in this demo. One booking can include multiple tickets.</p>
            </section>
        </main>
    </div>;
}
