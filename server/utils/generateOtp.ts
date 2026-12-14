import { randomInt, createHash } from "node:crypto";

export const generateOTP = () => randomInt(100000, 1000000).toString();

export const hashOTP = (otp: string) => createHash("sha256").update(otp).digest("hex");
