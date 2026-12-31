import { useState } from "react";
import AuthLayout from "./AuthLayout.jsx";
import { validateRegistrationForm } from "./registrationValidation.mjs";
import "./RegisterPage.css";

export default function RegisterPage({
    signInHref = "/sign-in"
}) {

    const [errors, setErrors] = useState(null);

    const registrationValid =
        errors !== null &&
        Object.keys(errors).length === 0;


    function handleSubmit(event) {

        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget)
        );

        const validationErrors =
            validateRegistrationForm(values);

        setErrors(validationErrors);

    }


    return (

        <AuthLayout signInHref={signInHref}>

            <div className="register-form">

                <h1>Create an account</h1>

                <p className="register-subtitle">
                    Create your EventHub demo account.
                </p>


                <form
                    noValidate
                    onSubmit={handleSubmit}
                    onChange={() => setErrors(null)}
                >

                    <label htmlFor="fullName">
                        Full name
                    </label>

                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Alex Morgan"
                        autoComplete="name"
                        aria-invalid={Boolean(errors?.fullName)}
                        aria-describedby={
                            errors?.fullName
                                ? "fullName-error"
                                : undefined
                        }
                        required
                    />

                    <label htmlFor="email">
                        Email address
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@example.test"
                        autoComplete="email"
                        aria-invalid={Boolean(errors?.email)}
                        aria-describedby={
                            errors?.email
                                ? "email-error"
                                : undefined
                        }
                        required
                    />

                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter demo password"
                        autoComplete="new-password"
                        aria-invalid={Boolean(errors?.password)}
                        aria-describedby={
                            errors?.password
                                ? "password-error"
                                : undefined
                        }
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
                        aria-describedby={
                            errors?.confirmPassword
                                ? "confirmPassword-error"
                                : undefined
                        }
                        required
                    />

                    <label htmlFor="role">
                        Account type
                    </label>

                    <select
                        id="role"
                        name="role"
                        defaultValue="attendee"
                    >

                        <option value="attendee">
                            Attendee
                        </option>

                    </select>

                    <button type="submit">
                        Validate demo account
                    </button>

                    {errors && Object.keys(errors).length > 0 && (

                        <ul
                            role="alert"
                            className="register-errors"
                        >

                            {Object.entries(errors).map(
                                ([field, message]) => (

                                    <li
                                        key={field}
                                        id={`${field}-error`}
                                    >
                                        {message}
                                    </li>

                                )
                            )}

                        </ul>

                    )}

                    {registrationValid && (

                        <>

                            <p
                                role="status"
                                className="register-success"
                            >

                                Validation passed. You can continue
                                to the demo sign-in page.
                                No real account has been created.

                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    window.location.assign(signInHref)
                                }
                            >
                                Continue to Sign In
                            </button>

                        </>

                    )}

                </form>

                <div className="register-login">

                    <span>
                        Already have an account?
                    </span>

                    <a href={signInHref}>
                        Sign in
                    </a>

                </div>

                <p className="register-note">

                    Frontend preview only. Do not enter real credentials.
                    No account information is stored or sent to a server.

                </p>

            </div>

        </AuthLayout>

    );

}