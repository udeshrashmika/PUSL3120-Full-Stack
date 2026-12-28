import test from "node:test";
import assert from "node:assert/strict";
import Ticket from "../src/models/Ticket.js";

const validTicket = {
    eventId: "675a23fcde89ab1234567890",
    name: "VIP",
    description: "Premium seating",
    price: 5000,
    totalQuantity: 100
};

test("validates ticket and assigns default values", async () => {
    const ticket = new Ticket(validTicket);

    await ticket.validate();

    assert.equal(ticket.name, "VIP");
    assert.equal(ticket.price, 5000);
    assert.equal(ticket.totalQuantity, 100);
    assert.equal(ticket.soldQuantity, 0);
    assert.equal(ticket.isActive, true);
    assert.equal(ticket.availableQuantity, 100);
});

test("removes surrounding whitespace from ticket details", async () => {
    const ticket = new Ticket({
        ...validTicket,
        name: "  VIP  ",
        description: "  Premium seating  "
    });

    await ticket.validate();

    assert.equal(ticket.name, "VIP");
    assert.equal(ticket.description, "Premium seating");
});

for (const field of ["eventId", "name", "price", "totalQuantity"]) {
    test(`rejects missing ${field}`, async () => {
        const data = { ...validTicket };
        delete data[field];

        const ticket = new Ticket(data);

        await assert.rejects(
            () => ticket.validate(),
            (error) => error.errors?.[field]?.kind === "required"
        );
    });
}

test("rejects invalid event identifiers", async () => {
    const ticket = new Ticket({
        ...validTicket,
        eventId: "invalid-event-id"
    });

    await assert.rejects(
        () => ticket.validate(),
        (error) => Boolean(error.errors?.eventId)
    );
});

test("rejects negative ticket prices", async () => {
    const ticket = new Ticket({
        ...validTicket,
        price: -500
    });

    await assert.rejects(
        () => ticket.validate(),
        (error) => error.errors?.price?.kind === "min"
    );
});

test("accepts free tickets", async () => {
    const ticket = new Ticket({
        ...validTicket,
        price: 0
    });

    await ticket.validate();

    assert.equal(ticket.price, 0);
});

test("rejects invalid total quantities", async () => {
    for (const quantity of [0, -10, 2.5]) {
        const ticket = new Ticket({
            ...validTicket,
            totalQuantity: quantity
        });

        await assert.rejects(
            () => ticket.validate(),
            (error) => Boolean(error.errors?.totalQuantity)
        );
    }
});

test("rejects invalid sold quantities", async () => {
    for (const quantity of [-1, 1.5]) {
        const ticket = new Ticket({
            ...validTicket,
            soldQuantity: quantity
        });

        await assert.rejects(
            () => ticket.validate(),
            (error) => Boolean(error.errors?.soldQuantity)
        );
    }
});

test("rejects sold quantity exceeding total capacity", async () => {
    const ticket = new Ticket({
        ...validTicket,
        soldQuantity: 150
    });

    await assert.rejects(
        () => ticket.validate(),
        (error) =>
            error.errors?.soldQuantity?.message ===
            "Sold quantity cannot exceed total quantity."
    );
});

test("calculates available ticket quantity correctly", async () => {
    const ticket = new Ticket({
        ...validTicket,
        soldQuantity: 30
    });

    await ticket.validate();

    assert.equal(ticket.availableQuantity, 70);
});

test("returns zero availability when sold out", async () => {
    const ticket = new Ticket({
        ...validTicket,
        soldQuantity: 100
    });

    await ticket.validate();

    assert.equal(ticket.availableQuantity, 0);
});

test("configures creation and update timestamps", () => {
    assert.ok(Ticket.schema.path("createdAt"));
    assert.ok(Ticket.schema.path("updatedAt"));
});