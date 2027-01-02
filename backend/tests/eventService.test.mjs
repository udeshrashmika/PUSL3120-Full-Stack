import test from "node:test";
import assert from "node:assert/strict";

import {
    createEventService
} from "../src/services/eventService.js";


const organizerId = "507f1f77bcf86cd799439011";
const categoryId = "507f1f77bcf86cd799439012";
const venueId = "507f1f77bcf86cd799439013";
const eventId = "507f1f77bcf86cd799439014";
const otherUserId = "507f1f77bcf86cd799439015";

const organizer = {

    id: organizerId,

    role: "organizer"

};


const validInput = {

    title: "Sunset Sessions",

    description: "An evening of live music.",

    categoryId,

    venueId,

    startTime: "2027-02-20T18:00:00+05:30",

    endTime: "2027-02-20T22:00:00+05:30",

    capacity: 500,

    imageUrl: ""

};

function createTestService(overrides = {}) {

    const models = {

        EventModel: {

            async create(data) {

                return {
                    _id: eventId,
                    ...data
                };

            },

            async findById(id) {

                if (id !== eventId) {
                    return null;
                }

                return {

                    _id: eventId,

                    organizerId,

                    title: "Sunset Sessions",

                    status: "draft"

                };

            }

        },

        UserModel: {

            async findById(id) {

                return id === organizerId

                    ? {
                        _id: organizerId,
                        role: "organizer",
                        status: "active"
                    }

                    : null;

            }

        },

        CategoryModel: {

            async findById(id) {

                return id === categoryId

                    ? {
                        _id: categoryId,
                        name: "Music"
                    }

                    : null;

            }

        },

        VenueModel: {

            async findById(id) {

                return id === venueId

                    ? {
                        _id: venueId,
                        name: "Beachside Open Air",
                        capacity: 1000
                    }

                    : null;

            }

        }

    };

    return createEventService({

        ...models,

        ...overrides

    });

}

test("creates a valid event", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, true);

    assert.equal(
        result.data.title,
        "Sunset Sessions"
    );

    assert.equal(result.data.capacity, 500);

});

test("creates new events with draft status", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, true);

    assert.equal(result.data.status, "draft");

});

test("assigns ownership from authenticated organizer", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, true);

    assert.equal(
        result.data.organizerId,
        organizerId
    );

});

test("rejects unauthenticated event creation", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        null
    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "UNAUTHENTICATED"
    );

});

test("rejects event creation by attendees", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        {
            id: otherUserId,
            role: "attendee"
        }
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "FORBIDDEN");

});

test("rejects event creation by administrators", async () => {

    const service = createTestService();

    const result = await service.createEvent(
        validInput,
        {
            id: otherUserId,
            role: "admin"
        }
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "FORBIDDEN");

});

test("rejects invalid event creation data", async () => {

    const service = createTestService();

    const result = await service.createEvent(

        {
            ...validInput,
            title: ""
        },

        organizer

    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "VALIDATION_ERROR"
    );

    assert.ok(result.errors.title);

});

test("rejects nonexistent organizer accounts", async () => {

    const service = createTestService({

        UserModel: {

            async findById() {
                return null;
            }

        }

    });

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "FORBIDDEN");

});

test("rejects suspended organizer accounts", async () => {

    const service = createTestService({

        UserModel: {

            async findById() {

                return {

                    role: "organizer",

                    status: "suspended"

                };

            }

        }

    });

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "FORBIDDEN");

});

test("rejects nonexistent categories", async () => {

    const service = createTestService({

        CategoryModel: {

            async findById() {
                return null;
            }

        }

    });

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "CATEGORY_NOT_FOUND"
    );

});

test("rejects nonexistent venues", async () => {

    const service = createTestService({

        VenueModel: {

            async findById() {
                return null;
            }

        }

    });

    const result = await service.createEvent(
        validInput,
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "VENUE_NOT_FOUND"
    );

});

test("rejects event capacity above venue capacity", async () => {

    const service = createTestService();

    const result = await service.createEvent(

        {
            ...validInput,
            capacity: 1500
        },

        organizer

    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "CAPACITY_EXCEEDED"
    );

});

test("accepts event capacity equal to venue capacity", async () => {

    const service = createTestService();

    const result = await service.createEvent(

        {
            ...validInput,
            capacity: 1000
        },

        organizer

    );

    assert.equal(result.success, true);

});

test("allows organizer to view their own draft event", async () => {

    const service = createTestService();

    const result = await service.getEventById(
        eventId,
        organizer
    );

    assert.equal(result.success, true);

    assert.equal(result.data.status, "draft");

});

test("allows administrator to view unpublished events", async () => {

    const service = createTestService();

    const result = await service.getEventById(

        eventId,

        {
            id: otherUserId,
            role: "admin"
        }

    );

    assert.equal(result.success, true);

});

test("hides draft events from public users", async () => {

    const service = createTestService();

    const result = await service.getEventById(
        eventId
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "EVENT_NOT_FOUND");

});

test("hides draft events from other organizers", async () => {

    const service = createTestService();

    const result = await service.getEventById(

        eventId,

        {
            id: otherUserId,
            role: "organizer"
        }

    );

    assert.equal(result.success, false);

    assert.equal(result.code, "EVENT_NOT_FOUND");

});

test("allows public access to published events", async () => {

    const service = createTestService({

        EventModel: {

            async create() {},

            async findById() {

                return {

                    _id: eventId,

                    organizerId,

                    status: "published"

                };

            }

        }

    });

    const result = await service.getEventById(
        eventId
    );

    assert.equal(result.success, true);

    assert.equal(
        result.data.status,
        "published"
    );

});

test("rejects invalid event IDs", async () => {

    const service = createTestService();

    const result = await service.getEventById(
        "invalid-id",
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(
        result.code,
        "VALIDATION_ERROR"
    );

});

test("returns not found for nonexistent events", async () => {

    const service = createTestService();

    const result = await service.getEventById(
        otherUserId,
        organizer
    );

    assert.equal(result.success, false);

    assert.equal(result.code, "EVENT_NOT_FOUND");

});