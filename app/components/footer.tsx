"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/data/index";
import type { GloworaBrandData, GloworaFooterData } from "@/data/index";
import { getIcon } from "@/app/components/ui/icons";

export default function Footer() {
    const data: GloworaFooterData = site.footer;
    const brand: GloworaBrandData = site.brand;
    if (!data || !brand) return null;
    return (
        <footer className="mt-6 bg-rose-950 text-rose-100/80 sm:mt-8 md:mt-10 lg:mt-12">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55 }}
                    className="grid gap-10 py-12 lg:grid-cols-[1.1fr_1.2fr_1fr] lg:gap-12 lg:py-16"
                >
                    {/* Logo + description */}
                    <div>
                        <Link
                            href="/"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                        >
                            {/* Navbar wala hi logo aur size */}
                            <Image
                                src={brand.footerLogo.src}
                                alt={brand.footerLogo.alt}
                                width={220}
                                height={64}
                                className="h-24 w-auto object-contain sm:h-28 md:h-34 lg:h-34"
                            />
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed sm:text-base">
                            {data.description}
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="font-serif text-xl text-rose-200">{data.quickLinksTitle}</h3>
                        <span
                            aria-hidden="true"
                            className="mt-3 block h-px w-10 bg-rose-400/60"
                        />
                        <ul className="mt-6 grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-6 gap-y-3">
                            {data.quickLinks.map((link) => (
                                <li key={link.id}>
                                    <Link
                                        href={link.href}
                                        className="text-sm tracking-wide transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="font-serif text-xl text-rose-200">{data.connectTitle}</h3>
                        <span
                            aria-hidden="true"
                            className="mt-3 block h-px w-10 bg-rose-400/60"
                        />
                        <p className="mt-6 max-w-xs text-sm leading-relaxed sm:text-base">
                            {data.connectText}
                        </p>
                        <ul className="mt-5 flex gap-3">
                            {data.socials.map((item) => {
                                const Icon = getIcon(item.icon);
                                return (
                                    <li key={item.id}>
                                        <a
                                            href={item.href}
                                            aria-label={item.label}
                                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-rose-800 text-rose-200 transition-colors hover:border-rose-100 hover:bg-rose-100 hover:text-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300"
                                        >
                                            <Icon className="h-4 w-4" aria-hidden="true" />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </motion.div>

                {/* Bottom bar */}

                <div className="border-t border-rose-900 py-6 text-center text-sm text-rose-100/70">
                    {data.copyright.includes("Lestow") ? (
                        <>
                            {data.copyright.split("Lestow")[0]}
                            <a
                                href="https://lestow.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 transition-colors hover:text-white"
                            >
                                Lestow
                            </a>
                            {data.copyright.split("Lestow")[1]}
                        </>
                    ) : (
                        data.copyright
                    )}
                </div>

            </div>
        </footer>
    );
}