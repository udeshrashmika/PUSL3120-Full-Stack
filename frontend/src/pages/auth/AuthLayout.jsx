import "./AuthLayout.css";

export default function AuthLayout({
    children,
    signInHref = "/sign-in"
}) {

    const pathname =
        window.location.pathname.replace(/\/+$/, "") || "/";

    return (

        <div className="auth-layout">

            <header className="auth-header">

                <a className="auth-brand" href="/discover">

                    <span
                        className="auth-brand-icon"
                        aria-hidden="true"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>

                    <span>
                        Event<span>Hub</span>
                    </span>

                </a>

                <nav
                    className="auth-navigation"
                    aria-label="Main navigation"
                >

                    <a
                        href="/discover"
                        aria-current={
                            pathname === "/discover"
                                ? "page"
                                : undefined
                        }
                    >
                        Discover
                    </a>

                    <a
                        href="/my-bookings"
                        aria-current={
                            pathname === "/my-bookings"
                                ? "page"
                                : undefined
                        }
                    >
                        My bookings
                    </a>

                    <a
                        href="/saved-events"
                        aria-current={
                            pathname === "/saved-events"
                                ? "page"
                                : undefined
                        }
                    >
                        Saved events
                    </a>

                </nav>

                <div className="auth-header-actions">

                    <span className="auth-role">
                        Attendee
                    </span>

                    <a
                        className="auth-header-button"
                        href={signInHref}
                    >
                        Sign in
                    </a>

                </div>

            </header>

            <main className="auth-main">

                <div className="auth-shell">

                    <aside className="auth-hero">

                        <div className="auth-hero-content">

                            <h2>
                                Great experiences start with EventHub.
                            </h2>

                            <p>
                                Discover events and keep every memorable
                                moment in one place.
                            </p>

                        </div>

                    </aside>

                    <section className="auth-form-panel">

                        {children}

                    </section>

                </div>

            </main>

            <footer className="auth-footer">

                <strong>EventHub</strong>

                <span>
                    Event management platform
                </span>

            </footer>

        </div>

    );

}