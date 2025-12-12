import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/authOptions";

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <main>
      <h1>Welcome to the App</h1>
      {session ? (
        <p>Signed in as {session.user?.email}</p>
      ) : (
        <p>You are not signed in.</p>
      )}
    </main>
  );
}
