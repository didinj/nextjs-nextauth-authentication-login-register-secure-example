import { PrismaClient } from "@prisma/client/extension";

declare global {
    // prevent multiple instances in dev
    // (Next.js hot reloads can create multiple)
    var prisma: PrismaClient | undefined;
}

export const prisma =
    global.prisma ??
    new PrismaClient({
        // log: ["query"], // optional
    });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
