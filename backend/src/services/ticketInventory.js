import Ticket from "../models/Ticket.js";
import { isValidTicketReference } from "./ticketService.js";

// Internal operation for confirmed sales only. No HTTP route.
// The booking owner must authorize and deduplicate the booking first.
// Pass the booking transaction's session when integrating the two writes.
export async function recordTicketSale(input, session = null) {
    const { eventId, ticketTypeId, quantity } = input ?? {};
    const errors = {};
    if (!isValidTicketReference(eventId)) errors.eventId = "Invalid event ID.";
    if (!isValidTicketReference(ticketTypeId)) errors.ticketTypeId = "Invalid ticket type ID.";
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
        errors.quantity = "Quantity must be a positive safe integer.";
    }
    if (Object.keys(errors).length) return { success: false, errors };

    // Match the event, active state and remaining stock in the write itself.
    const ticket = await Ticket.findOneAndUpdate(
        {
            _id: ticketTypeId,
            eventId,
            isActive: true,
            $expr: { $gte: [{ $subtract: ["$totalQuantity", "$soldQuantity"] }, quantity] }
        },
        { $inc: { soldQuantity: quantity } },
        { returnDocument: "after", session }
    );

    if (!ticket) return { success: false, error: "Ticket unavailable or insufficient stock." };

    return {
        success: true,
        data: {
            eventId: ticket.eventId.toString(),
            ticketTypeId: ticket._id.toString(),
            quantity,
            unitPrice: ticket.price,
            availableQuantity: ticket.availableQuantity
        }
    };
}
