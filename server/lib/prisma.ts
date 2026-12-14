import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/app/generated/prisma/client";

// DATABASE_URL looks like mysql://user:password@host:3306/database
// The MySQL driver wants the parts separately, so split the URL.
if (!URL.canParse(process.env.DATABASE_URL ?? "")) {
    throw new Error("DATABASE_URL in .env must look like mysql://user:password@localhost:3306/otpauth");
}
const url = new URL(process.env.DATABASE_URL!);

const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionLimit: 5,
    allowPublicKeyRetrieval: true, // needed for MySQL 8's default login method
});

// Keep one Prisma client across hot reloads in development.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
