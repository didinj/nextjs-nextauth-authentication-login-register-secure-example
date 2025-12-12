"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function UserMenu() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (!session) {
    return (
      <button className="px-4 py-2 border rounded" onClick={() => signIn()}>
        Sign In
      </button>
    );
  }

  {
    session.user?.image && (
      <img
        src={session.user.image}
        className="w-8 h-8 rounded-full"
        alt="User avatar"
      />
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span>{session.user?.email}</span>
      <button
        className="px-4 py-2 bg-red-600 text-white rounded"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Sign Out
      </button>
    </div>
  );
}
