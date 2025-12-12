import { PrismaAdapter } from "@auth/prisma-adapter"; // or "@next-auth/prisma-adapter" for older projects
import { prisma } from "../../../lib/prisma";                 // adjust path
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),

    providers: [
        GoogleProvider({ ...}),
        GitHubProvider({ ...}),

        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });

                if (!user || !user?.email) return null;

                // We assume users signing up via credentials have a hashed password stored
                const account = await prisma.account.findFirst({
                    where: {
                        userId: user.id,
                        provider: "credentials",
                    },
                });

                // If you store passwords directly on User model (alternative) adjust accordingly.
                // Below expects you stored hashed password in Account.access_token or a dedicated field.
                // Better approach: create a Password table or add `password` to User model. Example below uses user.password (if present).
                // If your user model stores password:
                // if (!user.password) return null;
                // const isValid = await bcrypt.compare(credentials.password, user.password);

                // Example (if you stored hashed password on user.password):
                // if (user.password) {
                //   const isValid = await bcrypt.compare(credentials.password, user.password);
                //   if (!isValid) return null;
                //   return { id: user.id, name: user.name, email: user.email, role: user.role };
                // }

                return null;
            },
        }),
    ],

    session: { strategy: "jwt" },

    callbacks: {
        async jwt({ token, user }) {
            if (user) token.role = (user as any).role ?? "user";
            return token;
        },
        async session({ session, token }) {
            (session.user as any).role = token.role;
            return session;
        },
    },

    pages: { signIn: "/login" },
};
