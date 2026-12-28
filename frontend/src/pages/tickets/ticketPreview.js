// Store ticket changes separately from the shared event preview.
const key = event => "eventhub-ticket-preview-v1-" + event.id;

export function readPreview(event) {
    let stored;
    try { stored = sessionStorage.getItem(key(event)); } catch { stored = null; }
    if (stored) return JSON.parse(stored);

    const sold = Number(event.sold || 0);
    if (!sold) return [];
    const capacity = Number(event.capacity);
    // Leave some capacity unallocated so the organizer can add a new type.
    const extra = Math.floor((capacity - sold) * 0.8);
    const vip = Math.floor(sold / 3);
    const base = event.startingPrice ?? Number(String(event.price).replace(/[^0-9.]/g, ""));
    return [
        { name: "VIP", price: base * 2, soldQuantity: vip,
          totalQuantity: vip + Math.floor(extra / 4), description: "Priority entry" },
        { name: "Regular", price: base, soldQuantity: sold - vip,
          totalQuantity: sold - vip + extra - Math.floor(extra / 4), description: "General admission" }
    ].filter(row => row.totalQuantity > 0).map(row => ({ ...row, _id: crypto.randomUUID() }));
}

export function savePreview(event, rows) {
    sessionStorage.setItem(key(event), JSON.stringify(rows));
}
