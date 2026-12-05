"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaQuoteRight, FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaTestimonialData } from "@/data/index";
import { getIcon } from "@/app/components/ui/icons";

type Review = GloworaTestimonialData["reviews"][0];

const CallIcon = getIcon(site.testimonial.callCta.icon);

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const data: GloworaTestimonialData = site.testimonial;
  if (!data || data.reviews.length === 0) return null;

  const review: Review = data.reviews[index];

  const prev = () =>
    setIndex((i) => (i - 1 + data.reviews.length) % data.reviews.length);
  const next = () => setIndex((i) => (i + 1) % data.reviews.length);

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full bg-rose-900 text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900";

  return (
    <section
      id="testimonials"
      className="mt-8 scroll-mt-20 sm:mt-10 md:mt-12 lg:mt-14"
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

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left: photo collage + call pill */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center gap-8 lg:items-start"
          >
            <div className="relative h-64 w-full max-w-md sm:h-72">
              <div className="absolute left-0 top-0 w-[58%] -rotate-6 bg-white p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-100">
                  <Image
                    src={data.collageImages[0].src}
                    alt={data.collageImages[0].alt}
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] rotate-6 bg-white p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-100">
                  <Image
                    src={data.collageImages[1].src}
                    alt={data.collageImages[1].alt}
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <a
              href={data.callCta.href}
              className="group inline-flex items-stretch overflow-hidden rounded-full border border-rose-300 bg-white transition-colors duration-300 hover:border-rose-900 hover:bg-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
            >
              <span className="flex w-14 items-center justify-center bg-rose-900 text-white transition-colors duration-300 group-hover:bg-rose-950">
                <CallIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col justify-center px-5 py-2">
                <span className="text-xs text-stone-600 transition-colors duration-300 group-hover:text-rose-100">{data.callCta.label}</span>
                <span className="text-lg font-medium text-rose-900 transition-colors duration-300 group-hover:text-white">
                  {data.callCta.number}
                </span>
              </span>
            </a>
          </motion.div>

          {/* Right: review card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="relative mt-14">
              {/* Avatar */}
              <div className="absolute -top-14 left-1/2 z-10 h-28 w-28 -translate-x-1/2 overflow-hidden rounded-full border-4 border-rose-900 bg-rose-100">
                <Image
                  key={review.image}
                  src={review.image}
                  alt={review.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div
                className="rounded-3xl border-b-4 border-rose-900 bg-rose-50 px-6 pb-8 pt-20 text-center shadow-sm transition-all duration-300 hover:bg-rose-100/70 hover:shadow-md sm:px-10"
                aria-live="polite"
              >
                {/* Quote marks + stars */}
                <div className="flex items-center gap-3 text-rose-900">
                  <FaQuoteLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="h-px flex-1 bg-rose-300" />
                  <span
                    className="flex gap-1"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((s) => (
                      <FaStar key={s} className="h-4 w-4" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="h-px flex-1 bg-rose-300" />
                  <FaQuoteRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </div>

                <p className="mt-6 text-base leading-relaxed text-stone-700">
                  {review.text}
                </p>

                <h3 className="mt-5 font-serif text-xl text-rose-900">
                  {review.name}
                </h3>
                <p className="text-sm text-stone-600">{review.role}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label={data.prevLabel}
                className={arrowClass}
              >
                <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                {data.reviews.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === index}
                    className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900 ${
                      i === index ? "w-6 bg-rose-900" : "w-2.5 bg-rose-200"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label={data.nextLabel}
                className={arrowClass}
              >
                <FiChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}