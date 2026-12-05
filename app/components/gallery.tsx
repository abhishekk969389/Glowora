"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiEye, FiX } from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaGalleryData } from "@/data/index";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const data: GloworaGalleryData = site.gallery;

  const selected =
    selectedIndex !== null && data ? data.images[selectedIndex] : null;

  // Esc, Left, Right keyboard navigation
  useEffect(() => {
    if (selectedIndex === null || !data) return;
    const total = data.images.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft")
        setSelectedIndex((i) => (i !== null ? (i - 1 + total) % total : null));
      if (e.key === "ArrowRight")
        setSelectedIndex((i) => (i !== null ? (i + 1) % total : null));
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, data]);

  if (!data) return null;

  const prevImage = () =>
    setSelectedIndex((i) =>
      i !== null ? (i - 1 + data.images.length) % data.images.length : null
    );
  const nextImage = () =>
    setSelectedIndex((i) =>
      i !== null ? (i + 1) % data.images.length : null
    );

  return (
    <section
      id="gallery"
      className="mt-8 scroll-mt-24 bg-rose-200 py-6 sm:mt-10 sm:py-8 md:mt-12 md:py-10 lg:mt-14 lg:scroll-mt-28 lg:py-12"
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

        {/* Mosaic grid */}
        <ul className="mt-8 grid grid-cols-2 auto-rows-[160px] gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[270px]">
          {data.images.map((img, idx) => (
            <motion.li
              key={img.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
              className={img.tall ? "row-span-2" : undefined}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`${data.viewLabelPrefix}: ${img.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover overlay */}
                <span className="absolute inset-0 bg-rose-900/0 transition-colors duration-300 group-hover:bg-rose-900/25" />

                {/* Eye icon (screenshot jaisa, top-right) */}
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-rose-900 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <FiEye className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label={data.closeLabel}
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6"
          >
            <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="relative h-[78vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="(min-width: 896px) 896px, 100vw"
              className="rounded-2xl object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6"
          >
            <FiChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}