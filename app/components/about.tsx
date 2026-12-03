import Image from "next/image";
import { FiDroplet, FiShield, FiAward, FiSun } from "react-icons/fi";

const VALUES = [
  {
    icon: FiDroplet,
    title: "Gentle ingredients",
    text: "Short ingredient lists with plant-based actives, free from harsh additives.",
  },
  {
    icon: FiShield,
    title: "Dermatologist tested",
    text: "Every formula is tested on a range of skin types before it reaches you.",
  },
  {
    icon: FiAward,
    title: "Small-batch quality",
    text: "Made in limited batches, so each product stays fresh and consistent.",
  },
  {
    icon: FiSun,
    title: "Made for daily use",
    text: "Light textures and easy routines that fit into a busy morning.",
  },
];

export default function About() {
  return (
    <section id="about" className="mt-6 sm:mt-8 md:mt-10 lg:mt-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* items-stretch: left aur right dono ki height barabar */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          {/* Left: images */}
          <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:min-h-[560px]">
            {/* Badi image: poori left column */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl bg-rose-100">
              <Image
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80"
                alt="Skincare products arranged on a bathroom shelf"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Chhoti image: badi image ka 1/3 width */}
            <div className="absolute bottom-4 right-4 aspect-square w-1/3 overflow-hidden rounded-2xl border-4 border-white bg-rose-100 shadow-sm sm:bottom-6 sm:right-6">
              <Image
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
                alt="Close-up of a cosmetic product being applied"
                fill
                sizes="(min-width: 1024px) 190px, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: text */}
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center rounded-full bg-rose-900 px-5 py-2 text-sm font-medium text-white">
              About us
            </span>

            <h2 className=" mt-4 font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
              Beauty that starts with how your skin feels.
            </h2>
            <p className="mt-2 max-w-lg text-base leading-relaxed text-stone-600">
              We started Aurelle to make cosmetics that are simple to use and
              kind to skin. Each product is developed with care, tested
              properly and made in small batches.
            </p>
              <p className=" max-w-lg text-base leading-relaxed text-stone-600">
             Each product is developed with care, tested
              properly and made in small batches.
            </p>

            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {VALUES.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-stone-900">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}