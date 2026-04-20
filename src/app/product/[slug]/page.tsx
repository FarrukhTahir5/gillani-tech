"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { getPublicImageUrl } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import ProductCard from "@/components/ProductCard";
import {
  Loader2,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  Star,
  PackageCheck,
  ShieldCheck,
  Truck,
  ArrowLeft,
} from "lucide-react";


function ProductDetailContent() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  // Fetch product by slug
  useEffect(() => {
    if (!slug) return;
    setIsLoading(true);
    setError(null);
    api
      .get(`/products/slug/${slug}`)
      .then((res) => {
        const prod = res.data.data;
        setProduct(prod);
        // Fetch related products from same category
        if (prod.category_id || prod.category?.id) {
          const catId = prod.category_id || prod.category?.id;
          api
            .get(`/products?category=${catId}&limit=4`)
            .then((relRes) => {
              const related = (relRes.data.data || []).filter(
                (p: any) => p.id !== prod.id
              );
              setRelatedProducts(related);
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        setError("Product not found or failed to load.");
      })
      .finally(() => setIsLoading(false));
  }, [slug]);

  // Reset state when product changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setAddedToCart(false);
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      price:
        typeof product.price === "string"
          ? parseFloat(product.price)
          : product.price,
      image: getPublicImageUrl(product.images?.[0]?.url),
      quantity,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  // ── Loading ──
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin" />
          <p className="text-slate-500 text-sm font-medium">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  // ── Error ──
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center px-4">
          <PackageCheck size={48} className="text-slate-300" />
          <h2 className="text-xl font-bold text-slate-900">
            {error || "Product not found"}
          </h2>
          <p className="text-slate-500 text-sm max-w-md">
            The product you are looking for might have been removed or is
            temporarily unavailable.
          </p>
          <Link
            href="/shop"
            className="px-6 py-3 bg-[var(--primary)] text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  // ── Derived values ──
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
  const discountPercent =
    comparePrice && comparePrice > 0
      ? Math.round((savings / comparePrice) * 100)
      : 0;

  const stockQty = product.stock_quantity;
  const inStock = stockQty === undefined || stockQty > 0;
  const lowStock =
    stockQty !== undefined && stockQty > 0 && stockQty <= 5;
  const outOfStock = !inStock;

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            url: "https://via.placeholder.com/600?text=Gillani+Tech",
          },
        ];

  const avgRating =
    product.reviews && product.reviews.length > 0
      ? product.reviews.reduce(
          (sum: number, r: any) => sum + (r.rating || 0),
          0
        ) / product.reviews.length
      : 0;

  const categoryName = product.category?.name || "Products";
  const categoryId = product.category_id || product.category?.id;

  return (
    <div className="bg-[var(--background)] min-h-screen">
      {/* ── Breadcrumb ── */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 lg:px-8">
          <nav className="flex items-center gap-1.5 text-sm text-slate-500">
            <Link
              href="/"
              className="hover:text-[var(--primary)] transition-colors"
            >
              Home
            </Link>
            <ChevronRight size={14} className="text-slate-300" />
            {categoryId ? (
              <Link
                href={`/shop?category=${categoryId}`}
                className="hover:text-[var(--primary)] transition-colors"
              >
                {categoryName}
              </Link>
            ) : (
              <span>{categoryName}</span>
            )}
            <ChevronRight size={14} className="text-slate-300" />
            <span className="text-slate-900 font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* ── Image Gallery ── */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200">
              <Image
                src={getPublicImageUrl(images[selectedImage]?.url)}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImage === idx
                        ? "border-[var(--primary)] shadow-md"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Image
                      src={getPublicImageUrl(img.url)}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="space-y-6">
            {/* Brand */}
            {product.brand && (
              <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-widest">
                {product.brand}
              </span>
            )}

            {/* Name */}
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* SKU / Model */}
            <div className="flex flex-wrap gap-3">
              {product.sku && (
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg">
                  SKU: {product.sku}
                </span>
              )}
              {product.model_number && (
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg">
                  Model: {product.model_number}
                </span>
              )}
            </div>

            {/* Rating summary */}
            {product.reviews && product.reviews.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className={
                        star <= Math.round(avgRating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-200 fill-slate-200"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-500">
                  {avgRating.toFixed(1)} ({product.reviews.length} review
                  {product.reviews.length !== 1 ? "s" : ""})
                </span>
              </div>
            )}

            {/* Price Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-slate-900">
                  Rs. {price.toLocaleString()}
                </span>
                {comparePrice && comparePrice > price && (
                  <span className="text-lg text-slate-400 line-through">
                    Rs. {comparePrice.toLocaleString()}
                  </span>
                )}
              </div>
              {savings > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-lg">
                  <Zap size={14} />
                  Save Rs. {savings.toLocaleString()} ({discountPercent}% off)
                </div>
              )}
            </div>

            {/* Stock Indicator */}
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  outOfStock
                    ? "bg-red-500"
                    : lowStock
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}
              />
              <span
                className={`text-sm font-semibold ${
                  outOfStock
                    ? "text-red-600"
                    : lowStock
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}
              >
                {outOfStock
                  ? "Out of Stock"
                  : lowStock
                  ? `Only ${stockQty} left in stock`
                  : "In Stock"}
              </span>
            </div>

            {/* Quantity + Actions */}
            <div className="space-y-4">
              {/* Quantity Selector */}
              {!outOfStock && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-slate-700">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="p-3 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-bold text-slate-900 text-sm">
                      {quantity}
                    </span>
                    <button
                      onClick={() =>
                        setQuantity(
                          Math.min(
                            stockQty !== undefined ? stockQty : 99,
                            quantity + 1
                          )
                        )
                      }
                      disabled={
                        stockQty !== undefined && quantity >= stockQty
                      }
                      className="p-3 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart + Buy Now */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={outOfStock}
                  className={`flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                    addedToCart
                      ? "bg-emerald-500 text-white"
                      : outOfStock
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-white border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-sky-50"
                  }`}
                >
                  <ShoppingCart size={18} />
                  {addedToCart ? "Added to Cart!" : "Add to Cart"}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={outOfStock}
                  className={`flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                    outOfStock
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-[var(--primary)] text-white hover:opacity-90 shadow-lg shadow-sky-500/20"
                  }`}
                >
                  <Zap size={18} />
                  Buy Now
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="flex flex-col items-center gap-1.5 p-3 bg-white border border-slate-200 rounded-xl">
                <ShieldCheck size={20} className="text-[var(--primary)]" />
                <span className="text-[10px] font-semibold text-slate-600 text-center">
                  Genuine Product
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 bg-white border border-slate-200 rounded-xl">
                <Truck size={20} className="text-[var(--primary)]" />
                <span className="text-[10px] font-semibold text-slate-600 text-center">
                  Fast Delivery
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 bg-white border border-slate-200 rounded-xl">
                <PackageCheck size={20} className="text-[var(--primary)]" />
                <span className="text-[10px] font-semibold text-slate-600 text-center">
                  1 Year Warranty
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Specs Table ── */}
        {product.specs && product.specs.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-extrabold text-slate-900 mb-6">
              Specifications
            </h2>
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full">
                <tbody>
                  {product.specs.map((spec: any, idx: number) => (
                    <tr
                      key={idx}
                      className={
                        idx % 2 === 0 ? "bg-slate-50/50" : "bg-white"
                      }
                    >
                      <td className="px-6 py-3.5 text-sm font-semibold text-slate-600 w-1/3 border-r border-slate-100">
                        {spec.label}
                      </td>
                      <td className="px-6 py-3.5 text-sm text-slate-900">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ── Description ── */}
        {product.description && (
          <section className="mt-16">
            <h2 className="text-xl font-extrabold text-slate-900 mb-6">
              Description
            </h2>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
              <div
                className="prose prose-slate prose-sm max-w-none text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          </section>
        )}

        {/* ── Reviews ── */}
        {product.reviews && product.reviews.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-extrabold text-slate-900">
                Customer Reviews
              </h2>
              <span className="text-sm text-slate-500">
                {product.reviews.length} review
                {product.reviews.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="space-y-4">
              {product.reviews.map((review: any, idx: number) => (
                <div
                  key={review.id || idx}
                  className="bg-white border border-slate-200 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center">
                        <span className="text-sm font-bold text-[var(--primary)]">
                          {(review.user?.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {review.user?.name || "Anonymous"}
                        </p>
                        <p className="text-xs text-slate-400">
                          {review.created_at
                            ? new Date(review.created_at).toLocaleDateString(
                                "en-PK",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              )
                            : ""}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={14}
                          className={
                            star <= (review.rating || 0)
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-200 fill-slate-200"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Related Products ── */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-extrabold text-slate-900">
                Related Products
              </h2>
              <Link
                href={`/shop?category=${categoryId || ""}`}
                className="text-sm font-semibold text-[var(--primary)] hover:underline flex items-center gap-1"
              >
                View All <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p: any) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin" />
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}
