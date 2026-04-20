"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import api from "@/lib/api";
import { getPublicImageUrl } from "@/lib/utils";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  Heart,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<any[]>([]);
  const [catDropdown, setCatDropdown] = useState(false);
  const cartCount = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { isAuthenticated, user } = useAuthStore();
  const searchRef = useRef<HTMLInputElement>(null);
  const catRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node))
        setCatDropdown(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header 
      className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60"
      suppressHydrationWarning
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8" suppressHydrationWarning>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)]">
            <span className="text-sm font-black text-white tracking-tight">GT</span>
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Gillani<span className="text-[var(--primary)]">Tech</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-10">
          <Link
            href="/"
            className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100/80 transition-colors"
          >
            Home
          </Link>

          {/* Categories dropdown */}
          <div ref={catRef} className="relative">
            <button
              onClick={() => setCatDropdown(!catDropdown)}
              className="flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100/80 transition-colors"
            >
              Products <ChevronDown size={14} className={`transition-transform ${catDropdown ? "rotate-180" : ""}`} />
            </button>
            {catDropdown && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl border border-slate-200 shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-150">
                <Link
                  href="/shop"
                  onClick={() => setCatDropdown(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  All Products
                </Link>
                <div className="my-1 border-t border-slate-100" />
                {categories.map((cat: any) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.id}`}
                    onClick={() => setCatDropdown(false)}
                    className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/sell"
            className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100/80 transition-colors"
          >
            Sell to Us
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1">
          {/* Search toggle */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Search size={20} />
          </button>

          {/* Account */}
          <Link
            href={isAuthenticated ? "/account" : "/auth/login"}
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Account"
          >
            <User size={20} />
          </Link>

          {/* Admin Dashboard */}
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[var(--primary)] hover:bg-sky-100 transition-colors"
              title="Admin Dashboard"
            >
              <ShieldCheck size={20} />
            </Link>
          )}

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white px-1">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[11px] font-bold text-white px-1">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Search Bar (expandable) */}
      {searchOpen && (
        <div className="border-t border-slate-100 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-8">
            <Search size={18} className="shrink-0 text-slate-400" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && search.trim()) {
                  router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
                  setSearchOpen(false);
                }
              }}
              placeholder="Search printers, ink, cables, accessories..."
              className="flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
            />
            {search.trim() && (
              <Link
                href={`/shop?search=${encodeURIComponent(search.trim())}`}
                className="text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Search
              </Link>
            )}
            <button
              onClick={() => {
                setSearchOpen(false);
                setSearch("");
              }}
              className="text-slate-400 hover:text-slate-600"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-80 max-w-[85vw] bg-white shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Gillani<span className="text-[var(--primary)]">Tech</span>
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50"
              >
                All Products
              </Link>
              {categories.length > 0 && (
                <div className="pt-2 pb-1 px-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Categories</span>
                </div>
              )}
              {categories.map((cat: any) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm text-slate-600 rounded-xl hover:bg-slate-50"
                >
                  {cat.name}
                </Link>
              ))}
              <div className="my-2 border-t border-slate-100" />
              <Link
                href="/sell"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50"
              >
                Sell to Us
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-2"
              >
                <Heart size={16} /> Wishlist
              </Link>
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50"
              >
                Account
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-base font-medium text-sky-600 rounded-xl hover:bg-sky-50 flex items-center gap-2"
                >
                  <ShieldCheck size={16} /> Admin Panel
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
