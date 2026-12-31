import { useState } from "react";
import {
    AttendeeHeader,
    PreviewFooter
} from "../venues/VenuePreviewLayout.jsx";

export default function PasswordSecurityPage() {
    const [message, setMessage] = useState("");

    function showNotice() {
        setMessage("This feature will be connected later.");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);
        const password = data.get("newPassword");
        const confirmation = data.get("confirmation");

        if (password !== confirmation) {
            setMessage("The new passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setMessage("Use at least eight characters.");
            return;
        }

        form.reset();
        setMessage("Demo validation completed. No account was changed.");
    }

    return (
        <div className="eh-discover">
            <AttendeeHeader signedIn onNotice={showNotice} />

            <main className="vp-profile-container">
                <h1>My profile</h1>

                <p className="vp-muted">
                    Manage your contact information and account settings.
                </p>

                <div className="vp-profile-grid">
                    <aside className="vp-card vp-profile-nav">
                        <button onClick={showNotice}>
                            Personal information
                        </button>

                        <button className="vp-active" aria-current="page">
                            Password &amp; security
                        </button>

                        <button onClick={showNotice}>
                            Sign out
                        </button>
                    </aside>

                    <section className="vp-card">
                        <h2>Change password</h2>

                        <p className="vp-muted">
                            Demonstrate the password change flow using
                            fictional values.
                        </p>

                        <form className="vp-form" onSubmit={handleSubmit}>
                            <label>
                                Current password
                                <input
                                    name="currentPassword"
                                    type="password"
                                    autoComplete="off"
                                    placeholder="Enter demo password"
                                    required
                                />
                            </label>

                            <div className="vp-form-columns">
                                <label>
                                    New password
                                    <input
                                        name="newPassword"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Enter new password"
                                        minLength={8}
                                        required
                                    />
                                </label>

                                <label>
                                    Confirm new password
                                    <input
                                        name="confirmation"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Confirm new password"
                                        required
                                    />
                                </label>
                            </div>

                            <div className="vp-actions">
                                <button
                                    type="submit"
                                    className="eh-primary-button"
                                >
                                    Change password
                                </button>
                            </div>
                        </form>

                        {message && (
                            <p className="vp-message" role="status">
                                {message}
                            </p>
                        )}
                    </section>
                </div>
            </main>

            <PreviewFooter />
        </div>
    );
}
