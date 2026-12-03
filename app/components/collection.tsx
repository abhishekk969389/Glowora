"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaFeaturedData } from "@/data/index";

type Product = GloworaFeaturedData["products"][0];

export default function FeaturedCollection() {
  const [showAll, setShowAll] = useState(false);
  const data: GloworaFeaturedData = site.featured;
  if (!data) return null;

  const visibleProducts: Product[] = showAll
    ? data.products
    : data.products.slice(0, data.initialCount);

  return (
    <section
      id="featured"
      className="mt-6 scroll-mt-24 sm:mt-8 md:mt-10 lg:mt-12 lg:scroll-mt-28"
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

        {/* Arch cards */}
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, idx) => (
            <motion.li
              key={product.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.08 }}
              className="flex"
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
            </motion.li>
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
            {showAll ? data.lessLabel : data.moreLabel}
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