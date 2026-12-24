import test from "node:test";
import assert from "node:assert/strict";
import { validateTicketCreation } from "../src/services/ticketValidation.mjs";

const validTicket = Object.freeze({
    eventId: "EVENT001",
    name: "VIP",
    price: 5000,
    totalQuantity: 100
});

test("accepts valid ticket creation data", () => {
    const result = validateTicketCreation(validTicket);

    assert.equal(result.valid, true);
    assert.deepEqual(result.value, validTicket);
});

test("accepts free tickets with zero price", () => {
    const result = validateTicketCreation({
        ...validTicket,
        price: 0
    });

    assert.equal(result.valid, true);
    assert.equal(result.value.price, 0);
});

test("removes surrounding whitespace from ticket information", () => {
    const input = Object.freeze({
        ...validTicket,
        eventId: "  EVENT001  ",
        name: "  VIP  ",
        description: "  VIP seating area  "
    });

    const result = validateTicketCreation(input);

    assert.equal(result.valid, true);
    assert.equal(result.value.eventId, "EVENT001");
    assert.equal(result.value.name, "VIP");
    assert.equal(result.value.description, "VIP seating area");
});

test("rejects invalid request bodies", () => {
    const invalidInputs = [
        null,
        undefined,
        [],
        "ticket",
        123,
        false
    ];

    for (const input of invalidInputs) {
        const result = validateTicketCreation(input);

        assert.equal(result.valid, false);
        assert.ok(result.errors.body);
    }
});

test("reports all missing required fields", () => {
    const result = validateTicketCreation({});

    assert.equal(result.valid, false);
    assert.ok(result.errors.eventId);
    assert.ok(result.errors.name);
    assert.ok(result.errors.price);
    assert.ok(result.errors.totalQuantity);
});

test("rejects invalid event references", () => {
    const invalidEventIds = ["", "   ", null, 123, {}];

    for (const eventId of invalidEventIds) {
        const result = validateTicketCreation({
            ...validTicket,
            eventId
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.eventId);
    }
});

test("rejects invalid ticket names", () => {
    const invalidNames = ["", "   ", null, 123, false];

    for (const name of invalidNames) {
        const result = validateTicketCreation({
            ...validTicket,
            name
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.name);
    }
});

test("rejects invalid ticket prices", () => {
    const invalidPrices = [
        -100,
        "5000",
        null,
        NaN,
        Infinity,
        false
    ];

    for (const price of invalidPrices) {
        const result = validateTicketCreation({
            ...validTicket,
            price
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.price);
    }
});

test("rejects invalid ticket quantities", () => {
    const invalidQuantities = [
        0,
        -10,
        2.5,
        "100",
        null,
        Number.MAX_SAFE_INTEGER + 1
    ];

    for (const totalQuantity of invalidQuantities) {
        const result = validateTicketCreation({
            ...validTicket,
            totalQuantity
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.totalQuantity);
    }
});

test("rejects invalid ticket descriptions", () => {
    const invalidDescriptions = [null, 123, {}, []];

    for (const description of invalidDescriptions) {
        const result = validateTicketCreation({
            ...validTicket,
            description
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.description);
    }
});

test("rejects unauthorized ticket management fields", () => {
    const protectedFields = [
        "organizerId",
        "soldQuantity",
        "reservedQuantity",
        "isAdmin"
    ];

    for (const field of protectedFields) {
        const result = validateTicketCreation({
            ...validTicket,
            [field]: 1
        });

        assert.equal(result.valid, false);
        assert.ok(result.errors.body);
        assert.equal(Object.hasOwn(result, "value"), false);
    }
});