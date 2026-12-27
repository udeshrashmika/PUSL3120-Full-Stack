import { useState } from "react";
import AuthLayout from "./AuthLayout.jsx";
import { validateRegistrationForm } from "./registrationValidation.mjs";
import "./RegisterPage.css";

export default function RegisterPage({ signInHref }) {
    const [errors, setErrors] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget)
        );

        setErrors(validateRegistrationForm(values));
    }

    return (
        <AuthLayout signInHref={signInHref}>
            <div className="register-form">
                <h1>Create an account</h1>

                <p className="register-subtitle">
                    Create your EventHub demo account.
                </p>

                <form noValidate onSubmit={handleSubmit}>
                    <label htmlFor="fullName">Full name</label>

                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Alex Morgan"
                        autoComplete="name"
                        aria-invalid={Boolean(errors?.fullName)}
                        aria-describedby={errors?.fullName
                            ? "fullName-error" : undefined}
                        required
                    />

                    <label htmlFor="email">Email address</label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@example.test"
                        autoComplete="email"
                        aria-invalid={Boolean(errors?.email)}
                        aria-describedby={errors?.email
                            ? "email-error" : undefined}
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter demo password"
                        autoComplete="new-password"
                        aria-invalid={Boolean(errors?.password)}
                        aria-describedby={errors?.password
                            ? "password-error" : undefined}
                        required
                    />

                    <label htmlFor="confirmPassword">
                        Confirm password
                    </label>

                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm demo password"
                        autoComplete="new-password"
                        aria-invalid={Boolean(errors?.confirmPassword)}
                        aria-describedby={errors?.confirmPassword
                            ? "confirmPassword-error" : undefined}
                        required
                    />

                    <label htmlFor="role">Account type</label>

                    <select id="role" name="role" defaultValue="attendee">
                        <option value="attendee">Attendee</option>
                    </select>

                    <button type="submit">
                        Validate demo account
                    </button>

                    {errors && Object.keys(errors).length > 0 && (
                        <ul role="alert" className="register-errors">
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field} id={`${field}-error`}>
                                    {message}
                                </li>
                            ))}
                        </ul>
                    )}

                    {errors && Object.keys(errors).length === 0 && (
                        <p role="status" className="register-success">
                            Validation passed. No account has been created.
                        </p>
                    )}
                </form>

                <div className="register-login">
                    <span>Already have an account?</span>

                    {signInHref ? (
                        <a href={signInHref}>Sign in</a>
                    ) : (
                        <span aria-disabled="true">Sign in</span>
                    )}
                </div>

                <p className="register-note">
                    Frontend preview only. Do not enter real credentials;
                    nothing is sent to a server.
                </p>
            </div>
        </AuthLayout>
    );
}
