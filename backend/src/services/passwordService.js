import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

function isSupportedPassword(password) {
    return typeof password === "string" &&
        [...password].length >= 15 &&
        Buffer.byteLength(password, "utf8") <= 72;
}

export async function hashPassword(password) {
    if (!isSupportedPassword(password)) {
        throw new Error("Password does not meet the required policy.");
    }

    return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password, passwordHash) {
    if (!isSupportedPassword(password) || typeof passwordHash !== "string") {
        return false;
    }

    return bcrypt.compare(password, passwordHash);
}
