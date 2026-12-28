import test from "node:test";
import assert from "node:assert/strict";
import { validateCategory } from "../src/pages/categories/categoryValidation.mjs";

const valid = { name: "Education", description: "" };

test("accepts a valid category", () => {
    assert.deepEqual(validateCategory(valid), {});
});

test("rejects a whitespace-only name", () => {
    assert.ok(validateCategory({ ...valid, name: "   " }).name);
});

test("rejects a duplicate name regardless of case", () => {
    assert.ok(validateCategory({ ...valid, name: " EDUCATION " }, [valid]).name);
});

test("rejects over-long values", () => {
    const errors = validateCategory({ name: "a".repeat(51), description: "b".repeat(201) });
    assert.ok(errors.name && errors.description);
});
