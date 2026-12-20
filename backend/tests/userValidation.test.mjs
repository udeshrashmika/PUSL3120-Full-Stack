import test from "node:test";
import assert from "node:assert/strict";
import { normalizeEmail } from "../src/services/userValidation.mjs";

test("converts email to lowercase", () => {
    assert.equal(normalizeEmail("USER@EXAMPLE.COM"), "user@example.com");
});

test("removes surrounding spaces", () => {
    assert.equal(normalizeEmail("  user@example.com  "), "user@example.com");
});

test("handles null input", () => {
    assert.equal(normalizeEmail(null), "");
});

test("handles empty input", () => {
    assert.equal(normalizeEmail(""), "");
});
