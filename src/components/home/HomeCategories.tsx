"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";

const categoryImageFallbacks = [
  "https://images.unsplash.com/photo-1516826957135-700ede19c6ce?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=800&auto=format&fit=crop",
];

export function HomeCategories() {
  const { data: categories, isLoading, isError, error } = useCategories();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (isLoading) {
    return (
      <div className="w-full overflow-hidden rounded-[24px] bg-[#F3F2EE] p-[11px]">
        <div className="flex flex-col items-stretch gap-[12px] lg:h-[540px] lg:flex-row">
          {categoryImageFallbacks.map((image, idx) => (
            <div
              key={image}
              className={`min-h-[240px] animate-pulse rounded-[16px] bg-neutral-200/80 lg:min-h-0 ${
                idx === 0 ? "lg:flex-[2.4]" : "lg:flex-[1]"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="py-10 text-center text-red-600">
        {error instanceof Error
          ? error.message
          : "Kategori gagal dimuat dari server."}
      </p>
    );
  }

  if (!categories?.length) {
    return (
      <p className="py-10 text-center text-slate-500">Belum ada kategori.</p>
    );
  }

  const visibleCategories = categories.slice(0, 5);

  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-[24px] bg-[#F3F2EE] p-[11px]">
      <div className="flex w-full min-w-0 flex-col items-stretch gap-[12px] lg:h-[540px] lg:flex-row">
        {visibleCategories.map((category, index) => {
          const isActive = activeIndex === index;
          const indexLabel = String(index + 1).padStart(2, "0");
          const imageUrl =
            category.image ||
            categoryImageFallbacks[index % categoryImageFallbacks.length];

          return (
            <Link
              key={category.id ?? category.slug ?? category.name}
              href={category.slug ? `/category/${category.slug}` : "/products"}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className={`group relative isolate min-w-0 overflow-hidden rounded-[16px] outline-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "min-h-[360px] lg:min-h-0 lg:flex-[2.4]"
                  : "min-h-[220px] lg:min-h-0 lg:flex-[1]"
              }`}
            >
              {/* .frc-image */}
              <div
                className="pointer-events-none absolute inset-0 select-none bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url('${imageUrl}')`,
                }}
              />

              {/* .frc-card::after (Gradient Overlay) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.27) 0%, rgba(0,0,0,0.02) 36%, rgba(0,0,0,0.10) 55%, rgba(0,0,0,0.74) 100%)",
                }}
              />

              {/* .frc-top */}
              <div className="absolute left-[23px] right-[23px] top-[23px] z-[3] flex items-center justify-between gap-[10px]">
                <span className="whitespace-nowrap text-[10px] font-semibold uppercase leading-[1.3] tracking-[0.1em] text-white">
                  {indexLabel} / {category.name}
                </span>

                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-white/45 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-neutral-950">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* .frc-bottom */}
              <div className="pointer-events-none absolute bottom-[26px] left-[25px] right-[25px] z-[3] text-white">
                <h3 className="text-2xl font-black uppercase tracking-[-0.03em] lg:text-3xl">
                  {category.name}
                </h3>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    isActive
                      ? "mt-3 max-h-20 translate-y-0 opacity-100"
                      : "mt-2 max-h-20 opacity-100 lg:mt-0 lg:max-h-0 lg:translate-y-2 lg:opacity-0"
                  }`}
                >
                  <span className="inline-block border-b border-white pb-1 text-sm font-bold">
                    Explore collection
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
