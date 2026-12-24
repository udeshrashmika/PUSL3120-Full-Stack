const allowed = new Set([
    "eventId",
    "name",
    "price",
    "totalQuantity",
    "description"
]);

export function validateTicketCreation(input) {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        return {
            valid: false,
            errors: {
                body: "Expected a JSON object."
            }
        };
    }

    const errors = {};

    const unexpected = Object.keys(input).filter(
        key => !allowed.has(key)
    );

    if (unexpected.length) {
        errors.body = "Unexpected fields: " + unexpected.join(", ");
    }

    for (const key of ["eventId", "name"]) {
        if (typeof input[key] !== "string" || !input[key].trim()) {
            errors[key] = "A non-empty string is required.";
        }
    }

    if (!Number.isFinite(input.price) || input.price < 0) {
        errors.price = "Price must be a finite, non-negative number.";
    }

    if (
        !Number.isSafeInteger(input.totalQuantity) ||
        input.totalQuantity < 1
    ) {
        errors.totalQuantity = "Quantity must be a positive safe integer.";
    }

    if (
        Object.hasOwn(input, "description") &&
        typeof input.description !== "string"
    ) {
        errors.description = "Description must be a string.";
    }

    if (Object.keys(errors).length) {
        return {
            valid: false,
            errors
        };
    }

    const value = {
        eventId: input.eventId.trim(),
        name: input.name.trim(),
        price: input.price,
        totalQuantity: input.totalQuantity
    };

    if (Object.hasOwn(input, "description")) {
        value.description = input.description.trim();
    }

    return {
        valid: true,
        value
    };
}