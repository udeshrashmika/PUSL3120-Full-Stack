import test from "node:test";
import assert from "node:assert/strict";
import User from "../src/models/User.js";

const validUser = {
    fullName: "Demo User",
    email: "demo@example.test",
    passwordHash: "test-hash-placeholder"
};

test("validates user and assigns default attendee role", async () => {
    const user = new User({
        ...validUser,
        fullName: "  Demo User  ",
        email: "  DEMO@EXAMPLE.TEST  "
    });

    await user.validate();

    assert.equal(user.fullName, "Demo User");
    assert.equal(user.email, "demo@example.test");
    assert.equal(user.role, "attendee");
});

for (const field of ["fullName", "email", "passwordHash"]) {
    test(`rejects missing ${field}`, async () => {
        const data = { ...validUser };
        delete data[field];

        const user = new User(data);

        await assert.rejects(
            () => user.validate(),
            (error) => error.errors?.[field]?.kind === "required"
        );
    });
}

test("rejects invalid user role", async () => {
    const user = new User({
        ...validUser,
        role: "invalid-role"
    });

    await assert.rejects(
        () => user.validate(),
        (error) => error.errors?.role?.kind === "enum"
    );
});

test("configures password hash exclusion from queries", () => {
    assert.equal(
        User.schema.path("passwordHash").options.select,
        false
    );
});

test("configures a unique email index", () => {
    assert.equal(
        User.schema.path("email").options.unique,
        true
    );
});

test("configures creation and update timestamps", () => {
    assert.ok(User.schema.path("createdAt"));
    assert.ok(User.schema.path("updatedAt"));
});
