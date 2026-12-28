import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";
import {
    validateTicketCreation,
    validateTicketUpdate
} from "./ticketValidation.mjs";
export function isValidTicketReference(id) {
    return typeof id === "string" &&
        mongoose.isObjectIdOrHexString(id);
}
export function prepareTicketCreation(input) {
    const result = validateTicketCreation(input);

    if (!result.valid) {
        return result;
    }

    if (!isValidTicketReference(result.value.eventId)) {
        return {
            valid: false,
            errors: {
                eventId: "A valid event ID is required."
            }
        };
    }

    return result;
}
export function prepareTicketUpdate(ticketId, input) {
    if (!isValidTicketReference(ticketId)) {
        return {
            valid: false,
            errors: {
                ticketId: "A valid ticket ID is required."
            }
        };
    }

    return validateTicketUpdate(input);
}
export async function createTicket(input, canManageEvent) {
    const result = prepareTicketCreation(input);

    if (!result.valid) {
        return {
            success: false,
            errors: result.errors
        };
    }

    if (
        typeof canManageEvent !== "function" ||
        await canManageEvent(result.value.eventId) !== true
    ) {
        return {
            success: false,
            error: "Event management access denied."
        };
    }

    const ticket = await Ticket.create(result.value);

    return {
        success: true,
        data: ticket.toObject({ virtuals: true })
    };
}

export async function getTicketsByEvent(eventId, canViewEvent) {
    if (!isValidTicketReference(eventId)) {
        return {
            success: false,
            errors: {
                eventId: "A valid event ID is required."
            }
        };
    }

    if (
        typeof canViewEvent !== "function" ||
        await canViewEvent(eventId) !== true
    ) {
        return {
            success: false,
            error: "Event access denied."
        };
    }

    const tickets = await Ticket.find({
        eventId,
        isActive: true
    }).sort({ createdAt: -1 });

    return {
        success: true,
        data: tickets.map(ticket =>
            ticket.toObject({ virtuals: true })
        )
    };
}

export async function getTicketById(ticketId, canViewEvent) {
    if (!isValidTicketReference(ticketId)) {
        return {
            success: false,
            errors: {
                ticketId: "A valid ticket ID is required."
            }
        };
    }

    const ticket = await Ticket.findOne({
        _id: ticketId,
        isActive: true
    });

    if (!ticket) {
        return {
            success: false,
            error: "Ticket not found."
        };
    }

    if (
        typeof canViewEvent !== "function" ||
        await canViewEvent(ticket.eventId.toString()) !== true
    ) {
        return {
            success: false,
            error: "Event access denied."
        };
    }

    return {
        success: true,
        data: ticket.toObject({ virtuals: true })
    };
}

export async function updateTicket(
    ticketId,
    input,
    canManageEvent
) {
    const result = prepareTicketUpdate(ticketId, input);

    if (!result.valid) {
        return {
            success: false,
            errors: result.errors
        };
    }

    const ticket = await Ticket.findOne({
        _id: ticketId,
        isActive: true
    });

    if (!ticket) {
        return {
            success: false,
            error: "Ticket not found."
        };
    }

    if (
        typeof canManageEvent !== "function" ||
        await canManageEvent(
            ticket.eventId.toString()
        ) !== true
    ) {
        return {
            success: false,
            error: "Event management access denied."
        };
    }

    const filter = {
        _id: ticketId,
        eventId: ticket.eventId,
        isActive: true
    };

    if (Object.hasOwn(result.value, "totalQuantity")) {
        filter.soldQuantity = {
            $lte: result.value.totalQuantity
        };
    }

    const updatedTicket = await Ticket.findOneAndUpdate(
        filter,
        {
            $set: result.value
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    if (!updatedTicket) {
        return {
            success: false,
            error: "Ticket is unavailable or capacity is below the sold quantity."
        };
    }

    return {
        success: true,
        data: updatedTicket.toObject({
            virtuals: true
        })
    };
}

export async function deleteTicket(
    ticketId,
    canManageEvent
) {
    if (!isValidTicketReference(ticketId)) {
        return {
            success: false,
            errors: {
                ticketId: "A valid ticket ID is required."
            }
        };
    }

    const ticket = await Ticket.findOne({
        _id: ticketId,
        isActive: true
    });

    if (!ticket) {
        return {
            success: false,
            error: "Ticket not found."
        };
    }

    if (
        typeof canManageEvent !== "function" ||
        await canManageEvent(
            ticket.eventId.toString()
        ) !== true
    ) {
        return {
            success: false,
            error: "Event management access denied."
        };
    }

    const deletedTicket = await Ticket.findOneAndUpdate(
        {
            _id: ticketId,
            eventId: ticket.eventId,
            isActive: true,
            soldQuantity: 0
        },
        {
            $set: {
                isActive: false
            }
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    if (!deletedTicket) {
        return {
            success: false,
            error: "Ticket is unavailable or has existing sales."
        };
    }

    return {
        success: true,
        message: "Ticket type removed successfully."
    };
}