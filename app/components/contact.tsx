"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
  FiUser,
} from "react-icons/fi";

const CONTACT_INFO = [
  {
    icon: FiPhone,
    title: "Call us",
    text: "+1 000-000-000",
    href: "tel:+10000000000",
  },
  {
    icon: FiMail,
    title: "Email us",
    text: "hello@aurelle.com",
    href: "mailto:hello@aurelle.com",
  },
  {
    icon: FiMapPin,
    title: "Our location",
    text: "24 Rose Street, Springfield, IL 62704",
  },
];

const fieldClass =
  "w-full rounded-xl border border-rose-100 bg-white py-3 pl-11 pr-4 text-sm text-stone-900 placeholder:text-stone-500 focus:border-rose-900 focus:outline-none focus:ring-2 focus:ring-rose-900/20";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: yahan apni API / email service call lagao
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="mt-6 scroll-mt-20 sm:mt-8 md:mt-10 lg:mt-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Centered heading (Categories jaisa) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
            Get in touch
          </span>
          <h2 className=" font-serif text-3xl leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Don’t hesitate to contact us
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-stone-600">
            Have a question about a product or an order? We’re here to help.
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-5 lg:items-stretch lg:gap-8">
          {/* Left: image with accent block */}
          <div className="relative lg:col-span-2">
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-24 w-24 rounded-2xl bg-rose-900"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80"
                alt="Beauty advisor smiling while holding makeup"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: info cards + form */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <ul className="grid gap-3 sm:grid-cols-3">
              {CONTACT_INFO.map(({ icon: Icon, title, text, href }) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 block text-sm font-medium text-stone-900">
                      {title}
                    </span>
                    <span className="mt-1 block break-words text-sm leading-snug text-stone-600">
                      {text}
                    </span>
                  </>
                );

                return (
                  <li key={title} className="flex">
                    {href ? (
                      <a
                        href={href}
                        className="w-full rounded-2xl border border-rose-100 bg-white p-4 shadow-sm transition-colors hover:border-rose-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="w-full rounded-2xl border border-rose-100 bg-white p-4 shadow-sm">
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
                    Your name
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
                    placeholder="Your name"
                    autoComplete="name"
                    className={fieldClass}
                  />
                </div>

                <div className="relative">
                  <label htmlFor="contact-email" className="sr-only">
                    Your email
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
                    placeholder="Your email"
                    autoComplete="email"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="relative">
                <label htmlFor="contact-phone" className="sr-only">
                  Your phone
                </label>
                <FiPhone
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-900"
                  aria-hidden="true"
                />
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone"
                  autoComplete="tel"
                  className={fieldClass}
                />
              </div>

              <div className="relative">
                <label htmlFor="contact-message" className="sr-only">
                  Your message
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
                  placeholder="Your message"
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-900 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
                >
                  <FiSend className="h-4 w-4" aria-hidden="true" />
                  Send message
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm text-rose-900"
                >
                  {sent ? "Thanks, your message has been sent." : ""}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}