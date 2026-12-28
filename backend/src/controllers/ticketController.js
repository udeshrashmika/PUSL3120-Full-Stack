import {
    createTicket,
    getTicketsByEvent,
    getTicketById,
    updateTicket,
    deleteTicket
} from "../services/ticketService.js";

function sendResult(res, result, successStatus = 200) {
    if (result.success) {
        if (successStatus === 204) {
            return res.status(204).end();
        }

        return res.status(successStatus).json({
            status: "success",
            data: result.data
        });
    }

    if (result.errors) {
        return res.status(400).json({
            status: "error",
            message: "Ticket validation failed.",
            errors: result.errors
        });
    }

    const statusCodes = new Map([
        ["Ticket not found.", 404],
        ["Event access denied.", 403],
        ["Event management access denied.", 403],
        [
            "Ticket is unavailable or capacity is below the sold quantity.",
            409
        ],
        [
            "Ticket is unavailable or has existing sales.",
            409
        ]
    ]);

    const statusCode = statusCodes.get(result.error);

    if (!statusCode) {
        return res.status(500).json({
            status: "error",
            message: "Unable to process the ticket request."
        });
    }

    return res.status(statusCode).json({
        status: "error",
        message: result.error
    });
}

export async function createTicketController(req, res) {
    const result = await createTicket(
        req.body,
        res.locals.canManageEvent
    );

    return sendResult(res, result, 201);
}

export async function listTicketsController(req, res) {
    const result = await getTicketsByEvent(
        req.query.eventId,
        res.locals.canViewEvent
    );

    return sendResult(res, result);
}

export async function getTicketController(req, res) {
    const result = await getTicketById(
        req.params.id,
        res.locals.canViewEvent
    );

    return sendResult(res, result);
}

export async function updateTicketController(req, res) {
    const result = await updateTicket(
        req.params.id,
        req.body,
        res.locals.canManageEvent
    );

    return sendResult(res, result);
}

export async function deleteTicketController(req, res) {
    const result = await deleteTicket(
        req.params.id,
        res.locals.canManageEvent
    );

    return sendResult(res, result, 204);
}