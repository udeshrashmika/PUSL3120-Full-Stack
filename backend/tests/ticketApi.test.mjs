import {
    describe,
    test,
    before,
    after,
    beforeEach,
    afterEach
} from "node:test";

import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import mongoose from "mongoose";

import Ticket from "../src/models/Ticket.js";

import {
    connectDatabase,
    disconnectDatabase
} from "../src/config/database.js";

import {
    createTicketRouter
} from "../src/routes/ticketRoutes.js";

const databaseURI =
    "mongodb://127.0.0.1:27018/eventhub_ticket_test";

const enabled =
    process.env.RUN_TICKET_DB_TESTS === "true";

describe("Ticket REST API integration tests", {
    skip: !enabled
}, () => {
    let server;
    let baseURL;
    let eventId;

    before(async () => {
        const connection = await connectDatabase(databaseURI);

        assert.equal(
            connection.name,
            "eventhub_ticket_test"
        );

        const app = express();

        app.use(express.json());

        // Authentication simulation for integration tests only.
        function requireAuthentication(req, res, next) {
            const role = req.headers["x-test-role"];

            if (!role) {
                return res.status(401).json({
                    status: "error",
                    message: "Authentication required."
                });
            }

            next();
        }

        // Event permissions for test scenarios only.
        function loadEventPermissions(req, res, next) {
            const role = req.headers["x-test-role"];

            res.locals.canManageEvent = async id =>
                role === "organizer" && id === eventId;

            res.locals.canViewEvent = async id =>
                id === eventId;

            next();
        }

        const router = createTicketRouter({
            requireAuthentication,
            loadEventPermissions
        });

        app.use("/api/tickets", router);

        app.use((error, req, res, next) => {
            res.status(500).json({
                status: "error",
                message: "Internal server error."
            });
        });

        server = app.listen(0, "127.0.0.1");

        await once(server, "listening");

        const port = server.address().port;

        baseURL = `http://127.0.0.1:${port}/api/tickets`;
    });

    beforeEach(() => {
        eventId = new mongoose.Types.ObjectId().toString();
    });

    afterEach(async () => {
        if (eventId && mongoose.connection.readyState === 1) {
            await Ticket.deleteMany({ eventId });
        }
    });

    after(async () => {
        try {
            if (server?.listening) {
                await new Promise((resolve, reject) => {
                    server.close(error => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve();
                        }
                    });
                });
            }
        } finally {
            await disconnectDatabase();
        }
    });

    function validTicket() {
        return {
            eventId,
            name: "VIP",
            description: "Premium seating",
            price: 5000,
            totalQuantity: 100
        };
    }

    async function request(
        method,
        path = "",
        body,
        role = "organizer"
    ) {
        const headers = {
            "Content-Type": "application/json"
        };

        if (role) {
            headers["x-test-role"] = role;
        }

        return fetch(`${baseURL}${path}`, {
            method,
            headers,
            body: body === undefined
                ? undefined
                : JSON.stringify(body)
        });
    }

    test("POST creates a ticket and returns 201", async () => {
        const response = await request(
            "POST",
            "",
            validTicket()
        );

        assert.equal(response.status, 201);

        const result = await response.json();

        assert.equal(result.status, "success");
        assert.equal(result.data.name, "VIP");
        assert.equal(result.data.price, 5000);
        assert.equal(result.data.availableQuantity, 100);

        const stored = await Ticket.findById(result.data._id);

        assert.ok(stored);
        assert.equal(stored.eventId.toString(), eventId);
    });

    test("GET retrieves event tickets and returns 200", async () => {
        const ticket = await Ticket.create(validTicket());

        const response = await request(
            "GET",
            `?eventId=${eventId}`
        );

        assert.equal(response.status, 200);

        const result = await response.json();

        assert.equal(result.status, "success");
        assert.ok(Array.isArray(result.data));
        assert.equal(result.data.length, 1);
        assert.equal(result.data[0]._id, ticket._id.toString());
    });

    test("GET retrieves a single ticket and returns 200", async () => {
        const ticket = await Ticket.create(validTicket());

        const response = await request(
            "GET",
            `/${ticket._id}`
        );

        assert.equal(response.status, 200);

        const result = await response.json();

        assert.equal(result.data._id, ticket._id.toString());
        assert.equal(result.data.name, "VIP");
        assert.equal(result.data.price, 5000);
    });

    test("PATCH updates a ticket and returns 200", async () => {
        const ticket = await Ticket.create(validTicket());

        const response = await request(
            "PATCH",
            `/${ticket._id}`,
            {
                price: 4500,
                totalQuantity: 150
            }
        );

        assert.equal(response.status, 200);

        const result = await response.json();

        assert.equal(result.data.price, 4500);
        assert.equal(result.data.totalQuantity, 150);

        const stored = await Ticket.findById(ticket._id);

        assert.equal(stored.price, 4500);
    });

    test("DELETE removes an eligible ticket with 204", async () => {
        const ticket = await Ticket.create(validTicket());

        const response = await request(
            "DELETE",
            `/${ticket._id}`
        );

        assert.equal(response.status, 204);
        assert.equal(await response.text(), "");

        const stored = await Ticket.findById(ticket._id);

        assert.ok(stored);
        assert.equal(stored.isActive, false);
    });

    test("POST rejects invalid ticket data with 400", async () => {
        const response = await request(
            "POST",
            "",
            {
                ...validTicket(),
                price: -500
            }
        );

        assert.equal(response.status, 400);

        const result = await response.json();

        assert.equal(result.status, "error");
        assert.ok(result.errors.price);

        const count = await Ticket.countDocuments({ eventId });

        assert.equal(count, 0);
    });

    test("POST rejects unauthenticated users with 401", async () => {
        const response = await request(
            "POST",
            "",
            validTicket(),
            null
        );

        assert.equal(response.status, 401);

        const count = await Ticket.countDocuments({ eventId });

        assert.equal(count, 0);
    });

    test("POST rejects attendee access with 403", async () => {
        const response = await request(
            "POST",
            "",
            validTicket(),
            "attendee"
        );

        assert.equal(response.status, 403);

        const count = await Ticket.countDocuments({ eventId });

        assert.equal(count, 0);
    });

    test("GET returns 404 for a missing ticket", async () => {
        const missingId = new mongoose.Types.ObjectId();

        const response = await request(
            "GET",
            `/${missingId}`
        );

        assert.equal(response.status, 404);

        const result = await response.json();

        assert.equal(result.status, "error");
        assert.equal(result.message, "Ticket not found.");
    });

    test("PATCH rejects inventory conflicts with 409", async () => {
        const ticket = await Ticket.create({
            ...validTicket(),
            soldQuantity: 60
        });

        const response = await request(
            "PATCH",
            `/${ticket._id}`,
            { totalQuantity: 50 }
        );

        assert.equal(response.status, 409);

        const stored = await Ticket.findById(ticket._id);

        assert.equal(stored.totalQuantity, 100);
        assert.equal(stored.soldQuantity, 60);
    });
});