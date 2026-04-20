"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import {
  PackageOpen,
  Loader2,
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react";


type SortOption = "newest" | "price_asc" | "price_desc" | "featured";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
          <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);

  // Filters
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortOption>("newest");

  // Sidebar toggle (mobile)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Collapsible sections
  const [catOpen, setCatOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [stockOpen, setStockOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);

  // Fetch categories
  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data.data || []))
      .catch(() => {});
  }, []);

  // Fetch all products
  useEffect(() => {
    setIsLoading(true);
    api
      .get("/products?limit=200")
      .then((res) => setAllProducts(res.data.data || []))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  // Apply filters + sort client-side
  const applyFilters = useCallback(() => {
    let filtered = [...allProducts];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p: any) =>
          p.name?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q)
      );
    }

    // Categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p: any) =>
        selectedCategories.includes(p.category_id || p.category?.id)
      );
    }

    // Price range
    if (priceMin) {
      filtered = filtered.filter(
        (p: any) => parseFloat(p.price) >= parseFloat(priceMin)
      );
    }
    if (priceMax) {
      filtered = filtered.filter(
        (p: any) => parseFloat(p.price) <= parseFloat(priceMax)
      );
    }

    // In stock
    if (inStockOnly) {
      filtered = filtered.filter(
        (p: any) => p.stock_quantity === undefined || p.stock_quantity > 0
      );
    }

    // Sort
    switch (sort) {
      case "price_asc":
        filtered.sort(
          (a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)
        );
        break;
      case "price_desc":
        filtered.sort(
          (a: any, b: any) => parseFloat(b.price) - parseFloat(a.price)
        );
        break;
      case "featured":
        filtered.sort((a: any, b: any) =>
          a.is_featured === b.is_featured ? 0 : a.is_featured ? -1 : 1
        );
        break;
      case "newest":
      default:
        filtered.sort(
          (a: any, b: any) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
    }

    setProducts(filtered);
  }, [
    allProducts,
    search,
    selectedCategories,
    priceMin,
    priceMax,
    inStockOnly,
    minRating,
    sort,
  ]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Debounced search
  const [searchInput, setSearchInput] = useState(initialSearch);
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setSelectedCategories(initialCategory ? [initialCategory] : []);
    setPriceMin("");
    setPriceMax("");
    setInStockOnly(false);
    setMinRating(0);
    setSort("newest");
  };

  const activeFilterCount =
    (search ? 1 : 0) +
    selectedCategories.filter((c) => c !== initialCategory).length +
    (priceMin ? 1 : 0) +
    (priceMax ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Page Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Shop All{" "}
            <span className="text-[var(--primary)]">Products</span>
          </h1>
          <p className="mt-2 text-slate-500">
            Browse our complete collection of premium printers and accessories.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Top bar: Search + Sort + Mobile filter toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search printers, ink, cables..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all text-sm"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 text-sm cursor-pointer min-w-[170px]"
          >
            <option value="newest">Newest First</option>
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-medium"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white px-1">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Active filter pills */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedCategories
              .filter((c) => c !== initialCategory)
              .map((id) => {
                const cat = categories.find((c: any) => c.id === id);
                return cat ? (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-sky-50 text-[var(--primary)] text-xs font-semibold rounded-lg"
                  >
                    {cat.name}
                    <button onClick={() => toggleCategory(id)}>
                      <X size={12} />
                    </button>
                  </span>
                ) : null;
              })}
            {inStockOnly && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sky-50 text-[var(--primary)] text-xs font-semibold rounded-lg">
                In Stock
                <button onClick={() => setInStockOnly(false)}>
                  <X size={12} />
                </button>
              </span>
            )}
            {(priceMin || priceMax) && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-sky-50 text-[var(--primary)] text-xs font-semibold rounded-lg">
                Rs. {priceMin || "0"} — {priceMax || "∞"}
                <button
                  onClick={() => {
                    setPriceMin("");
                    setPriceMax("");
                  }}
                >
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 p-5">
              <Sidebar 
                activeFilterCount={activeFilterCount}
                clearFilters={clearFilters}
                categories={categories}
                selectedCategories={selectedCategories}
                toggleCategory={toggleCategory}
                priceMin={priceMin}
                setPriceMin={setPriceMin}
                priceMax={priceMax}
                setPriceMax={setPriceMax}
                inStockOnly={inStockOnly}
                setInStockOnly={setInStockOnly}
                minRating={minRating}
                setMinRating={setMinRating}
                catOpen={catOpen}
                setCatOpen={setCatOpen}
                priceOpen={priceOpen}
                setPriceOpen={setPriceOpen}
                stockOpen={stockOpen}
                setStockOpen={setStockOpen}
                ratingOpen={ratingOpen}
                setRatingOpen={setRatingOpen}
              />
            </div>
          </aside>

          {/* Mobile Sidebar Drawer */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto">
                <div className="flex items-center justify-between p-4 border-b border-slate-100">
                  <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Filters
                  </span>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-slate-500 hover:text-slate-900"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="p-5">
                  <Sidebar 
                    activeFilterCount={activeFilterCount}
                    clearFilters={clearFilters}
                    categories={categories}
                    selectedCategories={selectedCategories}
                    toggleCategory={toggleCategory}
                    priceMin={priceMin}
                    setPriceMin={setPriceMin}
                    priceMax={priceMax}
                    setPriceMax={setPriceMax}
                    inStockOnly={inStockOnly}
                    setInStockOnly={setInStockOnly}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    catOpen={catOpen}
                    setCatOpen={setCatOpen}
                    priceOpen={priceOpen}
                    setPriceOpen={setPriceOpen}
                    stockOpen={stockOpen}
                    setStockOpen={setStockOpen}
                    ratingOpen={ratingOpen}
                    setRatingOpen={setRatingOpen}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin mb-4" />
                <p className="text-slate-500 text-sm font-medium">
                  Loading products...
                </p>
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 bg-white border border-slate-200 rounded-2xl border-dashed">
                <PackageOpen className="w-14 h-14 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  No products found
                </h3>
                <p className="text-slate-500 text-sm max-w-sm text-center">
                  {search
                    ? "Try a different search term or clear filters."
                    : "Products will appear here once inventory is added."}
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-slate-500 mb-4">
                  {products.length} product
                  {products.length !== 1 ? "s" : ""} found
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Sidebar content (shared between desktop and mobile)
const Sidebar = ({
  activeFilterCount,
  clearFilters,
  categories,
  selectedCategories,
  toggleCategory,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  inStockOnly,
  setInStockOnly,
  minRating,
  setMinRating,
  catOpen,
  setCatOpen,
  priceOpen,
  setPriceOpen,
  stockOpen,
  setStockOpen,
  ratingOpen,
  setRatingOpen
}: any) => (
  <div className="space-y-1">
    {/* Header */}
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
        Refine Results
      </h3>
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          Clear all
        </button>
      )}
    </div>

    {/* Categories */}
    <div className="border-b border-slate-100 pb-4">
      <button
        onClick={() => setCatOpen(!catOpen)}
        className="flex w-full items-center justify-between py-2 text-sm font-semibold text-slate-900"
      >
        Categories
        {catOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {catOpen && (
        <div className="mt-2 space-y-1.5">
          {categories.map((cat: any) => (
            <label
              key={cat.id}
              className="flex items-center gap-2.5 py-1 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
                className="h-4 w-4 rounded border-slate-300 text-[var(--primary)] focus:ring-[var(--primary)]"
              />
              <span className="text-sm text-slate-600 group-hover:text-slate-900">
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>

    {/* Price Range */}
    <div className="border-b border-slate-100 py-4">
      <button
        onClick={() => setPriceOpen(!priceOpen)}
        className="flex w-full items-center justify-between py-2 text-sm font-semibold text-slate-900"
      >
        Price Range
        {priceOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {priceOpen && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none"
          />
          <span className="text-slate-400 text-sm">—</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none"
          />
        </div>
      )}
    </div>

    {/* In Stock */}
    <div className="border-b border-slate-100 py-4">
      <button
        onClick={() => setStockOpen(!stockOpen)}
        className="flex w-full items-center justify-between py-2 text-sm font-semibold text-slate-900"
      >
        Availability
        {stockOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {stockOpen && (
        <div className="mt-2">
          <label className="flex items-center gap-2.5 py-1 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[var(--primary)] focus:ring-[var(--primary)]"
            />
            <span className="text-sm text-slate-600">In stock only</span>
          </label>
        </div>
      )}
    </div>

    {/* Rating */}
    <div className="py-4">
      <button
        onClick={() => setRatingOpen(!ratingOpen)}
        className="flex w-full items-center justify-between py-2 text-sm font-semibold text-slate-900"
      >
        Rating
        {ratingOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {ratingOpen && (
        <div className="mt-2 space-y-1.5">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(minRating === rating ? 0 : rating)}
              className={`flex items-center gap-2 py-1 w-full text-left rounded-md px-2 transition-colors ${
                minRating === rating
                  ? "bg-sky-50"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-sm text-slate-600">& up</span>
            </button>
          ))}
        </div>
      )}
    </div>
  </div>
);
