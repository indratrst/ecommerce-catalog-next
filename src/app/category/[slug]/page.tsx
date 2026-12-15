import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryApi } from "@/lib/api";
import { ProductListClient } from "@/components/products/ProductListClient";
import { CategoryToolbar } from "@/components/ui/categoryToolbar";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const categories = await categoryApi.getAll();
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryDescription =
    ("description" in category &&
      typeof category.description === "string" &&
      category.description.trim().length > 0 &&
      category.description) ||
    `Kurasi lengkap produk ${category.name} dengan material pilihan, konstruksi presisi, dan kenyamanan untuk aktivitas harian.`;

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
              {category.name}
            </span>
          </nav>

          {/* Head Row */}
          <div className="max-w-2xl">
            <h1 className="flex flex-wrap uppercase items-baseline gap-x-3 text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              <span className="text-neutral-950">{category.name}</span>
              <span className="font-semibold text-neutral-400">collection</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-base">
              {categoryDescription}
            </p>
          </div>

          {/* Collection Tabs + Filters & Sort Toolbar */}
          <Suspense
            fallback={
              <div className="mt-10 h-11 animate-pulse rounded-full bg-neutral-100" />
            }
          >
            <CategoryToolbar categories={categories} activeSlug={slug} />
          </Suspense>
        </div>
      </header>

      {/* Product Grid Section */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="aspect-4/5 animate-pulse rounded-2xl bg-neutral-100"
                />
              ))}
            </div>
          }
        >
          <ProductListClient categorySlug={slug} />
        </Suspense>
      </main>
    </div>
  );
}
