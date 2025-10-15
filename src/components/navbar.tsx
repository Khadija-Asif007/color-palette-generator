import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-6 p-4 bg-gray-800 shadow-md">
      <Link href="/" className="hover:text-purple-400">Home</Link>
      <Link href="/saved" className="hover:text-purple-400">Saved Palettes</Link>
      <Link href="/about" className="hover:text-purple-400">About</Link>
    </nav>
  );
}
