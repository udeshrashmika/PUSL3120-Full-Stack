export function normalizeEmail(email) {
    if (typeof email !== "string") {
        return "";
    }

    return email.trim().toLowerCase();
}

export function validateRegistration(data) {
    const errors = [];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return ["Registration data is required."];
    }

    if (typeof data.fullName !== "string" || !data.fullName.trim()) {
        errors.push("Full name is required.");
    }

    const email = normalizeEmail(data.email);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.push("A valid email address is required.");
    }

    if (typeof data.password !== "string" || [...data.password].length < 15) {
        errors.push("Password must contain at least 15 characters.");
    } else if (Buffer.byteLength(data.password, "utf8") > 72) {
        errors.push("Password exceeds the supported length.");
    }

    if (data.role !== undefined && data.role !== "attendee") {
        errors.push("The selected role is not allowed for public registration.");
    }

    return errors;
}
