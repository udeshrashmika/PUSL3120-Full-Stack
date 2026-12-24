import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import User from "../src/models/User.js";

test("User model MongoDB integration", async (t) => {
    const uri = process.env.MONGODB_URI;
    const url = new URL(uri);

    if (
        url.hostname !== "127.0.0.1" ||
        url.port !== "27018" ||
        url.pathname !== "/eventhub"
    ) {
        throw new Error("Local EventHub test database required.");
    }

    const email = `test-${randomUUID()}@example.test`;

    let user;

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000
        });

        await User.init();

        await t.test("creates a user", async () => {
            user = await User.create({
                fullName: "Integration Test User",
                email,
                passwordHash: "test-hash-placeholder"
            });

            assert.ok(user._id);
            assert.equal(user.role, "attendee");
        });

        await t.test("reads a user", async () => {
            const found = await User.findById(user._id);

            assert.ok(found);
            assert.equal(found.email, email);
            assert.equal(found.passwordHash, undefined);
        });

        await t.test("rejects duplicate email", async () => {
            await assert.rejects(
                () => User.create({
                    fullName: "Duplicate Test User",
                    email,
                    passwordHash: "test-hash-placeholder"
                }),
                (error) => error.code === 11000
            );
        });

        await t.test("updates a user", async () => {
            user.fullName = "Updated Test User";
            await user.save();

            const updated = await User.findById(user._id);

            assert.equal(updated.fullName, "Updated Test User");
        });

        await t.test("deletes a user", async () => {
            await User.deleteOne({ _id: user._id });

            const deleted = await User.findById(user._id);

            assert.equal(deleted, null);
        });
    } finally {
        try {
            if (mongoose.connection.readyState === 1) {
                await User.deleteMany({ email });
            }
        } finally {
            await mongoose.disconnect();
        }
    }
});
