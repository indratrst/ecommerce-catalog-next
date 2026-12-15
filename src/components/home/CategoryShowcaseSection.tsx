"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export interface Category {
  id?: string;
  name: string;
  slug?: string;
  description?: string | null;
  image_url?: string | null;
  image?: string | null;
}

const categoryImageFallbacks = [
  "https://images.unsplash.com/photo-1516826957135-700ede19c6ce?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1400&auto=format&fit=crop",
];

function getCategoryDescription(category: Category) {
  if (category.description?.trim()) return category.description;
  return `Temukan pilihan ${category.name.toLowerCase()} kurasi terbaik yang dirancang untuk gaya dan performa sehari-hari.`;
}

function getCategoryImage(category: Category, index: number) {
  return category.image_url || category.image || categoryImageFallbacks[index % categoryImageFallbacks.length];
}

export function CategoryShowcaseSection({ categories }: { categories: Category[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!categories.length) {
    return <p className="py-10 text-center text-[#52525B]">Belum ada kategori.</p>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-8 md:mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#52525B]">
          Shop by Category
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
          Explore Collections
        </h2>
      </div>

      <div className="rounded-3xl bg-[#F3F2EE] p-3">
        <div className="flex flex-col gap-3 md:h-155 md:flex-row">
          {categories.map((category, index) => {
            const isActive = index === activeIndex;
            const imageSrc = getCategoryImage(category, index);
            const indexLabel = String(index + 1).padStart(2, "0");
            const href = category.slug ? `/category/${category.slug}` : "/products";

            return (
              <Link
                key={category.id ?? category.slug ?? category.name}
                href={href}
                className="group relative block min-w-0 overflow-hidden rounded-[18px] outline-none transition-[flex-grow,height] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F2EE]"
                style={{ flexGrow: isActive ? 3.5 : 1, flexBasis: 0 }}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                aria-label={`Buka kategori ${category.name}`}
              >
                <div className={`relative w-full transition-[height] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] ${isActive ? "h-105 md:h-full" : "h-27.5 md:h-full"}`}>
                  <Image
                    src={imageSrc}
                    alt={category.name}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.04)_34%,rgba(0,0,0,0.10)_52%,rgba(0,0,0,0.58)_100%)]" />

                  <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
                    <span className="text-[10px] font-semibold uppercase leading-none tracking-widest text-white sm:text-[11px]">
                      {indexLabel} / {category.name}
                    </span>
                    <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border border-white/65 text-white transition-all duration-300 group-hover:bg-white/20 group-hover:-rotate-45">
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 md:p-7">
                    <h3 className="max-w-147.5 text-[34px] font-semibold leading-[1.01] tracking-[-0.055em] text-white sm:text-[42px] md:text-[46px]">
                      {category.name}
                    </h3>

                    <div
                      className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] ${
                        isActive ? "mt-3 max-h-56 opacity-100 md:mt-4" : "max-h-0 opacity-0 md:max-h-56 md:opacity-0 md:group-hover:opacity-100"
                      }`}
                    >
                      <p className="max-w-110 text-sm leading-[1.55] text-white/88 md:text-[14px]">
                        {getCategoryDescription(category)}
                      </p>
                      <span className="mt-6 inline-flex min-h-11 items-center gap-6 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#161616]">
                        Jelajahi Koleksi
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
