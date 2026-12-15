"use client";

import { useProducts } from "@/hooks/useProducts";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { useSearchParams } from "next/navigation";
import { Product } from "@/types";
import { EditorialProductGrid } from "../home/EditorialProductGrid";

interface ProductListClientProps {
  initialData?: Product[];
  categorySlug?: string;
  initialCategory?: string;
  initialSearch?: string;
  variant?: "default" | "editorial";
  limit?: number;
}

export function ProductListClient({
  initialData,
  categorySlug,
  initialCategory,
  initialSearch,
  variant = "default",
  limit,
}: ProductListClientProps) {
  const searchParams = useSearchParams();

  // Priority: URL params > props
  const activeCategory =
    searchParams.get("category") || categorySlug || initialCategory;
  const activeSearch = searchParams.get("search") || initialSearch;

  const { data: products, isLoading, isError, error } = useProducts(
    activeCategory || undefined,
    activeSearch || undefined
  );

  // Fallback to initialData if query hasn't returned yet (for hydration)
  const rawProducts = products || initialData;
  const displayProducts =
    limit && rawProducts ? rawProducts.slice(0, limit) : rawProducts;

  if (isLoading && !displayProducts) {
    if (variant === "editorial") {
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-[460px] animate-pulse rounded-[20px] bg-[#ECEAE4]"
            />
          ))}
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-primary" />
      </div>
    );
  }

  if (isError && !displayProducts) {
    return (
      <div className="py-20 text-center text-red-500">
        <p role="alert">
          {error instanceof Error
            ? error.message
            : "Failed to load products. Please try again later."}
        </p>
      </div>
    );
  }

  if (!displayProducts || displayProducts.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center text-muted-foreground">
        <p className="mb-2 text-xl font-medium">No products found.</p>
        <p>
          Try adjusting your search or filters to find what you&apos;re looking
          for.
        </p>
      </div>
    );
  }

  if (variant === "editorial") {
    return <EditorialProductGrid products={displayProducts} />;
  }

  return <ProductGrid products={displayProducts} />;
}
