import { test } from "node:test";
import assert from "node:assert/strict";

import User from "../src/models/User.js";
import { verifyPassword } from "../src/services/passwordService.js";
import { registerUser } from "../src/services/authService.js";

const validData = {
    fullName: "Alex Morgan",
    email: "alex@example.test",
    password: "ExamplePassword123!"
};

test("registers a valid attendee account", async (t) => {
    t.mock.method(User, "exists", async (query) => {
        assert.deepEqual(query, {
            email: "alex@example.test"
        });

        return null;
    });

    t.mock.method(User, "create", async (data) => {
        assert.equal(data.fullName, "Alex Morgan");
        assert.equal(data.email, "alex@example.test");
        assert.equal(data.role, "attendee");

        assert.notEqual(
            data.passwordHash,
            validData.password
        );

        assert.equal(
            await verifyPassword(
                validData.password,
                data.passwordHash
            ),
            true
        );

        assert.equal("password" in data, false);

        return {
            _id: "507f1f77bcf86cd799439011",
            ...data
        };
    });

    const result = await registerUser({
        ...validData,
        fullName: " Alex Morgan ",
        email: " ALEX@EXAMPLE.TEST "
    });

    assert.deepEqual(result, {
        id: "507f1f77bcf86cd799439011",
        fullName: "Alex Morgan",
        email: "alex@example.test",
        role: "attendee"
    });

    assert.equal("passwordHash" in result, false);
});

test("rejects invalid registration details", async (t) => {
    const exists = t.mock.method(
        User, "exists", async () => null
    );

    await assert.rejects(
        registerUser({
            ...validData,
            email: "invalid-email"
        }),
        { statusCode: 400 }
    );

    assert.equal(exists.mock.calls.length, 0);
});

test("rejects public admin registration", async (t) => {
    const exists = t.mock.method(
        User, "exists", async () => null
    );

    await assert.rejects(
        registerUser({
            ...validData,
            role: "admin"
        }),
        { statusCode: 400 }
    );

    assert.equal(exists.mock.calls.length, 0);
});

test("rejects public organizer registration", async (t) => {
    const exists = t.mock.method(
        User, "exists", async () => null
    );

    await assert.rejects(
        registerUser({
            ...validData,
            role: "organizer"
        }),
        { statusCode: 400 }
    );

    assert.equal(exists.mock.calls.length, 0);
});

test("rejects an already registered email", async (t) => {
    t.mock.method(User, "exists", async () => ({
        _id: "existing-user"
    }));

    const create = t.mock.method(
        User, "create", async () => ({})
    );

    await assert.rejects(
        registerUser(validData),
        { statusCode: 409 }
    );

    assert.equal(create.mock.calls.length, 0);
});

test("handles duplicate email database conflicts", async (t) => {
    t.mock.method(User, "exists", async () => null);

    t.mock.method(User, "create", async () => {
        const error = new Error("Duplicate email");
        error.code = 11000;
        throw error;
    });

    await assert.rejects(
        registerUser(validData),
        { statusCode: 409 }
    );
});

test("propagates unexpected database errors", async (t) => {
    const error = new Error("Database unavailable");

    t.mock.method(User, "exists", async () => {
        throw error;
    });

    await assert.rejects(
        registerUser(validData),
        (received) => received === error
    );
});
