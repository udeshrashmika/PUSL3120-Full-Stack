import User from "../models/User.js";
import { hashPassword } from "./passwordService.js";
import {
    normalizeEmail,
    validateRegistration
} from "./userValidation.mjs";

export class RegistrationError extends Error {
    constructor(message, statusCode, errors = []) {
        super(message);
        this.name = "RegistrationError";
        this.statusCode = statusCode;
        this.errors = errors;
    }
}

export async function registerUser(data) {
    const errors = validateRegistration(data);

    if (errors.length > 0) {
        throw new RegistrationError(
            "Registration validation failed.",
            400,
            errors
        );
    }

    const email = normalizeEmail(data.email);

    const existingUser = await User.exists({ email });

    if (existingUser) {
        throw new RegistrationError(
            "Email address is already registered.",
            409
        );
    }

    const passwordHash = await hashPassword(data.password);

    try {
        const user = await User.create({
            fullName: data.fullName.trim(),
            email,
            passwordHash,
            role: "attendee"
        });

        return {
            id: user._id.toString(),
            fullName: user.fullName,
            email: user.email,
            role: user.role
        };
    } catch (error) {
        if (error.code === 11000) {
            throw new RegistrationError(
                "Email address is already registered.",
                409
            );
        }

        throw error;
    }
}
