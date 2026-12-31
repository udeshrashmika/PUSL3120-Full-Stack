import { useState } from "react";

import "../auth/AuthLayout.css";
import "./MyProfilePage.css";

const initialProfile = {
    fullName: "Alex Morgan",
    email: "alex@example.test",
    phone: "",
    city: "Colombo"
};


export default function MyProfilePage() {

    const [profile, setProfile] = useState(initialProfile);
    const [notice, setNotice] = useState("");

    const initials = profile.fullName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");


    function handleSubmit(event) {

        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget)
        );

        if (!values.fullName.trim()) {

            setNotice("Please enter your full name.");

            return;

        }

        setProfile({
            ...values,
            fullName: values.fullName.trim()
        });

        setNotice(
            "Profile updated in the preview. Nothing was saved to a server."
        );

    }


    function handleSignOut() {

        window.location.assign("/sign-in");

    }


    return (

        <div className="auth-layout profile-page">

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

                    <a href="/discover">
                        Discover
                    </a>

                    <a href="/my-bookings">
                        My bookings
                    </a>

                    <a href="/saved-events">
                        Saved events
                    </a>

                </nav>

                <div className="auth-header-actions">

                    <span className="auth-role">
                        Attendee
                    </span>

                    <a
                        className="auth-header-button"
                        href="/profile"
                        aria-label="My profile"
                        aria-current="page"
                    >
                        {initials}
                    </a>

                </div>

            </header>

            <main className="profile-main">

                <h1>My profile</h1>

                <p className="profile-subtitle">

                    Manage your contact information and account settings.

                </p>

                <div className="profile-layout">

                    <aside className="profile-sidebar">

                        <div className="profile-active">

                            Personal information

                        </div>


                        <button
                            type="button"
                            onClick={() =>
                                window.location.assign("/account/security")
                            }
                        >
                            Password &amp; security
                        </button>


                        <button
                            className="profile-signout"
                            type="button"
                            onClick={handleSignOut}
                        >
                            Sign out
                        </button>

                    </aside>

                    <section className="profile-card">

                        <div className="profile-summary">

                            <div className="profile-avatar">

                                {initials}

                            </div>

                            <div>

                                <h2>{profile.fullName}</h2>

                                <p>Attendee account</p>

                            </div>

                        </div>


                        {/* Profile Form */}

                        <form onSubmit={handleSubmit}>

                            <div className="profile-fields">

                                <label>

                                    Full name

                                    <input
                                        name="fullName"
                                        defaultValue={profile.fullName}
                                        autoComplete="name"
                                        required
                                    />

                                </label>


                                <label>

                                    Email address

                                    <input
                                        name="email"
                                        type="email"
                                        defaultValue={profile.email}
                                        autoComplete="email"
                                        required
                                    />

                                </label>


                                <label>

                                    Phone number

                                    <input
                                        name="phone"
                                        type="tel"
                                        defaultValue={profile.phone}
                                        autoComplete="tel"
                                    />

                                </label>


                                <label>

                                    City

                                    <input
                                        name="city"
                                        defaultValue={profile.city}
                                        autoComplete="address-level2"
                                    />

                                </label>

                            </div>

                            <div className="profile-actions">

                                <button type="submit">

                                    Save changes

                                </button>

                            </div>

                            {notice && (

                                <p
                                    className="profile-notice"
                                    role="status"
                                >
                                    {notice}
                                </p>

                            )}

                        </form>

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