import test from "node:test";
import assert from "node:assert/strict";
import { adminReport } from "../src/pages/tickets/reports/adminReport.mjs";

const events = [
    { title: "Music Night", status: "Published", capacity: 50, sold: 20, available: 25, unallocated: 5 },
    { title: "Music Day", status: "Draft", capacity: 100, sold: 0, available: 0, unallocated: 100 }
];

test("combines all sample event totals", () => {
    assert.deepEqual(adminReport(events).summary, { capacity: 150, sold: 20, available: 25, unallocated: 105 });
});

test("search and status filter both the list and totals", () => {
    const { rows, summary } = adminReport(events, " MUSIC ", "Draft");
    assert.deepEqual(rows, [events[1]]);
    assert.equal(summary.capacity, 100);
    assert.equal(summary.sold, 0);
});

test("unmatched searches clear previous totals", () => {
    const result = adminReport(events, "unknown");
    assert.equal(result.rows.length, 0);
    assert.equal(result.summary.capacity, 0);
});
