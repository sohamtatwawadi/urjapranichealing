"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Urja" },
  { href: "/services", label: "Services" },
  { href: "/training", label: "Training" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-calm-white/95 backdrop-blur border-b border-calm-lavender shadow-soft">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/urja_logo.png"
            alt="GMCKS Urja Pranic Healing & Meditation Centre"
            width={48}
            height={48}
            className="rounded-full object-contain"
          />
          <span className="text-xl font-semibold text-urja-700 hidden sm:inline">
            Urja Pranic Healing
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href ? "text-urja-700" : "text-gray-600 hover:text-urja-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden p-2 text-urja-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-calm-lavender bg-calm-cream px-4 py-3 flex flex-col gap-2">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`py-2 text-sm font-medium ${pathname === href ? "text-urja-700" : "text-gray-600"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
