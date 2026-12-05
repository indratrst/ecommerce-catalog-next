"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, X, ArrowRight, Loader2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { useDebounce } from "@/hooks/useDebounce";

export function Header() {
  const { cart, setIsCartOpen } = useCart();
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);
  const pathname = usePathname();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: searchResults, isLoading: isSearching } = useProducts(
    undefined, 
    debouncedSearch.length >= 2 ? debouncedSearch : undefined
  );

  const { data: categories } = useCategories();

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (isSearchVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchVisible]);

  // Lock scroll when search is open
  useEffect(() => {
    if (isSearchVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isSearchVisible]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchVisible(false);
    }
  };

  const filteredCategories = categories?.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  return (
    <>
      <div className="relative z-50 bg-[#5d25d4] px-4 py-2 text-center text-xs font-bold text-white">
        Discounts for new customers until next week!
      </div>
      <header
        className={`z-40 w-full ${
          isHomePage
            ? "absolute left-0 right-0 top-8 text-white"
            : "sticky top-0 border-b border-neutral-200 bg-white text-black"
        }`}
      >
        <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
          <div className="relative flex h-20 items-center justify-between">
            <div className="flex items-center gap-5">
              <button
                type="button"
                className="transition-opacity hover:opacity-70"
                aria-label={isMenuVisible ? "Close menu" : "Open menu"}
                aria-expanded={isMenuVisible}
                onClick={() => setIsMenuVisible((visible) => !visible)}
              >
                {isMenuVisible ? (
                  <X className="h-7 w-7" strokeWidth={1.8} />
                ) : (
                  <Menu className="h-7 w-7" strokeWidth={1.8} />
                )}
              </button>
            </div>

            <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-center text-[28px] font-black tracking-[-0.07em]">
              NIVEST<span className="align-top text-[10px]">®</span>
            </Link>

            <div className="flex items-center gap-5">
              <button
                onClick={() => setIsSearchVisible(true)}
                className="transition-opacity hover:opacity-70"
                aria-label="Open search"
              >
                <Search className="h-6 w-6" strokeWidth={1.8} />
              </button>
              <button
                className="relative transition-opacity hover:opacity-70"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open cart"
              >
                <ShoppingBag className="h-6 w-6" strokeWidth={1.8} />
                {itemCount > 0 && (
                  <span className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#c9ef38] text-[10px] font-black text-black">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          {isMenuVisible && (
            <nav
              aria-label="Main navigation"
              className={`absolute inset-x-0 top-full z-40 grid gap-x-8 gap-y-4 border-t px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12 ${
                isHomePage
                  ? "border-white/20 bg-black/90 text-white backdrop-blur-md"
                  : "border-neutral-200 bg-white text-black shadow-lg"
              }`}
            >
              <Link href="/products" onClick={() => setIsMenuVisible(false)} className="font-bold uppercase tracking-wide">
                Shop all
              </Link>
              <Link href="/#popular" onClick={() => setIsMenuVisible(false)} className="font-bold uppercase tracking-wide">
                Most popular
              </Link>
              <Link href="/#categories" onClick={() => setIsMenuVisible(false)} className="font-bold uppercase tracking-wide">
                Categories
              </Link>
              <Link href="/track" onClick={() => setIsMenuVisible(false)} className="font-bold uppercase tracking-wide">
                Track order
              </Link>
              {categories?.slice(0, 4).map((category) => (
                <Link
                  key={category.id ?? category.slug ?? category.name}
                  href={category.slug ? `/category/${category.slug}` : "/products"}
                  onClick={() => setIsMenuVisible(false)}
                  className="text-sm opacity-75 transition-opacity hover:opacity-100"
                >
                  {category.name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* SEARCH OVERLAY */}
      <div 
        className={`fixed inset-0 z-50 transition-all duration-500 ease-in-out ${
          isSearchVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsSearchVisible(false)}
        />
        
        {/* Search Panel */}
        <div 
          className={`absolute top-0 inset-x-0 transition-transform duration-500 ease-in-out ${
            isSearchVisible ? "translate-y-0" : "-translate-y-full"
          }`}
          style={{ 
            maxHeight: "80vh", 
            display: "flex", 
            flexDirection: "column",
            background: "var(--background)"
          }}
        >
          <div className="border-b" style={{ borderColor: "var(--surface-border)" }}>
            <div className="container mx-auto px-4 md:px-8 py-4 md:py-6 flex items-center gap-4">
              <Search className="h-6 w-6" style={{ color: "var(--muted)" }} />
              <form onSubmit={handleSearchSubmit} className="flex-1">
                <input 
                  ref={inputRef}
                  type="text"
                  placeholder="What are you looking for?"
                  className="w-full text-xl md:text-2xl font-medium outline-none bg-transparent"
                  style={{ color: "var(--foreground)" }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              {isSearching && searchQuery.length >= 2 && (
                <Loader2 className="h-5 w-5 animate-spin" style={{ color: "var(--muted)" }} />
              )}
              <button 
                onClick={() => setIsSearchVisible(false)}
                className="p-2 transition-colors hover:opacity-70"
                style={{ color: "var(--foreground)" }}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto" style={{ background: "var(--surface)" }}>
            <div className="container mx-auto px-4 md:px-8 py-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {/* Left Column: Suggestions */}
                <div className="md:col-span-4 lg:col-span-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-6" style={{ color: "var(--muted)" }}>
                    Suggestions
                  </h3>
                  <div className="space-y-4">
                    {filteredCategories && filteredCategories.length > 0 ? (
                      filteredCategories.map((cat) => (
                        <Link 
                          key={cat.id} 
                          href={`/products?category=${cat.slug}`}
                          onClick={() => setIsSearchVisible(false)}
                          className="block text-lg font-bold hover:translate-x-1 transition-transform uppercase tracking-tighter"
                          style={{ color: "var(--foreground)" }}
                        >
                          {cat.name}
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm italic" style={{ color: "var(--muted)" }}>No category matches</p>
                    )}
                    
                    {searchQuery.length >= 2 && (
                      <Link 
                        href={`/products?search=${encodeURIComponent(searchQuery)}`}
                        onClick={() => setIsSearchVisible(false)}
                        className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest mt-8 pt-6 border-t"
                        style={{ color: "var(--foreground)", borderColor: "var(--surface-border)" }}
                      >
                        See all results for &quot;{searchQuery}&quot; <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Right Column: Products */}
                <div className="md:col-span-8 lg:col-span-9">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-6" style={{ color: "var(--muted)" }}>
                    Products
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searchResults && searchResults.length > 0 ? (
                      searchResults.slice(0, 6).map((product) => (
                        <Link 
                          key={product.id}
                          href={`/product/${product.id}`}
                          onClick={() => setIsSearchVisible(false)}
                          className="flex items-center gap-4 group p-3 border transition-all shadow-sm"
                          style={{ 
                            background: "var(--card-bg)", 
                            borderColor: "var(--surface-border)" 
                          }}
                        >
                          <div className="h-20 w-16 shrink-0 relative overflow-hidden" style={{ background: "var(--surface)" }}>
                            {product.image ? (
                              <img 
                                src={product.image} 
                                alt={product.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px]" style={{ color: "var(--muted)" }}>IMG</div>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-tighter line-clamp-2 transition-colors" style={{ color: "var(--foreground)" }}>
                              {product.title}
                            </h4>
                            <p className="text-[10px] uppercase tracking-widest mt-1" style={{ color: "var(--muted)" }}>
                              {product.category.name}
                            </p>
                            <p className="text-xs font-bold mt-2" style={{ color: "var(--foreground)" }}>
                              Rp {product.price.toLocaleString("id-ID")}
                            </p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="col-span-full py-10 flex flex-col items-center justify-center text-center">
                        <p className="italic mb-4" style={{ color: "var(--muted)" }}>
                          {searchQuery.length < 2 
                            ? "Start typing to search products..." 
                            : `No products found for "${searchQuery}"`}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
