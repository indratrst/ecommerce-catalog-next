"use client";

import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { Product } from "@/types";

interface EditorialProductGridProps {
  products: Product[];
}

function formatRupiah(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function EditorialProductGrid({ products }: EditorialProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.slice(0).map((product, index) => {
        const indexTag = String(index + 1).padStart(2, "0");

        const imageUrl =
          product.image ||
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop";

        const hasDiscount =
          typeof product.originalPrice === "number" &&
          product.originalPrice > product.price;

        const discountPercent = hasDiscount
          ? Math.round(
              ((product.originalPrice! - product.price) /
                product.originalPrice!) *
                100
            )
          : 0;

        // const categoryLabel = product.category?.name || "Featured";

        return (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="group relative isolate flex h-[460px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#18181B] p-6 text-white outline-none transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/15"
          >
            {/* Background Image dengan Slow Zoom */}
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              style={{ backgroundImage: `url('${imageUrl}')` }}
            />

            {/* Cinematic Warm-Dark Gradient Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,15,15,0.22) 0%, rgba(15,15,15,0.05) 38%, rgba(15,15,15,0.68) 72%, rgba(15,15,15,0.92) 100%)",
              }}
            />

            {/* Top Row: Index / Category + Discount / Arrow Badge */}
            <div className="absolute left-5 right-5 top-5 z-[3] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {/* <span className="rounded-full bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                  {indexTag} / {categoryLabel}
                </span> */}

                {hasDiscount && (
                  <span className="rounded-full bg-[#ff2200] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    -{discountPercent}%
                  </span>
                )}
              </div>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-neutral-950">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Bottom Content: Price, Title & Expandable Description on Hover */}
            <div className="relative z-3 flex flex-col">
              {/* Harga & Harga Coret (jika ada originalPrice) */}
              <div className="mb-1.5 flex items-baseline gap-2">
                <span className="text-sm font-bold tracking-wide text-white">
                  {formatRupiah(product.price)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-white/55 line-through">
                    {formatRupiah(product.originalPrice!)}
                  </span>
                )}
              </div>

              {/* Nama Produk (product.title) */}
              <h3 className="line-clamp-2 text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                {product.title}
              </h3>

              {/* Expandable Drawer saat Card di-Hover */}
              <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:mt-3 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                <div className="overflow-hidden">
                  <p className="line-clamp-2 border-t border-white/15 pt-3 text-xs leading-relaxed text-white/80">
                    {product.description}
                  </p>

                  {/* <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      Lihat Detail
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>

                    {product.ratingCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/75">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {product.ratingRate.toFixed(1)} ({product.ratingCount})
                      </span>
                    )}
                  </div> */}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
