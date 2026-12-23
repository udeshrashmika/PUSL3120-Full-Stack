import "./RegisterPage.css";

export default function RegisterPage() {
    return (
        <main className="register-page">
            <section className="register-card">
                <h1>Create your account</h1>

                <form onSubmit={(event) => event.preventDefault()}>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                    />

                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                    />

                    <button type="submit" disabled>
                        Create Account
                    </button>

                    <p className="register-note">
                        Account registration is not connected yet.
                    </p>
                </form>
            </section>
        </main>
    );
}
