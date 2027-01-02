const allowedFields = new Set([
    "title",
    "description",
    "categoryId",
    "venueId",
    "startTime",
    "endTime",
    "capacity",
    "imageUrl"
]);

const requiredFields = [
    "title",
    "description",
    "categoryId",
    "venueId",
    "startTime",
    "endTime",
    "capacity"
];

const eventStatuses = new Set([
    "draft",
    "published",
    "cancelled"
]);

function isValidBody(input) {

    if (
        input === null ||
        typeof input !== "object" ||
        Array.isArray(input)
    ) {
        return false;
    }

    const prototype = Object.getPrototypeOf(input);

    return (
        prototype === Object.prototype ||
        prototype === null
    );
}

export function isValidObjectId(value) {

    return (
        typeof value === "string" &&
        /^[a-fA-F0-9]{24}$/.test(value)
    );

}

function parseDateTime(value) {

    if (typeof value !== "string") {
        return null;
    }

    const pattern =
        /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;

    const match = value.match(pattern);

    if (!match) {
        return null;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hour = Number(match[4]);
    const minute = Number(match[5]);
    const second = Number(match[6] ?? 0);
    const timezone = match[7];

    const leapYear =
        year % 4 === 0 &&
        (year % 100 !== 0 || year % 400 === 0);

    const daysInMonth = [
        31,
        leapYear ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31
    ];

    if (
        year < 1 ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > daysInMonth[month - 1] ||
        hour > 23 ||
        minute > 59 ||
        second > 59
    ) {
        return null;
    }

    if (timezone !== "Z") {

        const offsetHours = Number(
            timezone.slice(1, 3)
        );

        const offsetMinutes = Number(
            timezone.slice(4, 6)
        );

        if (
            offsetHours > 14 ||
            offsetMinutes > 59 ||
            (offsetHours === 14 && offsetMinutes !== 0)
        ) {
            return null;
        }

    }

    const date = new Date(value);

    return Number.isFinite(date.getTime())
        ? date
        : null;

}

function isValidImageUrl(value) {

    if (typeof value !== "string") {
        return false;
    }

    if (value === "") {
        return true;
    }

    try {

        const url = new URL(value);

        return (
            ["http:", "https:"].includes(url.protocol) &&
            !url.username &&
            !url.password
        );

    } catch {

        return false;

    }

}


function validateFields(input, creation = false) {

    const errors = {};
    const value = {};

    const unexpectedFields = Object.keys(input).filter(
        (field) => !allowedFields.has(field)
    );

    if (unexpectedFields.length > 0) {

        errors.body =
            "Unexpected fields: " + unexpectedFields.join(", ");

    }

    if (creation) {

        for (const field of requiredFields) {

            if (!Object.hasOwn(input, field)) {
                errors[field] = "This field is required.";
            }

        }

    }

    if (Object.hasOwn(input, "title")) {

        if (
            typeof input.title !== "string" ||
            !input.title.trim()
        ) {

            errors.title = "Event title is required.";

        } else if (input.title.trim().length > 160) {

            errors.title =
                "Event title cannot exceed 160 characters.";

        } else {

            value.title = input.title.trim();

        }

    }

    if (Object.hasOwn(input, "description")) {

        if (
            typeof input.description !== "string" ||
            !input.description.trim()
        ) {

            errors.description =
                "Event description is required.";

        } else if (
            input.description.trim().length > 5000
        ) {

            errors.description =
                "Description cannot exceed 5000 characters.";

        } else {

            value.description = input.description.trim();

        }

    }

    for (const field of ["categoryId", "venueId"]) {

        if (Object.hasOwn(input, field)) {

            if (!isValidObjectId(input[field])) {

                errors[field] =
                    "A valid MongoDB ObjectId is required.";

            } else {

                value[field] = input[field].toLowerCase();

            }

        }

    }

    for (const field of ["startTime", "endTime"]) {

        if (Object.hasOwn(input, field)) {

            const date = parseDateTime(input[field]);

            if (!date) {

                errors[field] =
                    "A valid ISO 8601 date-time with timezone is required.";

            } else {

                value[field] = date;

            }

        }

    }

    if (Object.hasOwn(input, "capacity")) {

        if (
            !Number.isSafeInteger(input.capacity) ||
            input.capacity < 1
        ) {

            errors.capacity =
                "Capacity must be a positive safe integer.";

        } else {

            value.capacity = input.capacity;

        }

    }

    if (Object.hasOwn(input, "imageUrl")) {

        if (
            typeof input.imageUrl !== "string" ||
            input.imageUrl.trim().length > 2048 ||
            !isValidImageUrl(input.imageUrl.trim())
        ) {

            errors.imageUrl =
                "Enter a valid HTTP or HTTPS image URL.";

        } else {

            value.imageUrl = input.imageUrl.trim();

        }

    }

    return {
        errors,
        value
    };

}


function result(errors, value) {

    if (Object.keys(errors).length > 0) {

        return {
            valid: false,
            errors
        };

    }

    return {
        valid: true,
        value
    };

}

export function validateEventCreation(input) {

    if (!isValidBody(input)) {

        return {
            valid: false,
            errors: {
                body: "Expected a JSON object."
            }
        };

    }

    const { errors, value } = validateFields(
        input,
        true
    );

    if (
        value.startTime &&
        value.endTime &&
        value.endTime <= value.startTime
    ) {

        errors.endTime =
            "Event end time must be later than start time.";

    }

    return result(errors, value);

}

export function validateEventUpdate(
    input,
    existingEvent
) {

    if (!isValidBody(input)) {

        return {
            valid: false,
            errors: {
                body: "Expected a JSON object."
            }
        };

    }

    if (Object.keys(input).length === 0) {

        return {
            valid: false,
            errors: {
                body: "At least one field must be provided."
            }
        };

    }

    const { errors, value } = validateFields(input);

    const updatingTime =
        Object.hasOwn(input, "startTime") ||
        Object.hasOwn(input, "endTime");

    if (
        updatingTime &&
        !errors.startTime &&
        !errors.endTime
    ) {

        const startTime =
            value.startTime ??
            existingEvent?.startTime;

        const endTime =
            value.endTime ??
            existingEvent?.endTime;

        if (
            !(startTime instanceof Date) ||
            !(endTime instanceof Date) ||
            !Number.isFinite(startTime.getTime()) ||
            !Number.isFinite(endTime.getTime())
        ) {

            errors.body =
                "Existing event dates are required for this update.";

        } else if (endTime <= startTime) {

            errors.endTime =
                "Event end time must be later than start time.";

        }

    }

    return result(errors, value);

}


export function validateEventStatusUpdate(input) {

    if (
        !isValidBody(input) ||
        Object.keys(input).length !== 1 ||
        !Object.hasOwn(input, "status")
    ) {

        return {
            valid: false,
            errors: {
                body: "Only the status field is permitted."
            }
        };

    }

    if (!eventStatuses.has(input.status)) {

        return {
            valid: false,
            errors: {
                status: "Invalid event status."
            }
        };

    }

    return {
        valid: true,
        value: {
            status: input.status
        }
    };

}