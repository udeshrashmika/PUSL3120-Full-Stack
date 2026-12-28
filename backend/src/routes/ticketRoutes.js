import express from "express";

import {
    createTicketController,
    listTicketsController,
    getTicketController,
    updateTicketController,
    deleteTicketController
} from "../controllers/ticketController.js";

export function createTicketRouter({
    requireAuthentication,
    loadEventPermissions
}) {
    if (
        typeof requireAuthentication !== "function" ||
        typeof loadEventPermissions !== "function"
    ) {
        throw new TypeError(
            "Ticket authentication and permission middleware are required."
        );
    }

    const router = express.Router();

    router.get(
        "/",
        loadEventPermissions,
        listTicketsController
    );

    router.get(
        "/:id",
        loadEventPermissions,
        getTicketController
    );

    router.post(
        "/",
        requireAuthentication,
        loadEventPermissions,
        createTicketController
    );

    router.patch(
        "/:id",
        requireAuthentication,
        loadEventPermissions,
        updateTicketController
    );

    router.delete(
        "/:id",
        requireAuthentication,
        loadEventPermissions,
        deleteTicketController
    );

    return router;
}