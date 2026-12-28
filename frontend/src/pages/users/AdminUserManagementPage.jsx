import { useState } from "react";
import "../auth/AuthLayout.css";
import AdminEditUserDialog from "./AdminEditUserDialog.jsx";
import "./AdminUserManagementPage.css";

const demoUsers = [
    {
        id: "1",
        fullName: "Alex Morgan",
        email: "alex@example.test",
        role: "Attendee",
        status: "Active"
    },
    {
        id: "2",
        fullName: "Nethmi Silva",
        email: "nethmi@example.test",
        role: "Organizer",
        status: "Active"
    },
    {
        id: "3",
        fullName: "Sam Fernando",
        email: "sam@example.test",
        role: "Attendee",
        status: "Active"
    },
    {
        id: "4",
        fullName: "Jamie Perera",
        email: "jamie@example.test",
        role: "Organizer",
        status: "Suspended"
    },
    {
        id: "5",
        fullName: "Demo Admin",
        email: "admin@example.test",
        role: "Admin",
        status: "Active"
    }
];

const navigation = [
    "Overview", "Users", "Events", "Categories",
    "Venues", "Bookings", "Reports", "Settings"
];

function getInitials(name) {
    return name.split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
}

export default function AdminUserManagementPage() {
    const [users, setUsers] = useState(demoUsers);
    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    const query = search.trim().toLowerCase();

    const filteredUsers = users.filter((user) =>
        `${user.fullName} ${user.email} ${user.role}`
            .toLowerCase()
            .includes(query)
    );

    function saveUser(updatedUser) {
        const duplicateEmail = users.some((user) =>
            user.id !== updatedUser.id &&
            user.email.toLowerCase() === updatedUser.email.toLowerCase()
        );

        if (duplicateEmail) {
            return "This email address is already in use.";
        }

        setUsers((current) => current.map((user) =>
            user.id === updatedUser.id ? updatedUser : user
        ));

        setSelectedUser(null);
        return "";
    }

    function toggleStatus(id) {
        setUsers((current) => current.map((user) =>
            user.id === id && user.role !== "Admin"
                ? {
                    ...user,
                    status: user.status === "Active"
                        ? "Suspended" : "Active"
                }
                : user
        ));
    }

    function removeUser(user) {
        if (user.role === "Admin") return;

        if (window.confirm(`Remove ${user.fullName} from the demo list?`)) {
            setUsers((current) =>
                current.filter((item) => item.id !== user.id)
            );
        }
    }

    return (
        <div className="auth-layout admin-users-page">
            <header className="auth-header">
                <a className="auth-brand" href="/">
                    <span className="auth-brand-icon" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                    <span>Event<span>Hub</span></span>
                </a>

                <span className="admin-workspace-label">
                    Admin workspace
                </span>

                <div className="auth-header-actions">
                    <span className="auth-role">Admin</span>
                </div>
            </header>

            <div className="admin-users-layout">
                <aside className="admin-users-sidebar">
                    <p>Admin workspace</p>

                    <nav aria-label="Admin navigation">
                        {navigation.map((item) => (
                            <span
                                key={item}
                                className={item === "Users"
                                    ? "admin-nav-active" : ""}
                                aria-current={item === "Users"
                                    ? "page" : undefined}
                                aria-disabled={item !== "Users"}
                            >
                                {item}
                            </span>
                        ))}
                    </nav>

                    <div className="admin-sidebar-bottom">
                        <a href="/">Attendee site</a>
                        <small>Fictional data - UI preview</small>
                    </div>
                </aside>

                <main className="admin-users-main">
                    <div className="admin-users-heading">
                        <div>
                            <h1>User management</h1>
                            <p>Manage account access and user roles.</p>
                        </div>

                        <button
                            className="admin-primary"
                            type="button"
                            disabled
                            title="Account creation is not connected"
                        >
                            + Add user
                        </button>
                    </div>

                    <section className="admin-users-card">
                        <div className="admin-users-toolbar">
                            <h2>Users</h2>
                            <p>Sample accounts for the EventHub preview.</p>

                            <div className="admin-search-row">
                                <input
                                    type="search"
                                    aria-label="Search users"
                                    placeholder="Search users"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)}
                                />

                                <span>
                                    {filteredUsers.length} records
                                </span>
                            </div>
                        </div>

                        <div className="admin-table-scroll">
                            <table className="admin-users-table">
                                <thead>
                                    <tr>
                                        <th scope="col">User</th>
                                        <th scope="col">Role</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id}>
                                            <td>
                                                <div className="admin-user-info">
                                                    <span className="admin-user-avatar">
                                                        {getInitials(user.fullName)}
                                                    </span>

                                                    <div>
                                                        <strong>{user.fullName}</strong>
                                                        <small>{user.email}</small>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>{user.role}</td>

                                            <td>
                                                <span className={
                                                    `admin-status ${user.status === "Active"
                                                        ? "admin-status-active"
                                                        : "admin-status-suspended"}`
                                                }>
                                                    {user.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-row-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedUser(user)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={user.status === "Active"
                                                            ? "admin-danger" : ""}
                                                        disabled={user.role === "Admin"}
                                                        onClick={() => toggleStatus(user.id)}
                                                    >
                                                        {user.status === "Active"
                                                            ? "Suspend" : "Activate"}
                                                    </button>

                                                    {user.role !== "Admin" && (
                                                        <button
                                                            type="button"
                                                            className="admin-danger"
                                                            onClick={() => removeUser(user)}
                                                        >
                                                            Remove
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredUsers.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="admin-empty">
                                                No matching users found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>

            {selectedUser && (
                <AdminEditUserDialog
                    user={selectedUser}
                    onSave={saveUser}
                    onClose={() => setSelectedUser(null)}
                />
            )}
        </div>
    );
}
