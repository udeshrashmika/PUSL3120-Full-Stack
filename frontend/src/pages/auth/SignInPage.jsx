import AuthLayout from "./AuthLayout.jsx";
import "./SignInPage.css";

export default function SignInPage({
    signInHref = "/sign-in",
    registerHref = "/register"
}) {

    function handleDemoSignIn() {

        window.location.assign("/profile");

    }


    function handleSubmit(event) {

        event.preventDefault();

        handleDemoSignIn();

    }


    return (

        <AuthLayout signInHref={signInHref}>

            <div className="signin-form">

                <h1>Welcome back</h1>

                <p className="signin-subtitle">

                    Sign in to manage your bookings.

                </p>


                <form onSubmit={handleSubmit}>

                    <label htmlFor="email">
                        Email address
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@example.test"
                        autoComplete="off"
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
                        autoComplete="off"
                        required
                    />


                    <div className="signin-meta">

                        <span>
                            Use demo credentials only
                        </span>

                        <a href="/forgot-password">
                            Forgot password?
                        </a>

                    </div>


                    <button
                        className="signin-primary"
                        type="submit"
                    >
                        Sign in to demo
                    </button>


                    <button
                        className="signin-secondary"
                        type="button"
                        onClick={handleDemoSignIn}
                    >
                        Continue with demo account
                    </button>

                </form>


                <div className="signin-meta signin-register">

                    <span>
                        Don't have an account?
                    </span>

                    <a href={registerHref}>
                        Create account
                    </a>

                </div>


                <p className="signin-note">

                    Frontend preview only. Demo sign-in opens
                    a sample profile. No account is authenticated,
                    and no credentials are stored or sent to a server.
                    Do not enter real credentials.

                </p>

            </div>

        </AuthLayout>

    );

}