import AdminLayout from "./AdminLayout.jsx";
import AdminEventTable from "./AdminEventTable.jsx";

export default function AdminEventsPage() {
    return (
        <AdminLayout active="Events">
            <h1>Event management</h1>
            <p>Manage event listings, schedules and availability.</p>
            <a className="admin-create" href="/organizer/events/create">+ Create event</a>
            <AdminEventTable />
        </AdminLayout>
    );
}
