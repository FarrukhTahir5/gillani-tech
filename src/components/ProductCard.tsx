"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Heart, Check, Cpu, Gauge, Wifi } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: string | number;
    compare_price?: string | number | null;
    stock_quantity?: number;
    brand?: string;
    model_number?: string;
    sku?: string;
    category?: { name: string };
    images?: { url: string }[];
    specs?: { label: string; value: string }[];
  };
}

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").replace("/api", "");

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = React.useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { isInWishlist, toggleItem } = useWishlistStore();
  
  const rawUrl = product.images?.[0]?.url;
  const imageUrl = rawUrl
    ? rawUrl.startsWith("http")
      ? rawUrl
      : `${API_URL}${rawUrl}`
    : "https://via.placeholder.com/400?text=Gillani+Tech";

  const price =
    typeof product.price === "string"
      ? parseFloat(product.price)
      : product.price;
  const comparePrice = product.compare_price
    ? typeof product.compare_price === "string"
      ? parseFloat(product.compare_price)
      : product.compare_price
    : null;
  const savings = comparePrice ? comparePrice - price : 0;

  const inStock =
    product.stock_quantity === undefined || product.stock_quantity > 0;
  const lowStock =
    product.stock_quantity !== undefined &&
    product.stock_quantity > 0 &&
    product.stock_quantity <= 5;

  // Extract up to 3 key specs for the "Spec Boxes"
  const specIcons = [Cpu, Gauge, Wifi];
  const displaySpecs = (product.specs || []).slice(0, 3);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!inStock) return;
    addItem({
      id: product.id,
      name: product.name,
      price,
      image: imageUrl,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/60 hover:border-slate-300 transition-all duration-300">
      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider bg-[var(--primary)] text-white rounded-md">
          {product.category?.name || "Tech"}
        </span>
      </div>

      {/* Wishlist */}
      <button
        onClick={(e) => { e.preventDefault(); toggleItem(product.id); }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-lg backdrop-blur-sm transition-all duration-200 shadow-sm ${isInWishlist(product.id) ? "bg-red-50 text-red-500 opacity-100" : "bg-white/80 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-white"}`}
      >
        <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
      </button>

      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="block relative aspect-square overflow-hidden bg-slate-50"
      >
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {!inStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="px-4 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 gap-3">
        {/* Brand + Name */}
        <div>
          {product.brand && (
            <span className="text-[11px] font-semibold text-[var(--primary)] uppercase tracking-wide">
              {product.brand}
            </span>
          )}
          <Link href={`/product/${product.slug}`}>
            <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mt-0.5 hover:text-[var(--primary)] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Spec Boxes */}
        {(displaySpecs.length > 0 || product.model_number || product.sku) && (
          <div className="grid grid-cols-3 gap-1.5">
            {displaySpecs.map((spec, i) => {
              const Icon = specIcons[i % specIcons.length];
              return (
                <div
                  key={i}
                  className="flex flex-col items-center gap-0.5 rounded-lg bg-slate-50 px-1.5 py-2 text-center"
                >
                  <Icon size={12} className="text-slate-400" />
                  <span className="text-[10px] text-slate-500 leading-tight line-clamp-1">
                    {spec.value}
                  </span>
                  <span className="text-[9px] text-slate-400 leading-tight">
                    {spec.label}
                  </span>
                </div>
              );
            })}
            {/* Fill remaining spec boxes with model/SKU if specs < 3 */}
            {displaySpecs.length < 3 && product.model_number && (
              <div className="flex flex-col items-center gap-0.5 rounded-lg bg-slate-50 px-1.5 py-2 text-center">
                <Cpu size={12} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 leading-tight line-clamp-1">
                  {product.model_number}
                </span>
                <span className="text-[9px] text-slate-400">Model</span>
              </div>
            )}
            {displaySpecs.length < 2 && product.sku && (
              <div className="flex flex-col items-center gap-0.5 rounded-lg bg-slate-50 px-1.5 py-2 text-center">
                <Gauge size={12} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 leading-tight line-clamp-1">
                  {product.sku}
                </span>
                <span className="text-[9px] text-slate-400">SKU</span>
              </div>
            )}
          </div>
        )}

        {/* Stock indicator */}
        <div className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              !inStock
                ? "bg-red-500"
                : lowStock
                ? "bg-amber-500"
                : "bg-emerald-500"
            }`}
          />
          <span
            className={`text-[11px] font-medium ${
              !inStock
                ? "text-red-600"
                : lowStock
                ? "text-amber-600"
                : "text-emerald-600"
            }`}
          >
            {!inStock
              ? "Out of Stock"
              : lowStock
              ? `Only ${product.stock_quantity} left`
              : "In Stock"}
          </span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900">
                Rs. {price.toLocaleString()}
              </span>
              {comparePrice && (
                <span className="text-xs text-slate-400 line-through">
                  Rs. {comparePrice.toLocaleString()}
                </span>
              )}
            </div>
            {savings > 0 && (
              <span className="text-[11px] font-semibold text-emerald-600">
                Save Rs. {savings.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!inStock}
            className={`p-2.5 rounded-xl transition-all active:scale-95 ${
              added
                ? "bg-emerald-500 text-white"
                : inStock
                ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-container)] shadow-sm"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
            title={added ? "Added!" : inStock ? "Add to Cart" : "Out of Stock"}
          >
            {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
