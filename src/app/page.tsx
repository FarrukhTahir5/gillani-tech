"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Loader2,
  PackageOpen,
  FolderOpen,
  Headphones,
  RotateCcw,
  Zap,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get(`${API_URL}/products?limit=8`),
          axios.get(`${API_URL}/categories`),
        ]);
        setProducts(prodRes.data.data || []);
        setCategories(catRes.data.data || []);
      } catch (err) {
        console.error("Failed to fetch:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-[var(--background)]" suppressHydrationWarning>
      {/* ── Hero ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest">
                <Zap size={14} />
                <span>Premium Tech Hub</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
                Elevate Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-200">
                  Digital Lifestyle
                </span>
              </h1>
              <p className="text-blue-100/70 text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0">
                Discover premium printers, ink, toner, and computer accessories.
                Genuine products, expert curated, delivered across Pakistan.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link
                  href="/shop"
                  className="px-8 py-4 bg-white text-[var(--primary)] hover:bg-sky-50 rounded-xl font-bold transition-all shadow-lg active:scale-95 group flex items-center gap-2"
                >
                  Shop Now{" "}
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/sell"
                  className="px-8 py-4 bg-white/10 text-white hover:bg-white/20 rounded-xl font-bold transition-all border border-white/20"
                >
                  Sell to Us
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-blue-100/60 pt-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-sky-300" />
                  <span className="text-sm font-medium">1 Year Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={18} className="text-sky-300" />
                  <span className="text-sm font-medium">Free Delivery over Rs. 50k</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full max-w-2xl">
              <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-black/30">
                <Image
                  src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1200"
                  alt="Featured Tech"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Buy From Us ──────────────────── */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Genuine Products",
                desc: "100% authentic brands with warranty",
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                desc: "Across Pakistan, tracked shipping",
              },
              {
                icon: RotateCcw,
                title: "Easy Returns",
                desc: "7-day hassle-free return policy",
              },
              {
                icon: Headphones,
                title: "Expert Support",
                desc: "Technical help when you need it",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center gap-2.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[var(--primary)]">
                  <item.icon size={22} />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Browse Categories
            </h2>
            <Link
              href="/shop"
              className="text-sm font-semibold text-[var(--primary)] hover:underline flex items-center gap-1"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {categories.length === 0 && !isLoading ? (
            <div className="text-center py-16 bg-white border border-slate-200 border-dashed rounded-2xl">
              <FolderOpen size={40} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500 text-sm">
                No categories yet. Add some from the admin panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {categories.map((cat: any) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  className="group flex flex-col items-center p-6 bg-white border border-slate-200 rounded-2xl transition-all hover:border-[var(--primary)]/30 hover:shadow-lg hover:shadow-slate-100 hover:scale-[1.02]"
                >
                  {cat.image_url ? (
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden mb-3">
                      <Image
                        src={cat.image_url}
                        alt={cat.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-sky-50 flex items-center justify-center mb-3 text-[var(--primary)] text-xl font-black">
                      {cat.name.charAt(0)}
                    </div>
                  )}
                  <span className="font-bold text-sm text-slate-700 group-hover:text-[var(--primary)] transition-colors text-center">
                    {cat.name}
                  </span>
                  {cat._count?.products !== undefined && (
                    <span className="text-[10px] text-slate-400 mt-1">
                      {cat._count.products} items
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Featured Products ────────────────── */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
                Latest{" "}
                <span className="text-[var(--primary)]">Products</span>
              </h2>
              <p className="text-slate-500 text-sm max-w-xl">
                Handpicked premium gear, ready to ship across Pakistan.
              </p>
            </div>
            <Link
              href="/shop"
              className="px-5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-xl transition-all flex items-center gap-2 text-sm self-start"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin mb-4" />
              <p className="text-slate-500 text-sm">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-[var(--background)] border border-slate-200 rounded-2xl border-dashed">
              <PackageOpen className="w-14 h-14 text-slate-300 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                No products yet
              </h3>
              <p className="text-slate-500 text-sm text-center">
                Products will appear here once added from the admin panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Newsletter CTA ───────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--primary)] to-blue-800 p-10 lg:p-16">
            <div className="absolute top-0 right-0 w-[40%] h-full bg-white/10 blur-[80px] -rotate-12 translate-x-1/2" />
            <div className="relative z-10 max-w-2xl space-y-5">
              <h2 className="text-2xl lg:text-3xl font-extrabold leading-tight tracking-tight text-white">
                Stay Ahead with Gillani Tech
              </h2>
              <p className="text-blue-100/70">
                Get notified about new arrivals and exclusive deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {subscribed ? (
                  <p className="text-white font-semibold py-3.5">You're subscribed! We'll be in touch.</p>
                ) : (
                  <>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="px-5 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 outline-none focus:ring-2 focus:ring-white/40 flex-1 text-sm"
                    />
                    <button
                      onClick={async () => {
                        if (!email) return;
                        setSubscribing(true);
                        try { await axios.post(`${API_URL}/contact/newsletter`, { email }); setSubscribed(true); } catch {} finally { setSubscribing(false); }
                      }}
                      disabled={subscribing || !email}
                      className="px-8 py-3.5 bg-white text-[var(--primary)] font-bold rounded-xl hover:bg-sky-50 transition-all active:scale-95 text-sm disabled:opacity-50"
                    >
                      {subscribing ? "Subscribing..." : "Subscribe"}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
