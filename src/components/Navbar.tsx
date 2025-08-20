import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-4">
      <Link
        href="/"
        className="bg-amber-50 px-2 py-0.5 rounded font-medium text-sm hover:text-amber-950"
      >
        Home
      </Link>

      <Link
        href="/about"
        className="bg-amber-50 px-2 py-0.5 rounded font-medium text-sm hover:text-amber-950"
      >
        About
      </Link>

      <Link
        href="/found-items"
        className="bg-amber-50 px-2 py-0.5 rounded font-medium text-sm hover:text-amber-950"
      >
        Found Items
      </Link>
    </nav>
  );
}
