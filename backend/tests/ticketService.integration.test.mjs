import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import Ticket from "../src/models/Ticket.js";

import {
    connectDatabase,
    disconnectDatabase
} from "../src/config/database.js";

import {
    createTicket,
    getTicketsByEvent,
    getTicketById
} from "../src/services/ticketService.js";

const databaseURI =
    "mongodb://127.0.0.1:27018/eventhub_ticket_test";

const enabled =
    process.env.RUN_TICKET_DB_TESTS === "true";

function generateId() {
    return new mongoose.Types.ObjectId().toString();
}

function ticketData(eventId) {
    return {
        eventId,
        name: "VIP",
        description: "Premium seating",
        price: 5000,
        totalQuantity: 100
    };
}

async function withTestDatabase(callback) {
    const eventId = generateId();
    const otherEventId = generateId();

    try {
        const connection = await connectDatabase(databaseURI);

        assert.equal(connection.name, "eventhub_ticket_test");

        try {
            await callback(eventId, otherEventId);
        } finally {
            await Ticket.deleteMany({
                eventId: {
                    $in: [eventId, otherEventId]
                }
            });
        }
    } finally {
        await disconnectDatabase();
    }
}

test(
    "creates a ticket with event management permission",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId) => {
            const result = await createTicket(
                ticketData(eventId),
                async id => id === eventId
            );

            assert.equal(result.success, true);
            assert.equal(result.data.name, "VIP");
            assert.equal(result.data.price, 5000);
            assert.equal(result.data.availableQuantity, 100);

            const stored = await Ticket.findById(result.data._id);

            assert.ok(stored);
            assert.equal(stored.eventId.toString(), eventId);
        });
    }
);

test(
    "prevents unauthorized ticket creation",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId) => {
            const result = await createTicket(
                ticketData(eventId),
                async () => false
            );

            assert.equal(result.success, false);
            assert.equal(
                result.error,
                "Event management access denied."
            );

            const count = await Ticket.countDocuments({ eventId });

            assert.equal(count, 0);
        });
    }
);

test(
    "retrieves only active tickets for the selected event",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId, otherEventId) => {
            const expected = await Ticket.create(
                ticketData(eventId)
            );

            await Ticket.create(ticketData(otherEventId));

            await Ticket.create({
                ...ticketData(eventId),
                name: "Inactive ticket",
                isActive: false
            });

            const result = await getTicketsByEvent(
                eventId,
                async id => id === eventId
            );

            assert.equal(result.success, true);
            assert.equal(result.data.length, 1);

            assert.equal(
                result.data[0]._id.toString(),
                expected._id.toString()
            );
        });
    }
);

test(
    "retrieves a ticket using its ID",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId) => {
            const ticket = await Ticket.create(
                ticketData(eventId)
            );

            const result = await getTicketById(
                ticket._id.toString(),
                async id => id === eventId
            );

            assert.equal(result.success, true);
            assert.equal(result.data.name, "VIP");
            assert.equal(result.data.totalQuantity, 100);
            assert.equal(result.data.availableQuantity, 100);
        });
    }
);

test(
    "prevents unauthorized access to ticket details",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId) => {
            const ticket = await Ticket.create(
                ticketData(eventId)
            );

            const result = await getTicketById(
                ticket._id.toString(),
                async () => false
            );

            assert.equal(result.success, false);
            assert.equal(result.error, "Event access denied.");
            assert.equal(result.data, undefined);
        });
    }
);

test(
    "prevents unauthorized access to event tickets",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async (eventId) => {
            await Ticket.create(ticketData(eventId));

            const result = await getTicketsByEvent(
                eventId,
                async () => false
            );

            assert.equal(result.success, false);
            assert.equal(result.error, "Event access denied.");
            assert.equal(result.data, undefined);
        });
    }
);

test(
    "returns an error for a missing ticket",
    { skip: !enabled },
    async () => {
        await withTestDatabase(async () => {
            const result = await getTicketById(
                generateId(),
                async () => true
            );

            assert.equal(result.success, false);
            assert.equal(result.error, "Ticket not found.");
        });
    }
);