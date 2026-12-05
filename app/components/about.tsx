"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/data/index";
import type { GloworaAboutData } from "@/data/index";
import { getIcon } from "@/app/components/ui/icons";

export default function About() {
  const data: GloworaAboutData = site.about;
  if (!data) return null;
  return (
    <section id="about" className="mt-8 scroll-mt-24 sm:mt-10 md:mt-12 lg:mt-14 lg:scroll-mt-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* items-stretch: left aur right dono ki height barabar */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          {/* Left: images */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:min-h-[560px]"
          >
            {/* Badi image: poori left column */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl bg-rose-100">
              <Image
                src={data.mainImage.src}
                alt={data.mainImage.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Chhoti image: badi image ka 1/3 width */}
            <div className="absolute bottom-4 right-4 aspect-square w-1/3 overflow-hidden rounded-2xl border-4 border-white bg-rose-100 shadow-sm sm:bottom-6 sm:right-6">
              <Image
                src={data.secondaryImage.src}
                alt={data.secondaryImage.alt}
                fill
                sizes="(min-width: 1024px) 190px, 33vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right: text */}
          <div className="flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white"
            >
              {data.badge}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className=" mt-4 font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
            >
              {data.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-2 max-w-lg text-base leading-relaxed text-stone-600"
            >
              {data.description}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className=" max-w-lg text-base leading-relaxed text-stone-600"
            >
              {data.secondaryDescription}
            </motion.p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {data.values.map((item, idx) => {
                const Icon = getIcon(item.icon);
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.1 * idx }}
                    className="group flex gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-rose-50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-800 transition-colors duration-300 group-hover:bg-rose-900 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-stone-900 transition-colors duration-300 group-hover:text-rose-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        {item.text}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}