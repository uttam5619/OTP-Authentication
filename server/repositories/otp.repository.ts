import { prisma } from "../lib/prisma";

// Each email has at most one OTP. A new one replaces the old one.
export async function saveOtp(email: string, otpHash: string, expiresAt: Date) {
    await prisma.oTP.upsert({
        where: { email },
        update: { otpHash, expiresAt },
        create: { email, otpHash, expiresAt },
    });
}

export function findOtp(email: string) {
    return prisma.oTP.findUnique({ where: { email } });
}

export async function deleteOtp(email: string) {
    await prisma.oTP.deleteMany({ where: { email } });
}
