import test from "node:test";
import assert from "node:assert/strict";

import {
    isValidObjectId,
    validateEventCreation,
    validateEventUpdate,
    validateEventStatusUpdate
} from "../src/services/eventValidation.mjs";


const validData = {

    title: "Sunset Sessions",

    description: "An evening of live music.",

    categoryId: "507f1f77bcf86cd799439011",

    venueId: "507f1f77bcf86cd799439012",

    startTime: "2027-02-20T18:00:00+05:30",

    endTime: "2027-02-20T22:00:00+05:30",

    capacity: 500,

    imageUrl: "https://example.test/event.png"

};


const existingEvent = {

    ...validData,

    startTime: new Date(validData.startTime),

    endTime: new Date(validData.endTime)

};

test("accepts valid event creation data", () => {

    const result = validateEventCreation(validData);

    assert.equal(result.valid, true);

    assert.equal(result.value.title, "Sunset Sessions");

});


test("rejects invalid request bodies", () => {

    for (const input of [null, undefined, [], "", 123]) {

        assert.equal(
            validateEventCreation(input).valid,
            false
        );

    }

});


test("rejects missing required fields", () => {

    const result = validateEventCreation({});

    assert.equal(result.valid, false);

    for (const field of [
        "title",
        "description",
        "categoryId",
        "venueId",
        "startTime",
        "endTime",
        "capacity"
    ]) {

        assert.ok(result.errors[field]);

    }

});


test("rejects blank event title", () => {

    const result = validateEventCreation({
        ...validData,
        title: " "
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.title);

});


test("rejects oversized event title", () => {

    const result = validateEventCreation({
        ...validData,
        title: "a".repeat(161)
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.title);

});


test("rejects oversized description", () => {

    const result = validateEventCreation({
        ...validData,
        description: "a".repeat(5001)
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.description);

});


test("trims event title and description", () => {

    const result = validateEventCreation({
        ...validData,
        title: "  Sunset Sessions  ",
        description: "  Live music.  "
    });

    assert.equal(result.valid, true);

    assert.equal(result.value.title, "Sunset Sessions");

    assert.equal(result.value.description, "Live music.");

});


test("validates MongoDB ObjectIds", () => {

    assert.equal(
        isValidObjectId(validData.categoryId),
        true
    );

    assert.equal(isValidObjectId("invalid-id"), false);

    assert.equal(isValidObjectId(123), false);

});


test("rejects invalid category and venue IDs", () => {

    const result = validateEventCreation({
        ...validData,
        categoryId: "invalid-category",
        venueId: "invalid-venue"
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.categoryId);

    assert.ok(result.errors.venueId);

});


test("converts local date-time to UTC", () => {

    const result = validateEventCreation(validData);

    assert.equal(result.valid, true);

    assert.equal(
        result.value.startTime.toISOString(),
        "2027-02-20T12:30:00.000Z"
    );

});


test("rejects invalid date-time values", () => {

    for (const date of [
        "not-a-date",
        "2027-02-30T18:00:00Z",
        "2027-13-01T18:00:00Z",
        "2027-02-20T25:00:00Z"
    ]) {

        const result = validateEventCreation({
            ...validData,
            startTime: date
        });

        assert.equal(result.valid, false);

        assert.ok(result.errors.startTime);

    }

});


test("rejects dates without timezone", () => {

    const result = validateEventCreation({
        ...validData,
        startTime: "2027-02-20T18:00:00"
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.startTime);

});


test("rejects end time before start time", () => {

    const result = validateEventCreation({
        ...validData,
        endTime: "2027-02-20T17:00:00+05:30"
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.endTime);

});


test("rejects equal start and end times", () => {

    const result = validateEventCreation({
        ...validData,
        endTime: validData.startTime
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.endTime);

});


test("rejects invalid event capacities", () => {

    for (const capacity of [
        0,
        -10,
        2.5,
        "500",
        NaN,
        Infinity,
        Number.MAX_SAFE_INTEGER + 1
    ]) {

        const result = validateEventCreation({
            ...validData,
            capacity
        });

        assert.equal(result.valid, false);

        assert.ok(result.errors.capacity);

    }

});


test("accepts an empty optional image URL", () => {

    const result = validateEventCreation({
        ...validData,
        imageUrl: ""
    });

    assert.equal(result.valid, true);

});


test("rejects unsafe image URL schemes", () => {

    const result = validateEventCreation({
        ...validData,
        imageUrl: "javascript:alert(1)"
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.imageUrl);

});


test("rejects unauthorized creation fields", () => {

    const result = validateEventCreation({
        ...validData,
        organizerId: validData.categoryId,
        status: "published",
        soldQuantity: 100
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.body);

});


test("accepts valid partial event updates", () => {

    const result = validateEventUpdate({
        title: "Updated Event"
    }, existingEvent);

    assert.equal(result.valid, true);

    assert.deepEqual(result.value, {
        title: "Updated Event"
    });

});


test("rejects empty event updates", () => {

    const result = validateEventUpdate(
        {},
        existingEvent
    );

    assert.equal(result.valid, false);

    assert.ok(result.errors.body);

});


test("rejects unauthorized event update fields", () => {

    const result = validateEventUpdate({
        organizerId: validData.categoryId,
        status: "published"
    }, existingEvent);

    assert.equal(result.valid, false);

    assert.ok(result.errors.body);

});


test("validates new start time against existing end time", () => {

    const result = validateEventUpdate({
        startTime: "2027-02-20T23:00:00+05:30"
    }, existingEvent);

    assert.equal(result.valid, false);

    assert.ok(result.errors.endTime);

});


test("validates new end time against existing start time", () => {

    const result = validateEventUpdate({
        endTime: "2027-02-20T17:00:00+05:30"
    }, existingEvent);

    assert.equal(result.valid, false);

    assert.ok(result.errors.endTime);

});


test("accepts a valid partial date update", () => {

    const result = validateEventUpdate({
        endTime: "2027-02-20T23:00:00+05:30"
    }, existingEvent);

    assert.equal(result.valid, true);

});

test("accepts valid event status updates", () => {

    for (const status of [
        "draft",
        "published",
        "cancelled"
    ]) {

        const result = validateEventStatusUpdate({
            status
        });

        assert.equal(result.valid, true);

    }

});


test("rejects invalid event statuses", () => {

    const result = validateEventStatusUpdate({
        status: "unknown"
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.status);

});


test("rejects additional fields in status updates", () => {

    const result = validateEventStatusUpdate({
        status: "published",
        capacity: 500
    });

    assert.equal(result.valid, false);

    assert.ok(result.errors.body);

});