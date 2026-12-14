import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Stored as "salt:hash" so the plain password is never saved.
export function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
}

export function checkPassword(password: string, stored: string) {
    const [salt, hash] = stored.split(":");
    const attempt = scryptSync(password, salt, 64);
    return timingSafeEqual(attempt, Buffer.from(hash, "hex"));
}
