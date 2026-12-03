import Image from "next/image";
import Link from "next/link";
import {
    FaFacebookF,
    FaInstagram,
    FaPinterestP,
    FaTwitter,
} from "react-icons/fa";

const QUICK_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Categories", href: "#categories" },
    { label: "Featured Collection", href: "#featured" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

const SOCIALS = [
    { label: "Instagram", href: "#", icon: FaInstagram },
    { label: "Facebook", href: "#", icon: FaFacebookF },
    { label: "Pinterest", href: "#", icon: FaPinterestP },
    { label: "Twitter", href: "#", icon: FaTwitter },
];

// Brand ka naam yahan change kar lena
const BRAND = "Aurelle";

export default function Footer() {
    return (
        <footer className="mt-6 bg-rose-950 text-rose-100/80 sm:mt-8 md:mt-10 lg:mt-12">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
                <div className="grid gap-10 py-12 lg:grid-cols-[1.1fr_1.2fr_1fr] lg:gap-12 lg:py-16">
                    {/* Logo + description */}
                    <div>
                        <Link
                            href="#home"
                            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                        >
                            {/* Navbar wala hi logo aur size */}
                            <Image
                                src="/footer-logo.png"
                                alt={`${BRAND} logo`}
                                width={220}
                                height={64}
                                className="h-24 w-auto object-contain sm:h-28 md:h-34 lg:h-34"
                            />
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed sm:text-base">
                            Gentle skincare and makeup made in small batches, for people who
                            want products they can trust every day.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="font-serif text-xl text-rose-200">Quick links</h3>
                        <span
                            aria-hidden="true"
                            className="mt-3 block h-px w-10 bg-rose-400/60"
                        />
                        <ul className="mt-6 grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-6 gap-y-3">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.href}>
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
                        <h3 className="font-serif text-xl text-rose-200">Connect with us</h3>
                        <span
                            aria-hidden="true"
                            className="mt-3 block h-px w-10 bg-rose-400/60"
                        />
                        <p className="mt-6 max-w-xs text-sm leading-relaxed sm:text-base">
                            Follow us for new launches, skincare tips and behind-the-scenes
                            stories.
                        </p>
                        <ul className="mt-5 flex gap-3">
                            {SOCIALS.map(({ label, href, icon: Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        aria-label={label}
                                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-rose-800 text-rose-200 transition-colors hover:border-rose-100 hover:bg-rose-100 hover:text-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300"
                                    >
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}

                <div className="border-t border-rose-900 py-6 text-center text-sm text-rose-100/70">
                    © {new Date().getFullYear()} All rights reserved. | Powered by{" "}
                    <a
                        href="https://lestow.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white transition-colors hover:text-rose-300"
                    >
                        Lestow
                    </a>
                </div>

            </div>
        </footer>
    );
}