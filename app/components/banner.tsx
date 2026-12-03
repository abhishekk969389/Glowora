"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaBannerData } from "@/data/index";

export default function Hero() {
  const [active, setActive] = useState(0);
  const data: GloworaBannerData = site.banner;

  // Har 5 second me next image (reduced-motion wale users ke liye auto-change band)
  useEffect(() => {
    if (!data || data.slides.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const timer = setInterval(() => {
      setActive((i) => (i + 1) % data.slides.length);
    }, data.intervalMs);

    return () => clearInterval(timer);
  }, [active, data]);

  if (!data) return null;

  return (
    <section
      id="home"
      // Height = screen height minus navbar (h-16 / lg:h-20), taaki content
      // screen ke bilkul beech me dikhe. Chhoti screen pe minimum height lagti hai.
      className="relative isolate flex min-h-[max(520px,calc(100svh-4rem))] scroll-mt-24 items-center overflow-hidden bg-rose-950 lg:min-h-[max(560px,calc(100svh-5rem))] lg:scroll-mt-28"
    >
      {/* Background slides (crossfade) */}
      {data.slides.map((slide, i) => (
        <Image
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`-z-20 object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Dark rose overlay taaki text saaf dikhe */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-rose-950/70 via-rose-950/70 to-rose-950/80"
      />

      {/* Content: dono taraf barabar padding, to beech me rehta hai */}
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 lg:px-10 xl:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-serif text-4xl leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {data.titlePrefix}{" "}
            <span className="italic text-rose-300">{data.titleHighlight}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mt-6 max-w-xl text-base leading-relaxed text-rose-50/90 sm:text-lg"
          >
            {data.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Link
              href={data.primaryBtn.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-900 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {data.primaryBtn.label}
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={data.secondaryBtn.href}
              className="inline-flex items-center justify-center rounded-full border border-white/70 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {data.secondaryBtn.label}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2">
        {data.slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${data.slideDotLabelPrefix} ${i + 1}`}
            aria-current={i === active}
            className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              i === active ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}