import "../auth/AuthLayout.css";
import "./AdminLayout.css";

const navigation = [
    { label: "Overview", href: "/admin" },
    { label: "Users" },
    { label: "Events", href: "/admin/events" },
    { label: "Categories", href: "/admin/categories" },
    { label: "Venues" },
    { label: "Bookings" },
    { label: "Reports" },
    { label: "Settings" }
];

export default function AdminLayout({ active, children }) {
    return (
        <div className="auth-layout">
            <header className="auth-header">
                <a className="auth-brand" href="/">
                    <span className="auth-brand-icon" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </span>
                    <span>Event<span>Hub</span></span>
                </a>
                <div className="auth-header-actions">
                    <span className="auth-role">Admin</span>
                </div>
            </header>

            <div className="eh-admin-body">
                <aside className="eh-admin-sidebar">
                    <p>Admin workspace</p>
                    <nav aria-label="Admin navigation">
                        {navigation.map(({ label, href }) => (
                            <a
                                key={label}
                                href={href}
                                aria-current={label === active ? "page" : undefined}
                            >
                                {label}
                            </a>
                        ))}
                    </nav>
                </aside>
                <main className="eh-admin-main">{children}</main>
            </div>
        </div>
    );
}
