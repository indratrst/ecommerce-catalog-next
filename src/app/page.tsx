import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductListClient } from "@/components/products/ProductListClient";
import { PopularCategoriesSection } from "@/components/home/PopularCategoriesSection";
import InteractiveClothingRack from "@/components/home/InteractiveClothingRack";

const marqueeItems = [
  "✓\u00A0\u00A0 Secure Checkout",
  "◎\u00A0\u00A0 Worldwide Support",
  "↶\u00A0\u00A0 Free Return",
  "✓\u00A0\u00A0 Secure Checkout",
  "◎\u00A0\u00A0 Worldwide Support",
];

const marqueeTrack = Array.from({ length: 4 }).flatMap(() => marqueeItems);

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[95vh] min-h-140 overflow-hidden bg-neutral-900">
        <div
          className="absolute inset-0 bg-cover bg-position-[center_35%]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552346154-21d32810aba3?q=88&w=2400&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/20 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-375 items-end px-5 pb-14 sm:px-8 md:pb-16 lg:px-6">
          <div className="max-w-120 text-white">
            <h1 className="text-[clamp(5.2rem,2vw,2.2rem)] font-black uppercase leading-[0.82] tracking-[-0.060em]">
              Performance
              <br />
              in every step
            </h1>
            <p className="mt-7 text-base font-medium text-white/75 md:text-lg">
              Form, function, and attitude on repeat.
            </p>
            <Link
              href="/products"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition-transform duration-300 hover:-translate-y-1"
            >
              Shop All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-black/10 bg-[#c9ef38] py-3 text-[12px] font-bold uppercase tracking-[0.12em]">
        <div className="marquee flex w-max">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex shrink-0 items-center gap-10 pr-10"
              aria-hidden={half === 1}
            >
              {marqueeTrack.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <PopularCategoriesSection />

      {/* <section id="categories" className="border-t border-[rgba(14,14,16,0.10)] bg-white">
        <HomeCategories />
      </section> */}

      {/* <section>
        <InteractiveClothingRack />
      </section> */}

      <section id="popular" className="bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto  px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">
                Our edit
              </p>
              <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.055em] text-neutral-950 sm:text-5xl">
                Most popular
              </h2>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950 transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              <span className="text-lg leading-none">↳</span> Shop popular
            </Link>
          </div>

          <ProductListClient variant="editorial" limit={4} />
        </div>
      </section>
    </div>
  );
}
