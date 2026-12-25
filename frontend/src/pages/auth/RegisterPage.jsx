import { useState } from "react";
import { validateRegistrationForm } from "./registrationValidation.mjs";
import "./RegisterPage.css";

export default function RegisterPage() {
    const [errors, setErrors] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget)
        );

        setErrors(validateRegistrationForm(values));
    }

    return (
        <main className="register-page">
            <section className="register-card">
                <h1>Create your account</h1>

                <form noValidate onSubmit={handleSubmit}>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        id="fullName"
                        name="fullName"
                        aria-invalid={Boolean(errors?.fullName)}
                        aria-describedby={errors?.fullName ? "fullName-error" : undefined}
                        type="text"
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        name="email"
                        aria-invalid={Boolean(errors?.email)}
                        aria-describedby={errors?.email ? "email-error" : undefined}
                        type="email"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        aria-invalid={Boolean(errors?.password)}
                        aria-describedby={errors?.password ? "password-error" : undefined}
                        type="password"
                        autoComplete="new-password"
                        required
                    />

                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        aria-invalid={Boolean(errors?.confirmPassword)}
                        aria-describedby={errors?.confirmPassword ? "confirmPassword-error" : undefined}
                        type="password"
                        autoComplete="new-password"
                        required
                    />

                    <button type="submit">
                        Validate details
                    </button>

                    {errors && Object.keys(errors).length > 0 && (
                        <ul role="alert" className="register-errors">
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field} id={`${field}-error`}>{message}</li>
                            ))}
                        </ul>
                    )}

                    {errors && Object.keys(errors).length === 0 && (
                        <p role="status" className="register-note">
                            Validation passed. No account has been created.
                        </p>
                    )}

                    <p className="register-note">
                        Account registration is not connected yet.
                    </p>
                </form>
            </section>
        </main>
    );
}
