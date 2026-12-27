import { useState } from "react";
import AuthLayout from "./AuthLayout.jsx";
import "./SignInPage.css";

export default function SignInPage({ signInHref, registerHref }) {
    const [notice, setNotice] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setNotice("Demo preview only. No account has been signed in.");
    }

    return (
        <AuthLayout signInHref={signInHref}>
            <div className="signin-form">
                <h1>Welcome back</h1>
                <p className="signin-subtitle">
                    Sign in to manage your bookings.
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email address</label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@example.test"
                        autoComplete="off"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter demo password"
                        autoComplete="off"
                        required
                    />

                    <div className="signin-meta">
                        <span>Use demo credentials only</span>
                        <span aria-disabled="true">
                            Forgot password?
                        </span>
                    </div>

                    <button className="signin-primary" type="submit">
                        Sign in to demo
                    </button>

                    <button
                        className="signin-secondary"
                        type="button"
                        onClick={() => setNotice(
                            "Demo account preview. No session has been created."
                        )}
                    >
                        Continue with demo account
                    </button>
                </form>

                <div className="signin-meta signin-register">
                    <span>Don't have an account?</span>

                    {registerHref ? (
                        <a href={registerHref}>Create account</a>
                    ) : (
                        <span aria-disabled="true">Create account</span>
                    )}
                </div>

                {notice && (
                    <p className="signin-notice" role="status">
                        {notice}
                    </p>
                )}

                <p className="signin-note">
                    Frontend preview only. Do not enter real credentials;
                    nothing is sent to a server.
                </p>
            </div>
        </AuthLayout>
    );
}
