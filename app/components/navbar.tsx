
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/data/index";
import type { GloworaBrandData, GloworaHeaderData } from "@/data/index";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const data: GloworaHeaderData = site.navbar;
  const brand: GloworaBrandData = site.brand;

  useEffect(() => {
    if (!data) return;
    const ids = data.navItems
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);

    const updateActive = () => {
      const scrollPos = window.scrollY + 140;
      let current = `#${ids[0] ?? "home"}`;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }

      setActiveHref(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [data]);

  if (!data || !brand) return null;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-rose-100 bg-white/85 backdrop-blur"
    >
      <nav
        aria-label="Main"
        className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6"
      >
        <div className="flex h-18 sm:h-20 md:h-22 items-center justify-between  lg:h-24">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700"
            onClick={() => {
              setOpen(false);
              setActiveHref("#home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Image
              src={brand.logo.src}
              alt={brand.logo.alt}
              width={220}
              height={64}
              className="h-24 w-auto object-contain sm:h-28 md:h-34 lg:h-34"
              priority
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {data.navItems.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`group relative py-2 text-sm font-semibold transition-colors hover:text-rose-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700 md:text-base lg:text-[16px] xl:text-[18px] ${
                      isActive ? "text-rose-800" : "text-stone-900"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-rose-600 transition-all duration-300 group-hover:w-full ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop contact button */}
          <Link
            href={data.cta.href}
            className="hidden rounded-full bg-rose-900 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 md:text-base lg:inline-flex"
          >
            {data.cta.label}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-800 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.mobileMenuCloseLabel : data.mobileMenuOpenLabel}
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
          <ul className="flex flex-col gap-1 border-t border-rose-100 pt-2">
            {data.navItems.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      setOpen(false);
                    }}
                    className={`block rounded-lg px-3 py-3 text-base transition-colors ${
                      isActive
                        ? "bg-rose-50 font-semibold text-rose-800"
                        : "font-medium text-stone-700 hover:bg-rose-50/50 hover:text-rose-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={data.cta.href}
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-rose-900 px-6 py-3 text-sm font-medium text-white hover:bg-rose-800"
          >
            {data.cta.label}
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
