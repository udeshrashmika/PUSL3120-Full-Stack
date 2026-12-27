
import musicImage from "../../assets/events/sunset-sessions.png";
import technologyImage from "../../assets/events/future-forward.png";
import foodImage from "../../assets/events/street-food.png";

export const events = [
    {
        id: 1,
        title: "Sunset Sessions",
        category: "Music",
        day: "23",
        month: "JAN",
        date: "Sat, 23 Jan 2027 · 6:00 PM",
        venue: "Beachside Open Air, Mount Lavinia",
        location: "Mount Lavinia",
        price: "LKR 2,500",
        image: musicImage,
        availableTickets: 314,
        description:
            "Enjoy an evening of live music by the coast, with sunset views and an open-air atmosphere. Meet friends, discover incredible performances and experience the Sri Lankan music scene.",
        schedule: [
            {
                activity: "Doors open",
                time: "5:00 PM"
            },
            {
                activity: "Live performances",
                time: "6:00 PM"
            }
        ]
    },
    {
        id: 2,
        title: "Future Forward 2027",
        category: "Technology",
        day: "30",
        month: "JAN",
        date: "Sat, 30 Jan 2027 · 9:00 AM",
        venue: "City Convention Hall, Colombo",
        location: "Colombo",
        price: "LKR 1,800",
        image: technologyImage,
        availableTickets: 150,
        description:
            "Explore the latest innovations in technology, meet industry professionals and discover new opportunities through inspiring talks and interactive sessions.",
        schedule: [
            {
                activity: "Registration",
                time: "8:00 AM"
            },
            {
                activity: "Opening keynote",
                time: "9:00 AM"
            },
            {
                activity: "Technology sessions",
                time: "10:00 AM"
            }
        ]
    },
    {
        id: 3,
        title: "Colombo Street Food Fest",
        category: "Food & Culture",
        day: "06",
        month: "FEB",
        date: "Sat, 6 Feb 2027 · 11:00 AM",
        venue: "Waterfront Festival Grounds, Colombo",
        location: "Colombo",
        price: "Free entry",
        image: foodImage,
        availableTickets: 500,
        description:
            "Discover Sri Lankan street food, local flavours and cultural experiences. Enjoy delicious dishes and live entertainment with your friends and family.",
        schedule: [
            {
                activity: "Festival opens",
                time: "11:00 AM"
            },
            {
                activity: "Food and cultural activities",
                time: "12:00 PM"
            },
            {
                activity: "Live entertainment",
                time: "5:00 PM"
            }
        ]
    }
];

const SAVED_EVENTS_KEY = "eventhub-preview-saved-events";

export function readSavedEvents() {

    try {
        const data = JSON.parse(
            sessionStorage.getItem(SAVED_EVENTS_KEY) || "[]"
        );

        return Array.isArray(data)
            ? data.filter((id) => Number.isInteger(id))
            : [];

    } catch {
        return [];
    }
}

export function writeSavedEvents(ids) {

    try {
        sessionStorage.setItem(
            SAVED_EVENTS_KEY,
            JSON.stringify(ids)
        );
    } catch {
        // Saved events remain temporary if storage is unavailable.
    }
}
