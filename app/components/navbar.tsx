
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Categories", href: "#categories" },
  { label: "Featured Collection", href: "#featured" },
  { label: "Gallery", href: "#gallery" },
];

// Brand ka naam yahan change kar lena
const BRAND = "Aurelle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100 bg-white/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6"
      >
        <div className="flex h-18 sm:h-20 md:h-22 items-center justify-between  lg:h-24">
          {/* Logo */}
          <Link
            href="#home"
            className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="Aurelle logo"
              width={220}
              height={64}
              className="h-24 w-auto object-contain sm:h-28 md:h-34 lg:h-34"
              priority
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative py-2 text-sm font-medium text-stone-900 transition-colors hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700 md:text-base lg:text-[16px] font-semibold"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-rose-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop contact button */}
          <Link
            href="#contact"
            className="hidden rounded-full bg-rose-900 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 md:text-base lg:inline-flex"
          >
            Contact
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-800 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`${open ? "block" : "hidden"} pb-6 lg:hidden`}
        >
          <ul className="flex flex-col border-t border-rose-100 pt-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-stone-700 hover:text-rose-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-rose-900 px-6 py-3 text-sm font-medium text-white hover:bg-rose-800"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
