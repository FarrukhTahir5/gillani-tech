"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { useCartStore } from "@/store/cartStore";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  ArrowRight,
  Tag,
  Loader2,
  X,
  ShoppingBag,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart, setCoupon, appliedCoupon, couponDiscount } =
    useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  const subtotal = getTotalPrice();
  const total = Math.max(0, subtotal - couponDiscount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponError(null);

    try {
      const res = await axios.post(`${API_URL}/coupons/validate`, {
        code: couponCode.trim(),
        orderAmount: subtotal,
      });
      const discount = parseFloat(res.data.data?.discount || res.data.discount || 0);
      setCoupon(couponCode.trim().toUpperCase(), discount);
    } catch (err: any) {
      setCouponError(
        err.response?.data?.error || "Invalid coupon code. Please try again."
      );
      setCoupon(null, 0);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode("");
    setCoupon(null, 0);
    setCouponError(null);
  };

  // ── Empty Cart ──
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center px-4 py-20">
        <div className="w-24 h-24 rounded-full bg-sky-50 flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-[var(--primary)]" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-slate-500 text-sm mb-8 text-center max-w-sm">
          Looks like you haven&apos;t added anything to your cart yet. Browse our
          collection and find something you love!
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 bg-[var(--primary)] text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-sky-500/20"
        >
          Continue Shopping
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Page Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
            <ShoppingCart size={28} className="text-[var(--primary)]" />
            Shopping Cart
            <span className="text-lg font-semibold text-slate-400">
              ({items.length} item{items.length !== 1 ? "s" : ""})
            </span>
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ── Cart Items ── */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 lg:p-5 flex gap-4 lg:gap-6"
              >
                {/* Thumbnail */}
                <div className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link
                      href={`/product/${item.id}`}
                      className="text-sm lg:text-base font-bold text-slate-900 hover:text-[var(--primary)] transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-slate-400 mt-1">
                      Unit price: Rs. {item.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-2 text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Line Total + Remove */}
                    <div className="flex items-center gap-4">
                      <span className="text-base lg:text-lg font-extrabold text-slate-900">
                        Rs.{" "}
                        {(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <div className="flex justify-end">
              <button
                onClick={clearCart}
                className="text-sm text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5"
              >
                <Trash2 size={14} />
                Clear Cart
              </button>
            </div>
          </div>

          {/* ── Cart Summary ── */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sticky top-24 space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900">
                Order Summary
              </h3>

              {/* Coupon Code */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Coupon Code
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <div className="flex items-center gap-2">
                      <Tag size={14} className="text-emerald-600" />
                      <span className="text-sm font-bold text-emerald-700">
                        {appliedCoupon}
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-emerald-400 hover:text-emerald-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponError(null);
                      }}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      disabled={couponLoading || !couponCode.trim()}
                      className="px-4 py-2.5 bg-[var(--primary)] text-white text-sm font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                    >
                      {couponLoading ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        "Apply"
                      )}
                    </button>
                  </div>
                )}
                {couponError && (
                  <p className="text-xs text-red-500">{couponError}</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600">
                    <span>Coupon Discount</span>
                    <span>-Rs. {couponDiscount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm text-slate-500">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-semibold text-xs uppercase">
                    Free
                  </span>
                </div>

                <div className="flex justify-between text-lg font-extrabold text-slate-900 pt-3 border-t border-slate-200">
                  <span>Total</span>
                  <span className="text-[var(--primary)]">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full py-4 bg-[var(--primary)] text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 active:scale-[0.98]"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </Link>

              {/* Continue Shopping */}
              <Link
                href="/shop"
                className="w-full py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
