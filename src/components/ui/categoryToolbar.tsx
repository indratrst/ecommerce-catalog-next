"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
}

interface CategoryToolbarProps {
  categories: CategoryItem[];
  activeSlug?: string;
}

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

export function CategoryToolbar({
  categories,
  activeSlug,
}: CategoryToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const currentSort = searchParams.get("sort") || "featured";
  const currentSearch = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(currentSearch);

  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === currentSort)?.label || "Featured";

  const updateQueryParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "featured") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateQueryParam("search", searchInput.trim() || null);
  };

  return (
    <div className="mt-8 border-t border-neutral-200/80 pt-5 sm:mt-10 sm:pt-6">
      {/* Toolbar Row */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Collection Tabs (Scrollable tanpa scrollbar) */}
        <nav
          aria-label="Collection Tabs"
          className="-mx-4 flex items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          <Link
            href="/products"
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
              !activeSlug
                ? "bg-neutral-950 text-white"
                : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-950"
            }`}
          >
            All
          </Link>

          {categories.map((cat) => {
            const isCurrent = cat.slug === activeSlug;
            return (
              <Link
                key={cat.id ?? cat.slug}
                href={`/category/${cat.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  isCurrent
                    ? "bg-neutral-950 text-white"
                    : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-950"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Tools: Filters Button + Sort Dropdown */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto">
          {/* Filters Button */}
          <button
            type="button"
            onClick={() => setIsFilterOpen((prev) => !prev)}
            aria-expanded={isFilterOpen}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all sm:text-sm ${
              isFilterOpen || currentSearch
                ? "border-neutral-950 bg-neutral-950 text-white"
                : "border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
            {currentSearch && (
              <span className="ml-0.5 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                1
              </span>
            )}
          </button>

          {/* Sort Button & Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isSortOpen}
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-xs transition-colors hover:border-neutral-400 sm:text-sm"
            >
              <span className="font-medium text-neutral-400">Sort</span>
              <span className="font-semibold text-neutral-950">
                {activeSortLabel}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-neutral-500 transition-transform duration-200 ${
                  isSortOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isSortOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setIsSortOpen(false)}
                />
                <ul
                  role="listbox"
                  className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl shadow-black/5"
                >
                  {SORT_OPTIONS.map((option) => {
                    const isSelected = option.value === currentSort;
                    return (
                      <li key={option.value}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            updateQueryParam("sort", option.value);
                            setIsSortOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                            isSelected
                              ? "bg-neutral-950 font-semibold text-white"
                              : "text-neutral-700 hover:bg-neutral-100"
                          }`}
                        >
                          {option.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Filter Drawer (Search dalam kategori) */}
      {isFilterOpen && (
        <form
          onSubmit={handleSearchSubmit}
          className="mt-4 flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Cari nama produk di kategori ini..."
            className="h-10 flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950 focus:bg-white"
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="h-10 rounded-xl bg-neutral-950 px-5 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:text-sm"
            >
              Terapkan
            </button>
            {currentSearch && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  updateQueryParam("search", null);
                }}
                className="inline-flex h-10 items-center gap-1 rounded-xl border border-neutral-200 px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-100 sm:text-sm"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
