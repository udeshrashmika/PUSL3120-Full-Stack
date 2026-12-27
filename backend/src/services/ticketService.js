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