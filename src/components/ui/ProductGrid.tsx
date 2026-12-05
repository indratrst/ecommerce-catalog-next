"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Product } from "@/types";

const sortOptions = [
  { value: "default", label: "Popular " },
  { value: "name-asc", label: "Name A-Z" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ProductGrid({ products }: { products: Product[] }) {
  const [sortOption, setSortOption] = useState("default");

  const sortedProducts = useMemo(() => {
    const items = [...products];

    switch (sortOption) {
      case "name-asc":
        return items.sort((a, b) => a.title.localeCompare(b.title));
      case "price-asc":
        return items.sort((a, b) => a.price - b.price);
      case "price-desc":
        return items.sort((a, b) => b.price - a.price);
      default:
        return items;
    }
  }, [sortOption, products]);

  return (
    <>
      <div className="mb-8 flex justify-end">
        <div className="flex items-center gap-3">
          <p className="hidden text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 sm:block">
            Sort
          </p>
          <div>
            <label htmlFor="sort" className="sr-only">
              Sort Product
            </label>
            <select
              id="sort"
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value)}
              className="border border-neutral-300 bg-white px-4 py-2.5 text-sm font-bold text-black outline-none focus:border-black"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
