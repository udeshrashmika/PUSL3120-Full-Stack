import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import Ticket from "../src/models/Ticket.js";
import { connectDatabase, disconnectDatabase } from "../src/config/database.js";
import { recordTicketSale } from "../src/services/ticketInventory.js";
import { updateTicket, deleteTicket } from "../src/services/ticketService.js";

const id = () => new mongoose.Types.ObjectId().toString();
const uri = "mongodb://127.0.0.1:27018/eventhub_ticket_test";
const options = { skip: process.env.RUN_TICKET_DB_TESTS !== "true" };

test("rejects invalid ids and quantities before writing", async () => {
    const valid = { eventId: id(), ticketTypeId: id(), quantity: 1 };
    for (const quantity of [0, -1, 1.5, "1", null, Number.MAX_SAFE_INTEGER + 1]) {
        const result = await recordTicketSale({ ...valid, quantity });
        assert.ok(result.errors.quantity);
    }
    for (const key of ["eventId", "ticketTypeId"]) {
        const result = await recordTicketSale({ ...valid, [key]: "invalid" });
        assert.ok(result.errors[key]);
    }
});

async function fixture(overrides, run) {
    const eventId = id();
    const ticketTypeId = id();
    try {
        const db = await connectDatabase(uri);
        assert.equal(db.name, "eventhub_ticket_test");
        await Ticket.create({
            _id: ticketTypeId, eventId, name: "Test VIP", price: 5000,
            totalQuantity: 100, soldQuantity: 99, ...overrides
        });
        try {
            await run({ eventId, ticketTypeId, quantity: 1 });
        } finally {
            await Ticket.deleteOne({ _id: ticketTypeId, eventId });
        }
    } finally {
        await disconnectDatabase();
    }
}

test("only one of 20 simultaneous requests gets the last ticket", options, async () => {
    await fixture({}, async input => {
        const results = await Promise.all(Array.from({ length: 20 }, () => recordTicketSale(input)));
        assert.equal(results.filter(r => r.success).length, 1);
        assert.equal(results.filter(r => r.error === "Ticket unavailable or insufficient stock.").length, 19);
        const saved = await Ticket.findById(input.ticketTypeId);
        assert.equal(saved.soldQuantity, 100);
        assert.equal(saved.availableQuantity, 0);
    });
});

test("concurrent bulk requests cannot partially fill an order", options, async () => {
    await fixture({ soldQuantity: 95 }, async input => {
        const results = await Promise.all([3, 3].map(quantity => recordTicketSale({ ...input, quantity })));
        assert.equal(results.filter(r => r.success).length, 1);
        assert.equal((await Ticket.findById(input.ticketTypeId)).soldQuantity, 98);
    });
});

test("wrong event and excessive quantity leave inventory unchanged", options, async () => {
    await fixture({}, async input => {
        assert.equal((await recordTicketSale({ ...input, eventId: id() })).success, false);
        assert.equal((await recordTicketSale({ ...input, quantity: 2 })).success, false);
        assert.equal((await Ticket.findById(input.ticketTypeId)).soldQuantity, 99);
    });
});

test("inactive tickets cannot be sold", options, async () => {
    await fixture({ isActive: false }, async input => {
        assert.equal((await recordTicketSale(input)).success, false);
        assert.equal((await Ticket.findById(input.ticketTypeId)).soldQuantity, 99);
    });
});

test("uses the stored price even when a caller supplies a different price", options, async () => {
    await fixture({}, async input => {
        const result = await recordTicketSale({ ...input, price: 1 });
        assert.equal(result.data.unitPrice, 5000);
        assert.equal(result.data.availableQuantity, 0);
    });
});

test("a sale racing a capacity reduction preserves the sold limit", options, async () => {
    await fixture({}, async input => {
        const [sale, edit] = await Promise.all([
            recordTicketSale(input),
            updateTicket(input.ticketTypeId, { totalQuantity: 99 }, async eventId => eventId === input.eventId)
        ]);
        assert.equal(Number(sale.success) + Number(edit.success), 1);
        const saved = await Ticket.findById(input.ticketTypeId);
        assert.equal(saved.totalQuantity, sale.success ? 100 : 99);
        assert.equal(saved.soldQuantity, saved.totalQuantity);
    });
});

test("a first sale and a soft delete cannot both succeed", options, async () => {
    await fixture({ soldQuantity: 0 }, async input => {
        const [sale, removal] = await Promise.all([
            recordTicketSale(input),
            deleteTicket(input.ticketTypeId, async eventId => eventId === input.eventId)
        ]);
        assert.equal(Number(sale.success) + Number(removal.success), 1);
        const saved = await Ticket.findById(input.ticketTypeId);
        assert.equal(saved.isActive, sale.success);
        assert.equal(saved.soldQuantity, sale.success ? 1 : 0);
    });
});
