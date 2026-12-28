import test from "node:test";
import assert from "node:assert/strict";
import { eventSummary, totals } from "../src/pages/tickets/reports/reportTotals.mjs";

const event = { id: 1, title: "Sunset Sessions", capacity: 500 };
const rows = [
    { totalQuantity: 124, soldQuantity: 62 },
    { totalQuantity: 313, soldQuantity: 124 }
];

test("separates available tickets from unallocated capacity", () => {
    assert.deepEqual(totals([eventSummary(event, rows)]),
        { capacity: 500, sold: 186, available: 251, unallocated: 63 });
});

test("combines two events without counting free capacity as sold", () => {
    const second = eventSummary({ id: 2, capacity: 300 }, [
        { totalQuantity: 264, soldQuantity: 124 }
    ]);
    assert.deepEqual(totals([eventSummary(event, rows), second]),
        { capacity: 800, sold: 310, available: 391, unallocated: 99 });
});

test("an event with no ticket types has no tickets for sale", () => {
    assert.equal(eventSummary(event, []).unallocated, 500);
    assert.equal(eventSummary(event, []).available, 0);
});

test("rejects oversold ticket types", () => {
    assert.throws(() => eventSummary(event, [{ totalQuantity: 4, soldQuantity: 5 }]), RangeError);
});

test("rejects allocations above event capacity", () => {
    assert.throws(() => eventSummary({ ...event, capacity: 436 }, rows), RangeError);
});
