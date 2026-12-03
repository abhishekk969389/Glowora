"use client";

import { useState } from "react";
import Image from "next/image";
import { FaQuoteLeft, FaQuoteRight, FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiPhoneCall } from "react-icons/fi";

const REVIEWS = [
  {
    name: "Riya Sharma",
    role: "Skincare customer",
    text: "I have sensitive skin and most products irritate it, but the Glow Renew Serum has been gentle and effective. My skin looks brighter and feels calmer after just a few weeks.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Ananya Verma",
    role: "Makeup customer",
    text: "The lipstick shades are beautiful and they stay put all day without drying my lips. I also love the packaging, it looks lovely on my vanity.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Meera Kapoor",
    role: "Body care customer",
    text: "The rose body oil smells wonderful and absorbs quickly. Delivery was fast and the team answered all my questions about ingredients patiently.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full bg-rose-900 text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900";

  return (
    <section
      id="testimonials"
      className="mt-6 scroll-mt-20 sm:mt-8 md:mt-10 lg:mt-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading (Categories jaisa) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            Testimonials
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            What our customers say
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            Hear from people who have made Aurelle part of their daily routine.
          </p>
        </div>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left: photo collage + call pill */}
          <div className="flex flex-col items-center gap-8 lg:items-start">
            <div className="relative h-64 w-full max-w-md sm:h-72">
              <div className="absolute left-0 top-0 w-[58%] -rotate-6 bg-white p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-100">
                  <Image
                    src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
                    alt="Makeup brushes and lipstick"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] rotate-6 bg-white p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-100">
                  <Image
                    src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
                    alt="Skincare bottles on a shelf"
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <a
              href="tel:+10000000000"
              className="inline-flex items-stretch overflow-hidden rounded-full border border-rose-300 bg-white transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
            >
              <span className="flex w-14 items-center justify-center bg-rose-900 text-white">
                <FiPhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col justify-center px-5 py-2">
                <span className="text-xs text-stone-600">Call us now</span>
                <span className="text-lg font-medium text-rose-900">
                  +1 000-000-000
                </span>
              </span>
            </a>
          </div>

          {/* Right: review card */}
          <div>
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
                className="rounded-3xl border-b-4 border-rose-900 bg-rose-50 px-6 pb-8 pt-20 text-center shadow-sm sm:px-10"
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
                aria-label="Previous review"
                className={arrowClass}
              >
                <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.name}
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
                aria-label="Next review"
                className={arrowClass}
              >
                <FiChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}