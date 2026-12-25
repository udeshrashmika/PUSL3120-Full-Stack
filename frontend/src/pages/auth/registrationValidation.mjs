export function validateRegistrationForm(values) {
    const errors = {};

    if (!values.fullName.trim()) {
        errors.fullName = "Full name is required.";
    }

    const email = values.email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.email = "A valid email address is required.";
    }

    const password = values.password;

    if (typeof password !== "string" || [...password].length < 15) {
        errors.password = "Password must contain at least 15 characters.";
    } else if (new TextEncoder().encode(password).length > 72) {
        errors.password = "Password exceeds the supported length.";
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password.";
    } else if (values.confirmPassword !== password) {
        errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
}
