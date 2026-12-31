import { useState } from "react";

import {
    AttendeeHeader,
    PreviewFooter
} from "../venues/VenuePreviewLayout.jsx";


export default function ForgotPasswordPage() {

    const [message, setMessage] = useState("");


    function handleSubmit(event) {

        event.preventDefault();

        setMessage(
            "Demo reset request completed. No email was sent."
        );

    }


    function handleSignIn() {

        window.location.assign("/sign-in");

    }


    return (

        <div className="eh-discover">

            {/* Attendee Header */}

            <AttendeeHeader />


            {/* Password Reset Content */}

            <main className="vp-reset-container">

                <section className="vp-reset-layout">

                    {/* Welcome Banner */}

                    <div className="vp-reset-banner">

                        <div>

                            <h2>

                                Great experiences start with EventHub.

                            </h2>

                            <p>

                                Discover events and keep every memorable
                                moment in one place.

                            </p>

                        </div>

                    </div>


                    {/* Reset Password Form */}

                    <section className="vp-reset-form">

                        <h1>Reset password</h1>

                        <p>

                            Enter your demo email address.

                        </p>


                        <form
                            onSubmit={handleSubmit}
                            className="vp-form"
                        >

                            <label>

                                Email address

                                <input
                                    name="email"
                                    type="email"
                                    placeholder="alex@example.test"
                                    autoComplete="off"
                                    onChange={() => setMessage("")}
                                    required
                                />

                            </label>


                            <button
                                type="submit"
                                className="eh-primary-button"
                            >

                                Send demo reset link

                            </button>

                        </form>


                        {/* Return to Sign In */}

                        <div className="vp-between">

                            <span>

                                Already have an account?

                            </span>

                            <button
                                type="button"
                                className="vp-text-button"
                                onClick={handleSignIn}
                            >

                                Sign in

                            </button>

                        </div>


                        {/* Preview Notice */}

                        <p className="vp-note">

                            Frontend preview only. Do not enter real
                            credentials; nothing is sent to a server.

                        </p>


                        {/* Reset Request Result */}

                        {message && (

                            <p
                                className="vp-message"
                                role="status"
                            >

                                {message}

                            </p>

                        )}

                    </section>

                </section>

            </main>


            <PreviewFooter />

        </div>

    );

}