"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: "Home" },
    { href: "/portal", label: "Student Portal" },
    { href: "/resources", label: "Resources" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-stone-950/90 backdrop-blur-md border-b border-amber-900/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-amber-400">
          🎸 Guitar Studio
        </Link>
        {/* Desktop */}
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-stone-300 hover:text-amber-400 transition-colors duration-300 font-medium">
              {l.label}
            </Link>
          ))}
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-stone-300 text-2xl">
          {open ? "✕" : "☰"}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-stone-900 border-t border-amber-900/30 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-stone-300 hover:text-amber-400 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
