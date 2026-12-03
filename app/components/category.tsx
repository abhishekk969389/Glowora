"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const CATEGORIES = [
  {
    name: "Skincare",
    description: "Cleansers, serums and moisturisers for a calm, even look.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Makeup",
    description: "Lipsticks, palettes and brushes for everyday and evening.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Hair care",
    description: "Gentle shampoos and treatments for smooth, healthy hair.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Fragrance",
    description: "Light, long-lasting scents from fresh florals to warm woods.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Body care",
    description: "Lotions, scrubs and oils that keep skin soft all day.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Nail care",
    description: "Polishes and care essentials for strong, tidy nails.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80",
  },
];

export default function Categories() {
  const scrollerRef = useRef(null);

  // Buttons hamesha dikhte hain. Aakhir me next dabane par wapas start pe,
  // aur start me previous dabane par aakhir pe chale jaate hain.
  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;

    const atStart = el.scrollLeft <= 4;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;

    if (direction === 1 && atEnd) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && atStart) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      return;
    }

    const card = el.firstElementChild;
    const gap = 24; // gap-6
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-rose-100 bg-white text-rose-900 shadow-md transition-colors hover:bg-rose-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900";

  return (
    <section
      id="categories"
      className="mt-6 scroll-mt-20 sm:mt-8 md:mt-10 lg:mt-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            Our categories
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Shop by category
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            From daily skincare to evening makeup, find what fits your routine for the first time cosmetic gallery about to the better.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mt-8">
          <button
            type="button"
            aria-label="Previous categories"
            onClick={() => scrollByCard(-1)}
            className={`${arrowClass} left-2 sm:-left-5`}
          >
            <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <ul
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((cat) => (
              <li
                key={cat.name}
                className="flex w-[75%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <Link
                  href={cat.href}
                  className="group flex w-full flex-col overflow-hidden rounded-3xl bg-rose-50 transition-colors duration-300 hover:bg-rose-900 focus-visible:bg-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-rose-100">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 75vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Text: hover par card ka rang aur text ka rang dono badalte hain */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-medium text-stone-900 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-stone-600 transition-colors duration-300 group-hover:text-rose-100 group-focus-visible:text-rose-100">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Next categories"
            onClick={() => scrollByCard(1)}
            className={`${arrowClass} right-2 sm:-right-5`}
          >
            <FiChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}