"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FiEye, FiX } from "react-icons/fi";

const unsplash = (id, w) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Order important hai: tall, small, small, tall, small, small
// tall = 2 row ki image (screenshot jaisa layout)
const IMAGES = [
  {
    id: "photo-1556228720-195a672e8a03",
    alt: "Skincare bottles on a shelf",
    tall: true,
  },
  {
    id: "photo-1596462502278-27bfdc403348",
    alt: "Makeup brushes and lipstick on a pink surface",
  },
  {
    id: "photo-1620916566398-39f1143ab7be",
    alt: "Face serum bottle with dropper",
  },
  {
    id: "photo-1522335789203-aabd1fc54bc9",
    alt: "Cosmetic products laid out together",
    tall: true,
  },
  {
    id: "photo-1608248543803-ba4f8c70ae0b",
    alt: "Body oil bottle with soft lighting",
  },
  {
    id: "photo-1571781926291-c477ebfd024b",
    alt: "Skincare products arranged on a counter",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  // Esc dabane par lightbox band ho jaye
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="mt-6 scroll-mt-20 bg-rose-200 py-6 sm:mt-8 sm:py-8 md:mt-10 md:py-10 lg:mt-12 lg:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading (Categories jaisa) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            Gallery
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            A closer look at our products
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            Textures, shades and everyday moments from the Aurelle studio.
          </p>
        </div>

        {/* Mosaic grid */}
        <ul className="mt-8 grid grid-cols-2 auto-rows-[160px] gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[270px]">
          {IMAGES.map((img) => (
            <li
              key={img.id}
              className={img.tall ? "row-span-2" : undefined}
            >
              <button
                type="button"
                onClick={() => setSelected(img)}
                aria-label={`View larger: ${img.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
              >
                <Image
                  src={unsplash(img.id, 800)}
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
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/85 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close image"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose-900 transition-colors hover:bg-rose-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="relative h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={unsplash(selected.id, 1400)}
              alt={selected.alt}
              fill
              sizes="(min-width: 896px) 896px, 100vw"
              className="rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}