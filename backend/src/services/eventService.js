import Event from "../models/Event.js";
import User from "../models/User.js";

import {
    isValidObjectId,
    validateEventCreation
} from "./eventValidation.mjs";


function success(data) {

    return {
        success: true,
        data
    };

}


function failure(code, error) {

    return {
        success: false,
        code,
        error
    };

}


function validationFailure(errors) {

    return {
        success: false,
        code: "VALIDATION_ERROR",
        error: "Event validation failed.",
        errors
    };

}


function isAuthenticated(actor) {

    return Boolean(
        actor &&
        isValidObjectId(actor.id) &&
        ["attendee", "organizer", "admin"].includes(
            actor.role
        )
    );

}


function isEventOwner(actor, event) {

    return (
        isAuthenticated(actor) &&
        actor.role === "organizer" &&
        String(event.organizerId) === actor.id
    );

}

export function createEventService({

    EventModel = Event,

    UserModel = User,

    CategoryModel,

    VenueModel

} = {}) {

    if (
        typeof EventModel?.create !== "function" ||
        typeof EventModel?.findById !== "function" ||
        typeof UserModel?.findById !== "function" ||
        typeof CategoryModel?.findById !== "function" ||
        typeof VenueModel?.findById !== "function"
    ) {

        throw new TypeError(
            "Required event service models are missing."
        );

    }

    async function createEvent(input, actor) {

        if (!isAuthenticated(actor)) {

            return failure(
                "UNAUTHENTICATED",
                "Authentication is required."
            );

        }

        if (actor.role !== "organizer") {

            return failure(
                "FORBIDDEN",
                "Only organizers can create events."
            );

        }

        const validation =
            validateEventCreation(input);

        if (!validation.valid) {

            return validationFailure(
                validation.errors
            );

        }

        const data = validation.value;

        const organizer = await UserModel.findById(
            actor.id
        );

        if (
            !organizer ||
            organizer.role !== "organizer" ||
            organizer.status === "suspended"
        ) {

            return failure(
                "FORBIDDEN",
                "Organizer account is unavailable."
            );

        }

        const category = await CategoryModel.findById(
            data.categoryId
        );

        if (!category) {

            return failure(
                "CATEGORY_NOT_FOUND",
                "The selected category does not exist."
            );

        }

        const venue = await VenueModel.findById(
            data.venueId
        );

        if (!venue) {

            return failure(
                "VENUE_NOT_FOUND",
                "The selected venue does not exist."
            );

        }

        if (
            !Number.isSafeInteger(venue.capacity) ||
            venue.capacity < 1
        ) {

            return failure(
                "INVALID_VENUE_CAPACITY",
                "The selected venue has an invalid capacity."
            );

        }

        if (data.capacity > venue.capacity) {

            return failure(
                "CAPACITY_EXCEEDED",
                "Event capacity cannot exceed venue capacity."
            );

        }

        const event = await EventModel.create({

            ...data,

            organizerId: actor.id,

            status: "draft"

        });

        return success(event);

    }

    async function getEventById(eventId, actor = null) {

        if (!isValidObjectId(eventId)) {

            return validationFailure({

                eventId: "A valid event ID is required."

            });

        }

        const event = await EventModel.findById(
            eventId
        );

        if (!event) {

            return failure(
                "EVENT_NOT_FOUND",
                "Event not found."
            );

        }

        if (event.status === "published") {

            return success(event);

        }

        if (isEventOwner(actor, event)) {

            return success(event);

        }

        if (
            isAuthenticated(actor) &&
            actor.role === "admin"
        ) {

            return success(event);

        }

        return failure(
            "EVENT_NOT_FOUND",
            "Event not found."
        );

    }


    return {

        createEvent,

        getEventById

    };

}