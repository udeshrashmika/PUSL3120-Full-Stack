import test from "node:test";
import assert from "node:assert/strict";
import { validateTicketUpdate } from "../src/services/ticketValidation.mjs";

test("accepts a valid price-only update", () => {
    const result = validateTicketUpdate({
        price: 4500
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.value, {
        price: 4500
    });
});

test("accepts updating a ticket price to zero", () => {
    const result = validateTicketUpdate({
        price: 0
    });

    assert.equal(result.valid, true);
    assert.equal(result.value.price, 0);
});

test("accepts valid ticket quantity updates", () => {
    const quantities = [1, 50, 150, 1000];

    for (const totalQuantity of quantities) {
        const result = validateTicketUpdate({
            totalQuantity
        });

        assert.equal(result.valid, true);
        assert.equal(result.value.totalQuantity, totalQuantity);
    }
});

test("trims ticket name and description during updates", () => {
    const result = validateTicketUpdate({
        name: "  VIP  ",
        description: "  Premium seating  "
    });

    assert.equal(result.valid, true);
    assert.equal(result.value.name, "VIP");
    assert.equal(result.value.description, "Premium seating");
});

test("rejects empty update requests", () => {
    const result = validateTicketUpdate({});

    assert.equal(result.valid, false);
    assert.ok(result.errors.body);
});

test("rejects invalid update request bodies", () => {
    const invalidInputs = [
        null,
        undefined,
        [],
        "ticket",
        123,
        false
    ];

    for (const input of invalidInputs) {
        const result = validateTicketUpdate(input);

        assert.equal(result.valid, false);
        assert.ok(result.errors.body);
    }
});

test("rejects invalid ticket name updates", () => {
    const invalidNames = ["", "   ", null, 123, false];

    for (const name of invalidNames) {
        const result = validateTicketUpdate({
            name
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.name);
    }
});

test("rejects invalid ticket price updates", () => {
    const invalidPrices = [
        -500,
        "4500",
        null,
        NaN,
        Infinity,
        false
    ];

    for (const price of invalidPrices) {
        const result = validateTicketUpdate({
            price
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.price);
    }
});

test("rejects invalid ticket quantity updates", () => {
    const invalidQuantities = [
        0,
        -10,
        2.5,
        "150",
        null,
        Number.MAX_SAFE_INTEGER + 1
    ];

    for (const totalQuantity of invalidQuantities) {
        const result = validateTicketUpdate({
            totalQuantity
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.totalQuantity);
    }
});

test("rejects updates to protected ticket fields", () => {
    const protectedFields = [
        "eventId",
        "organizerId",
        "soldQuantity",
        "reservedQuantity",
        "isAdmin",
        "_id"
    ];

    for (const field of protectedFields) {
        const result = validateTicketUpdate({
            price: 4500,
            [field]: 1
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.body);
        assert.equal(Object.hasOwn(result, "value"), false);
    }
});

test("reports multiple validation errors without partial updates", () => {
    const result = validateTicketUpdate({
        name: "VIP",
        price: -500,
        totalQuantity: 0,
        description: 123
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.price);
    assert.ok(result.errors.totalQuantity);
    assert.ok(result.errors.description);
    assert.equal(Object.hasOwn(result, "value"), false);
});
