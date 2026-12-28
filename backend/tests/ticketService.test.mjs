import test from "node:test";
import assert from "node:assert/strict";

import {
    isValidTicketReference,
    prepareTicketCreation,
    prepareTicketUpdate
} from "../src/services/ticketService.js";

const validId = "675a23fcde89ab1234567890";

const validTicket = {
    eventId: validId,
    name: "VIP",
    price: 5000,
    totalQuantity: 100
};

test("accepts a valid MongoDB reference", () => {
    assert.equal(isValidTicketReference(validId), true);
});

test("rejects invalid MongoDB references", () => {
    for (const id of ["EVENT001", "", null, undefined, 1]) {
        assert.equal(isValidTicketReference(id), false);
    }
});

test("prepares valid ticket creation data", () => {
    const result = prepareTicketCreation(validTicket);

    assert.equal(result.valid, true);
    assert.deepEqual(result.value, validTicket);
});

test("rejects creation with an invalid event ID", () => {
    const result = prepareTicketCreation({
        ...validTicket,
        eventId: "EVENT001"
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.eventId);
});

test("rejects creation with a negative price", () => {
    const result = prepareTicketCreation({
        ...validTicket,
        price: -500
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.price);
});

test("prepares a valid ticket price update", () => {
    const result = prepareTicketUpdate(validId, {
        price: 4500
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.value, { price: 4500 });
});

test("rejects updates with an invalid ticket ID", () => {
    const result = prepareTicketUpdate("TICKET001", {
        price: 4500
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.ticketId);
});

test("rejects direct updates to sold quantity", () => {
    const result = prepareTicketUpdate(validId, {
        soldQuantity: 500
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.body);
});

test("rejects empty ticket updates", () => {
    const result = prepareTicketUpdate(validId, {});

    assert.equal(result.valid, false);
    assert.ok(result.errors.body);
});