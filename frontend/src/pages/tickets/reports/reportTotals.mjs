// Preview quantities count tickets. One booking can contain multiple tickets.
function count(value) {
    if (!Number.isSafeInteger(value) || value < 0) throw new RangeError("Invalid count");
    return value;
}

export function eventSummary(event, tickets) {
    const capacity = count(event.capacity);
    let sold = 0;
    let allocated = 0;
    for (const ticket of tickets) {
        const total = count(ticket.totalQuantity);
        const purchased = count(ticket.soldQuantity);
        if (purchased > total) throw new RangeError("Sales exceed allocation");
        sold += purchased;
        allocated += total;
    }
    if (allocated > capacity) throw new RangeError("Allocation exceeds capacity");
    return {
        id: String(event.id), title: event.title, capacity, sold,
        available: allocated - sold, unallocated: capacity - allocated
    };
}

export function totals(events) {
    const result = { capacity: 0, sold: 0, available: 0, unallocated: 0 };
    for (const event of events) {
        for (const field of Object.keys(result)) {
            result[field] = count(result[field] + count(event[field]));
        }
    }
    return result;
}
