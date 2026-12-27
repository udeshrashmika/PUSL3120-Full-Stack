import "./SignInPage.css";

export default function SignInPage() {
    return (
        <main className="signin-page">
            <section className="signin-card">
                <h1>Sign In</h1>

                <form onSubmit={(event) => event.preventDefault()}>
                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit" disabled>
                        Sign In
                    </button>

                    <p className="signin-note">
                        Account sign-in is not connected yet.
                    </p>
                </form>
            </section>
        </main>
    );
}
