import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductListClient } from "@/components/products/ProductListClient";
import { HomeCategories } from "@/components/home/HomeCategories";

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
      <section className="relative h-[100vh] min-h-140 overflow-hidden bg-neutral-900">
        <div
          className="absolute inset-0 bg-cover bg-position-[center_35%]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552346154-21d32810aba3?q=88&w=2400&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/20 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-375 items-end px-5 pb-14 sm:px-8 md:pb-16 lg:px-12">
          <div className="max-w-140 text-white">
            <h1 className="text-[clamp(3.2rem,7vw,7.2rem)] font-black uppercase leading-[0.82] tracking-[-0.075em]">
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

       <section id="categories" className="border-t border-neutral-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
          <div className="mb-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">Explore</p>
            <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.055em] sm:text-5xl">Shop by category</h2>
          </div>
          <HomeCategories />
        </div>
      </section>

      <section id="popular" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
          <div className="mb-9 flex items-end justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">Our edit</p>
              <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.055em] sm:text-5xl">
                Most popular
              </h2>
              <Link href="/products" className="mt-4 inline-flex items-center gap-2 text-sm font-bold">
                <span className="text-xl">↳</span> Shop popular
              </Link>
            </div>
          </div>
          <ProductListClient />
        </div>
      </section>


     
    </div>
  );
}
