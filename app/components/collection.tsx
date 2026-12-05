"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaFeaturedData } from "@/data/index";

export default function FeaturedCollection() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const data: GloworaFeaturedData = site.featured;
  if (!data) return null;

  const scrollByCard = (direction: number) => {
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
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-rose-100 bg-white text-rose-900 shadow-md transition-colors hover:bg-rose-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 sm:flex";

  return (
    <section
      id="featured"
      className="mt-8 scroll-mt-24 sm:mt-10 md:mt-12 lg:mt-14 lg:scroll-mt-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading (Categories jaisa) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            {data.badge}
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            {data.title}
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            {data.description}
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative mt-8">
          <button
            type="button"
            aria-label="Previous collection"
            onClick={() => scrollByCard(-1)}
            className={`${arrowClass} left-2 sm:-left-5`}
          >
            <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <ul
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {data.products.map((product, idx) => (
              <motion.li
                key={product.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.32) }}
                className="flex w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
              <article className="group flex w-full flex-col rounded-[2rem] bg-rose-50 p-4 transition-colors duration-300 hover:bg-rose-900">
                {/* Arch image */}
                <div className="relative">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-rose-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(min-width: 1024px) 250px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Centered text */}
                <div className="flex flex-1 flex-col items-center px-2 pb-3 pt-6 text-center">
                  <p className="text-sm text-stone-500 transition-colors duration-300 group-hover:text-rose-200">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-stone-900 transition-colors duration-300 group-hover:text-white">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 transition-colors duration-300 group-hover:text-rose-100">
                    {product.description}
                  </p>
                </div>
              </article>
            </motion.li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Next collection"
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