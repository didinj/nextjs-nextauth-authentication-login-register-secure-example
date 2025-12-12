import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password } = body;

        if (!email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        // Check if user exists
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json({ error: "User already exists" }, { status: 409 });
        }

        const saltRounds = 10;
        const hashed = await bcrypt.hash(password, saltRounds);

        // Create user and store hashed password in a dedicated field on User
        // (make sure to add `password String?` to your User model if you want this)
        const user = await prisma.user.create({
            data: {
                name,
                email,
                // If you added password to User schema:
                // password: hashed,
                // Or store it in a separate table if you prefer
            },
        });

        // If you store credentials in Account table (custom choice), create an Account row
        // await prisma.account.create({ data: { userId: user.id, provider: "credentials", providerAccountId: user.id, access_token: hashed } });

        return NextResponse.json({ ok: true, user: { id: user.id, email: user.email } });
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
    }
}
