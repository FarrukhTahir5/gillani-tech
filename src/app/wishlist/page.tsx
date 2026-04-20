"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useWishlistStore } from "@/store/wishlistStore";
import ProductCard from "@/components/ProductCard";
import { Heart, Loader2, ShoppingBag } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (items.length === 0) {
      setProducts([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    axios
      .get(`${API_URL}/products?limit=200`)
      .then((res) => {
        const all = res.data.data || [];
        const filtered = all.filter((p: any) => items.includes(p.id));
        // Preserve wishlist order
        const sorted = items
          .map((id) => filtered.find((p: any) => p.id === id))
          .filter(Boolean);
        setProducts(sorted);
      })
      .catch(() => setProducts([]))
      .finally(() => setIsLoading(false));
  }, [items]);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            My Wishlist
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {items.length} saved item{items.length !== 1 ? "s" : ""}
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin mb-4" />
            <p className="text-slate-500 text-sm">Loading wishlist...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white border border-slate-200 rounded-2xl border-dashed">
            <Heart className="w-14 h-14 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Your wishlist is empty
            </h3>
            <p className="text-slate-500 text-sm mb-6 text-center">
              Save items you love by tapping the heart icon.
            </p>
            <Link
              href="/shop"
              className="px-6 py-2.5 bg-[var(--primary)] text-white font-bold rounded-xl hover:bg-[var(--primary-container)] transition-colors text-sm"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
