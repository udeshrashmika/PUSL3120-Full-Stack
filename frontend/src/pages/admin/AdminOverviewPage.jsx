import AdminLayout from "./AdminLayout.jsx";
import AdminEventTable from "./AdminEventTable.jsx";
import "./AdminOverviewPage.css";

// Demo data until GET /api/overview/admin is available.
const stats = [
    { label: "Total users", value: 5, note: "Sample accounts" },
    { label: "Published events", value: 3, note: "Live in demo" },
    { label: "Tickets reserved", value: 652, note: "Across all events" },
    { label: "Categories", value: 6, note: "Active categories" }
];
const weekly = [42, 75, 63, 102, 123, 149];
const activity = [
    { title: "Sunset Sessions", date: "Sat, 23 Jan 2027" },
    { title: "Future Forward 2027", date: "Sat, 30 Jan 2027" },
    { title: "Colombo Street Food Fest", date: "Sat, 6 Feb 2027" }
];

export default function AdminOverviewPage() {
    return (
        <AdminLayout active="Overview">
            <h1>Admin overview</h1>
            <p>Monitor the EventHub platform. Demo data.</p>

            <div className="overview-stats">
                {stats.map(({ label, value, note }) => (
                    <section className="overview-card" key={label}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                        <small>{note}</small>
                    </section>
                ))}
            </div>

            <div className="overview-panels">
                <section className="overview-card">
                    <h2>Booking activity</h2>
                    <small>Illustrative reservations by week</small>
                    <ul className="overview-chart">
                        {weekly.map((count, index) => (
                            <li key={index}>
                                <span>{count}</span>
                                <div style={{ height: `${count}px` }}></div>
                                <small>W{index + 1}</small>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="overview-card">
                    <h2>Platform activity</h2>
                    {activity.map(({ title, date }) => (
                        <p className="overview-event" key={title}>
                            <strong>{title}</strong>
                            <small>{date} - Published</small>
                        </p>
                    ))}
                </section>
            </div>
            <AdminEventTable />
        </AdminLayout>
    );
}
