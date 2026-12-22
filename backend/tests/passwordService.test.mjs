import test, { before } from "node:test";
import assert from "node:assert/strict";
import {
    hashPassword,
    verifyPassword
} from "../src/services/passwordService.js";

const password = "ExampleTestPassword123";
let hash;

before(async () => {
    hash = await hashPassword(password);
});

test("hash is different from plain text password", () => {
    assert.notEqual(hash, password);
});

test("accepts correct password", async () => {
    assert.equal(await verifyPassword(password, hash), true);
});

test("rejects incorrect password", async () => {
    assert.equal(
        await verifyPassword("IncorrectPassword123", hash),
        false
    );
});

test("generates different hashes for the same password", async () => {
    const secondHash = await hashPassword(password);

    assert.notEqual(hash, secondHash);
});

test("rejects short passwords", async () => {
    await assert.rejects(() => hashPassword("short"));
});

test("rejects passwords over 72 bytes", async () => {
    await assert.rejects(() => hashPassword("a".repeat(73)));
});

test("rejects oversized Unicode passwords", async () => {
    await assert.rejects(
        () => hashPassword("\u{1F600}".repeat(19))
    );
});

test("rejects invalid password input", async () => {
    await assert.rejects(() => hashPassword(null));
});

test("rejects missing password hash", async () => {
    assert.equal(await verifyPassword(password, null), false);
});

test("rejects oversized login password", async () => {
    assert.equal(
        await verifyPassword("a".repeat(73), hash),
        false
    );
});
