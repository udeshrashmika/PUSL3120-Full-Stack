export function validateCategory({ name, description }, others = []) {
    const errors = {};
    const normalized = name.trim().toLowerCase();

    if (!normalized) {
        errors.name = "Category name is required.";
    } else if (name.trim().length > 50) {
        errors.name = "Use 50 characters or fewer.";
    } else if (others.some((item) => item.name.trim().toLowerCase() === normalized)) {
        errors.name = "This category already exists.";
    }

    if (description.trim().length > 200) {
        errors.description = "Use 200 characters or fewer.";
    }

    return errors;
}
