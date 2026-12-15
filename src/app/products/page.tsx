import { Suspense } from "react";
import Link from "next/link";
import { categoryApi } from "@/lib/api";
import { ProductListClient } from "@/components/products/ProductListClient";
import { CategoryToolbar } from "@/components/ui/categoryToolbar";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category: categorySlug, search } = await searchParams;

  // Selalu ambil semua kategori agar Collection Tabs di toolbar terisi lengkap
  const categories = await categoryApi.getAll();
  const activeCategory = categories.find((item) => item.slug === categorySlug);

  const primaryTitle = activeCategory ? activeCategory.name : "All";
  const mutedTitle = activeCategory ? "collection" : "products";

  const descriptionText = search
    ? `Menampilkan hasil pencarian untuk "${search}"${
        activeCategory ? ` dalam kategori ${activeCategory.name}` : ""
      }.`
    : (activeCategory &&
        "description" in activeCategory &&
        typeof activeCategory.description === "string" &&
        activeCategory.description.trim().length > 0 &&
        activeCategory.description) ||
      "Jelajahi seluruh katalog produk terkurasi dengan material pilihan, konstruksi presisi, dan kenyamanan untuk setiap aktivitas harian.";

  return (
    <div className="min-h-screen bg-white">
      {/* Page Head — Compact + Toolbar (Referensi Amble Framer) */}
      <header className="w-full border-b border-neutral-200/70 bg-linear-to-b from-[#F4F3EF] to-white pt-24 pb-6 sm:pt-32 sm:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium tracking-wide sm:mb-8 sm:text-sm"
          >
            <Link
              href="/"
              className="text-neutral-500 transition-colors hover:text-neutral-950"
            >
              Home
            </Link>
            <span aria-hidden="true" className="text-neutral-300">
              /
            </span>
            {activeCategory ? (
              <>
                <Link
                  href="/products"
                  className="text-neutral-500 transition-colors hover:text-neutral-950"
                >
                  Shop
                </Link>
                <span aria-hidden="true" className="text-neutral-300">
                  /
                </span>
                <span className="font-semibold text-neutral-950">
                  {activeCategory.name}
                </span>
              </>
            ) : (
              <span className="font-semibold text-neutral-950">Shop</span>
            )}
          </nav>

          {/* Head Row */}
          <div className="max-w-2xl">
            {/* Dual-Tone Heading (persis referensi: "All" + "products") */}
            <h1 className="flex flex-wrap uppercase items-baseline gap-x-3 text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              <span className="text-neutral-950">{primaryTitle}</span>
              <span className="font-semibold text-neutral-400">
                {mutedTitle}
              </span>
            </h1>

            {/* Intro / Search Context Paragraph */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-base">
              {descriptionText}
            </p>
          </div>

          {/* Collection Tabs + Filters & Sort Toolbar */}
          <Suspense
            fallback={
              <div className="mt-10 h-11 animate-pulse rounded-full bg-neutral-100" />
            }
          >
            <CategoryToolbar
              categories={categories}
              activeSlug={categorySlug}
            />
          </Suspense>
        </div>
      </header>

      {/* Product Grid Section */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
                <div
                  key={item}
                  className="aspect-4/5 animate-pulse rounded-2xl bg-neutral-100"
                />
              ))}
            </div>
          }
        >
          <ProductListClient
            initialCategory={categorySlug}
            initialSearch={search}
          />
        </Suspense>
      </main>
    </div>
  );
}
