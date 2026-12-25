import test from "node:test";
import assert from "node:assert/strict";
import { validateRegistrationForm } from "../src/pages/auth/registrationValidation.mjs";

const validData = {
    fullName: "Test User",
    email: "test@example.com",
    password: "example-password-2026",
    confirmPassword: "example-password-2026"
};

test("accepts valid registration details", () => {
    assert.deepEqual(validateRegistrationForm(validData), {});
});

test("rejects an empty full name", () => {
    const errors = validateRegistrationForm({
        ...validData, fullName: " "
    });
    assert.ok(errors.fullName);
});

test("rejects an invalid email address", () => {
    const errors = validateRegistrationForm({
        ...validData, email: "invalid-email"
    });
    assert.ok(errors.email);
});

test("rejects a short password", () => {
    const errors = validateRegistrationForm({
        ...validData, password: "short"
    });
    assert.ok(errors.password);
});

test("rejects an oversized password", () => {
    const errors = validateRegistrationForm({
        ...validData, password: "a".repeat(73)
    });
    assert.ok(errors.password);
});

test("rejects mismatched passwords", () => {
    const errors = validateRegistrationForm({
        ...validData, confirmPassword: "different-password"
    });
    assert.ok(errors.confirmPassword);
});

test("requires password confirmation", () => {
    const errors = validateRegistrationForm({
        ...validData, confirmPassword: ""
    });
    assert.ok(errors.confirmPassword);
});

test("accepts exactly 72 UTF-8 bytes", () => {
    const password = "\u{1F600}".repeat(18);

    const errors = validateRegistrationForm({
        ...validData,
        password,
        confirmPassword: password
    });

    assert.deepEqual(errors, {});
});

test("rejects Unicode passwords exceeding 72 bytes", () => {
    const password = "\u{1F600}".repeat(19);

    const errors = validateRegistrationForm({
        ...validData,
        password,
        confirmPassword: password
    });

    assert.ok(errors.password);
});
