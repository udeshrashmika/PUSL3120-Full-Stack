import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import Event from "../src/models/Event.js";

function createValidEvent(overrides = {}) {

    return new Event({

        organizerId: new mongoose.Types.ObjectId(),

        title: "Sunset Sessions",

        description: "An evening of live music.",

        categoryId: new mongoose.Types.ObjectId(),

        venueId: new mongoose.Types.ObjectId(),

        startTime: new Date("2027-02-20T12:30:00Z"),

        endTime: new Date("2027-02-20T16:30:00Z"),

        capacity: 500,

        imageUrl: "",

        ...overrides

    });

}

test("accepts valid event information", async () => {

    const event = createValidEvent();

    await event.validate();

    assert.equal(event.title, "Sunset Sessions");

    assert.equal(event.capacity, 500);

});

test("assigns draft status by default", async () => {

    const event = createValidEvent();

    await event.validate();

    assert.equal(event.status, "draft");

});

test("rejects missing organizer", async () => {

    const event = createValidEvent({
        organizerId: undefined
    });

    await assert.rejects(
        event.validate(),
        /Organizer is required/
    );

});

test("rejects missing event title", async () => {

    const event = createValidEvent({
        title: ""
    });

    await assert.rejects(
        event.validate(),
        /Event title is required/
    );

});

test("rejects whitespace-only event title", async () => {

    const event = createValidEvent({
        title: "   "
    });

    await assert.rejects(
        event.validate(),
        /Event title is required/
    );

});

test("rejects missing description", async () => {

    const event = createValidEvent({
        description: ""
    });

    await assert.rejects(
        event.validate(),
        /Event description is required/
    );

});

test("rejects missing category reference", async () => {

    const event = createValidEvent({
        categoryId: undefined
    });

    await assert.rejects(
        event.validate(),
        /Category is required/
    );

});

test("rejects missing venue reference", async () => {

    const event = createValidEvent({
        venueId: undefined
    });

    await assert.rejects(
        event.validate(),
        /Venue is required/
    );

});

test("rejects invalid organizer reference", async () => {

    const event = createValidEvent({
        organizerId: "invalid-id"
    });

    await assert.rejects(
        event.validate(),
        /Cast to ObjectId failed/
    );

});

test("rejects missing start time", async () => {

    const event = createValidEvent({
        startTime: undefined
    });

    await assert.rejects(
        event.validate(),
        /Event start time is required/
    );

});

test("rejects missing end time", async () => {

    const event = createValidEvent({
        endTime: undefined
    });

    await assert.rejects(
        event.validate(),
        /Event end time is required/
    );

});

test("rejects end time before start time", async () => {

    const event = createValidEvent({
        endTime: new Date("2027-02-20T10:30:00Z")
    });

    await assert.rejects(
        event.validate(),
        /Event end time must be later than start time/
    );

});

test("rejects equal start and end times", async () => {

    const event = createValidEvent({
        endTime: new Date("2027-02-20T12:30:00Z")
    });

    await assert.rejects(
        event.validate(),
        /Event end time must be later than start time/
    );

});

test("rejects zero capacity", async () => {

    const event = createValidEvent({
        capacity: 0
    });

    await assert.rejects(
        event.validate(),
        /Event capacity must be at least 1/
    );

});

test("rejects negative capacity", async () => {

    const event = createValidEvent({
        capacity: -100
    });

    await assert.rejects(
        event.validate(),
        /Event capacity must be at least 1/
    );

});


test("rejects decimal capacity", async () => {

    const event = createValidEvent({
        capacity: 100.5
    });

    await assert.rejects(
        event.validate(),
        /Event capacity must be a positive integer/
    );

});

test("rejects invalid event status", async () => {

    const event = createValidEvent({
        status: "unknown"
    });

    await assert.rejects(
        event.validate(),
        /Invalid event status/
    );

});

test("accepts published event status", async () => {

    const event = createValidEvent({
        status: "published"
    });

    await event.validate();

    assert.equal(event.status, "published");

});

test("accepts cancelled event status", async () => {

    const event = createValidEvent({
        status: "cancelled"
    });

    await event.validate();

    assert.equal(event.status, "cancelled");

});

test("removes surrounding whitespace from title", async () => {

    const event = createValidEvent({
        title: "  Sunset Sessions  "
    });

    await event.validate();

    assert.equal(event.title, "Sunset Sessions");

});

test("configures creation and update timestamps", () => {

    assert.equal(Event.schema.options.timestamps, true);

});

test("configures required model references", () => {

    assert.equal(
        Event.schema.path("organizerId").options.ref,
        "User"
    );

    assert.equal(
        Event.schema.path("categoryId").options.ref,
        "Category"
    );

    assert.equal(
        Event.schema.path("venueId").options.ref,
        "Venue"
    );

});

test("configures publication status and start time index", () => {

    const indexes = Event.schema.indexes();

    const hasIndex = indexes.some(([fields]) =>

        fields.status === 1 &&
        fields.startTime === 1

    );

    assert.equal(hasIndex, true);

});