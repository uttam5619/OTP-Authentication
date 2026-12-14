// Server-only helper. Deliberately NOT a "use server" file: if it were, the
// browser could call it directly and read the OTP, which defeats the purpose.
import { randomInt } from "node:crypto";

export function generateOTP(): string {
  return randomInt(100000, 1000000).toString();
}
