
import { events } from "./eventData.js";

const STORAGE_KEY = "eventhub-organizer-events";

const ticketSummary = {
    1: { sold: 186, capacity: 500 },
    2: { sold: 124, capacity: 300 },
    3: { sold: 342, capacity: 800 }
};

export function readOrganizerEvents() {

    try {

        const stored = sessionStorage.getItem(STORAGE_KEY);

        if (stored) {

            const records = JSON.parse(stored);

            if (Array.isArray(records)) {
                return records;
            }

        }

    } catch {
        // Use sample events when storage is unavailable.
    }

    return events.map((event) => ({

        ...event,

        sold: ticketSummary[event.id]?.sold ?? 0,

        capacity: ticketSummary[event.id]?.capacity ?? 100,

        status: "Published"

    }));
}

export function saveOrganizerEvents(records) {

    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(records)
    );
}

export function createOrganizerEvent(formData) {

    const records = readOrganizerEvents();

    const selectedImage = events.find(
        (event) => event.category === formData.category
    )?.image || events[0].image;

    const formattedDate = new Date(
        `${formData.date}T${formData.startTime}`
    ).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    const formattedTime = new Date(
        `${formData.date}T${formData.startTime}`
    ).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });

    const newEvent = {
        id: crypto.randomUUID(),
        title: formData.title.trim(),
        category: formData.category,
        description: formData.description.trim(),
        date: `${formattedDate} · ${formattedTime}`,
        eventDate: formData.date,
        startTime: formData.startTime,
        venue: formData.venue,
        location: formData.location,
        price: Number(formData.startingPrice) === 0
            ? "Free entry"
            : `LKR ${Number(formData.startingPrice).toLocaleString("en-LK")}`,
        startingPrice: Number(formData.startingPrice),
        sold: 0,
        capacity: Number(formData.capacity),
        status: formData.status,
        image: selectedImage
    };

    saveOrganizerEvents([
        ...records,
        newEvent
    ]);

    return newEvent;
}
