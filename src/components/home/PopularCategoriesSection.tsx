"use client";

import { HomeCategories } from "./HomeCategories";

export function PopularCategoriesSection() {
  return (
    <section
      id="popular-categories"
      className="w-full bg-[#0B0B0B] py-20 text-white sm:py-28"
    >
      {/* Centered Editorial Header */}
      <div className="mx-auto max-w-3xl px-5 pb-12 text-center sm:px-8 sm:pb-16">
        <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-white/60">
          POPULAR CATEGORIES
        </p>

        <h2 className="mt-4 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          Curated for Everyday.
          <br />
          Built to Last.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          Eksplorasi kategori paling diminati dengan karakter material yang kuat
          dan fungsionalitas untuk setiap aktivitas.
        </p>
      </div>

      {/* Feature Ribbon Cards dari HomeCategories */}
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
        <HomeCategories />
      </div>
    </section>
  );
}
