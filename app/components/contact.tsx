"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiSend,
  FiUser,
} from "react-icons/fi";
import { site } from "@/data/index";
import type { GloworaContactData } from "@/data/index";
import { getIcon } from "@/app/components/ui/icons";

const fieldClass =
  "w-full rounded-xl border border-rose-100 bg-white py-3 pl-11 pr-4 text-sm text-stone-900 placeholder:text-stone-500 focus:border-rose-900 focus:outline-none focus:ring-2 focus:ring-rose-900/20";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const data: GloworaContactData = site.contact;
  if (!data) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: yahan apni API / email service call lagao
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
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

        <div className="mt-8 grid gap-10 lg:grid-cols-5 lg:items-stretch lg:gap-8">
          {/* Left: image with accent block */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative lg:col-span-2"
          >
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-24 w-24 rounded-2xl bg-rose-900"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <Image
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right: info cards + form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-3"
          >
            <ul className="grid gap-3 sm:grid-cols-3">
              {data.info.map((item) => {
                const Icon = getIcon(item.icon);
                const content = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-900 transition-colors duration-300 group-hover:bg-white group-hover:text-rose-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 block text-sm font-medium text-stone-900 transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </span>
                    <span className="mt-1 block break-words text-sm leading-snug text-stone-600 transition-colors duration-300 group-hover:text-rose-100">
                      {item.text}
                    </span>
                  </>
                );

                return (
                  <li key={item.id} className="flex">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="group w-full rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition-colors duration-300 hover:border-rose-900 hover:bg-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group w-full rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition-colors duration-300 hover:border-rose-900 hover:bg-rose-900">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-4 rounded-3xl border border-rose-100 bg-rose-50/50 p-5 sm:p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <label htmlFor="contact-name" className="sr-only">
                    {data.form.nameLabel}
                  </label>
                  <FiUser
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-900"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={data.form.namePlaceholder}
                    autoComplete="name"
                    className={fieldClass}
                  />
                </div>

                <div className="relative">
                  <label htmlFor="contact-email" className="sr-only">
                    {data.form.emailLabel}
                  </label>
                  <FiMail
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-900"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={data.form.emailPlaceholder}
                    autoComplete="email"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="relative">
                <label htmlFor="contact-phone" className="sr-only">
                  {data.form.phoneLabel}
                </label>
                <FiPhone
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-900"
                  aria-hidden="true"
                />
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder={data.form.phonePlaceholder}
                  autoComplete="tel"
                  className={fieldClass}
                />
              </div>

              <div className="relative">
                <label htmlFor="contact-message" className="sr-only">
                  {data.form.messageLabel}
                </label>
                <FiMessageSquare
                  className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-rose-900"
                  aria-hidden="true"
                />
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder={data.form.messagePlaceholder}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-900 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
                >
                  <FiSend className="h-4 w-4" aria-hidden="true" />
                  {data.form.submitLabel}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm text-rose-900"
                >
                  {sent ? data.form.successMessage : ""}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}