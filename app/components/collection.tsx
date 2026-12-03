"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const INITIAL_COUNT = 4;

const PRODUCTS = [
  {
    id: 1,
    name: "Glow Renew Serum",
    category: "Skincare",
    description:
      "A lightweight vitamin C serum that brightens dull skin and evens out tone.",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    category: "Makeup",
    description:
      "Rich, comfortable colour with a soft matte finish that lasts through the day.",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Daily Hydra Cream",
    category: "Skincare",
    description:
      "A soft, non-greasy moisturiser that keeps skin hydrated for up to 24 hours.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Soft Focus Powder",
    category: "Makeup",
    description:
      "A silky finishing powder that blurs shine and leaves a natural, smooth look.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Rose Body Oil",
    category: "Body care",
    description:
      "A fast-absorbing oil with a light rose scent that leaves skin soft and glowing.",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Gentle Foam Cleanser",
    category: "Skincare",
    description:
      "Removes makeup and dirt without stripping skin, suitable for everyday use.",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Nourish Night Mask",
    category: "Skincare",
    description:
      "An overnight mask that restores moisture so skin feels fresh by morning.",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Dew Drop Toner",
    category: "Skincare",
    description:
      "A calming alcohol-free toner that refreshes skin and preps it for serums.",
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=80",
  },
];

export default function FeaturedCollection() {
  const [showAll, setShowAll] = useState(false);

  const visibleProducts = showAll ? PRODUCTS : PRODUCTS.slice(0, INITIAL_COUNT);

  return (
    <section
      id="featured"
      className="mt-6 scroll-mt-20 sm:mt-8 md:mt-10 lg:mt-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading (Categories jaisa) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            Featured collection
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Our customer favourites
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            Hand-picked products our customers reach for again and again.
          </p>
        </div>

        {/* Arch cards */}
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <li key={product.id} className="flex">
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

                  {product.tag && (
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-rose-50 bg-rose-900 px-4 py-1 text-xs font-medium text-white transition-colors duration-300 group-hover:border-rose-900 group-hover:bg-white group-hover:text-rose-900">
                      {product.tag}
                    </span>
                  )}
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
            </li>
          ))}
        </ul>

        {/* More collection / Show less */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-900 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
          >
            {showAll ? "Show less" : "More collection"}
            {showAll ? (
              <FiChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FiChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}