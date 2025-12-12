import UserMenu from "./UserMenu";

export default function Navbar() {
  return (
    <nav className="w-full p-4 border-b flex justify-between items-center">
      <a href="/" className="font-bold text-xl">
        NextAuth Guide
      </a>
      <UserMenu />
    </nav>
  );
}
