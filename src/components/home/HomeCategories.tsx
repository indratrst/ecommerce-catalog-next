"use client";

import Link from "next/link";
import { useCategories } from "@/hooks/useCategories";

const categoryImageFallbacks = [
  "https://images.unsplash.com/photo-1516826957135-700ede19c6ce?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=800&auto=format&fit=crop",
];

export function HomeCategories() {
  const { data: categories, isLoading, isError, error } = useCategories();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {categoryImageFallbacks.map((image) => (
          <div
            key={image}
            className="h-[420px] animate-pulse bg-neutral-100"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="py-10 text-center text-red-600">
        {error instanceof Error ? error.message : "Kategori gagal dimuat dari server."}
      </p>
    );
  }

  if (!categories?.length) {
    return <p className="py-10 text-center text-slate-500">Belum ada kategori.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {categories.slice(0, 3).map((category, index) => (
        <Link
          key={category.id ?? category.slug ?? category.name}
          href={category.slug ? `/category/${category.slug}` : "/products"}
          className="group relative h-[420px] overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: `url('${category.image || categoryImageFallbacks[index % categoryImageFallbacks.length]}')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 z-10 p-7 text-white">
            <h3 className="text-3xl font-black uppercase tracking-[-0.04em]">
              {category.name}
            </h3>
            <span className="mt-3 inline-block border-b border-white pb-1 text-sm font-bold">Explore collection</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
