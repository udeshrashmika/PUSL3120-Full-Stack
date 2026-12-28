import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import Ticket from "../src/models/Ticket.js";

import {
    connectDatabase,
    disconnectDatabase
} from "../src/config/database.js";

const testDatabaseURI =
    "mongodb://127.0.0.1:27018/eventhub_ticket_test";

const runDatabaseTests =
    process.env.RUN_TICKET_DB_TESTS === "true";

test(
    "saves and retrieves a ticket from MongoDB",
    { skip: !runDatabaseTests },
    async () => {
        const ticketId = new mongoose.Types.ObjectId();
        const eventId = new mongoose.Types.ObjectId();

        try {
            const connection = await connectDatabase(
                testDatabaseURI
            );

            assert.equal(
                connection.name,
                "eventhub_ticket_test"
            );

            try {
                const ticket = await Ticket.create({
                    _id: ticketId,
                    eventId,
                    name: "VIP",
                    description: "Premium seating",
                    price: 5000,
                    totalQuantity: 100
                });

                assert.ok(ticket._id);

                const savedTicket = await Ticket.findById(
                    ticketId
                );

                assert.ok(savedTicket);

                assert.equal(savedTicket.name, "VIP");
                assert.equal(savedTicket.price, 5000);
                assert.equal(savedTicket.totalQuantity, 100);
                assert.equal(savedTicket.soldQuantity, 0);
                assert.equal(savedTicket.availableQuantity, 100);
                assert.equal(savedTicket.isActive, true);

                assert.equal(
                    savedTicket.eventId.toString(),
                    eventId.toString()
                );

                assert.ok(savedTicket.createdAt);
                assert.ok(savedTicket.updatedAt);

            } finally {
                await Ticket.deleteOne({
                    _id: ticketId
                });
            }

        } finally {
            await disconnectDatabase();
        }
    }
);