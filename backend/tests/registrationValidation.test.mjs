import test from "node:test";
import assert from "node:assert/strict";
import { validateRegistration } from "../src/services/userValidation.mjs";

const validUser = {
    fullName: "Demo User",
    email: "demo@example.test",
    password: "DemoPassword12345",
    role: "attendee"
};

test("accepts valid registration data", () => {
    assert.deepEqual(validateRegistration(validUser), []);
});

const invalidCases = [
    ["rejects missing full name", { fullName: "" }],
    ["rejects invalid email", { email: "invalid-email" }],
    ["rejects short password", { password: "short" }],
    ["rejects oversized password", { password: "a".repeat(73) }],
    ["rejects admin registration", { role: "admin" }],
    ["rejects invalid roles", { role: "unknown" }]
];

for (const [name, changes] of invalidCases) {
    test(name, () => {
        const errors = validateRegistration({
            ...validUser,
            ...changes
        });

        assert.equal(errors.length, 1);
    });
}

test("rejects missing registration data", () => {
    assert.ok(validateRegistration(null).length > 0);
});
