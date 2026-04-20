"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { useCartStore } from "../../store/cartStore";
import { useAuthStore } from "../../store/authStore";
import {
  ShoppingBag, Truck, ChevronRight, Loader2,
  MapPin, Phone, User, Banknote, CheckCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const checkoutSchema = z.object({
  ship_name: z.string().min(2, "Full name is required"),
  ship_phone: z.string().min(10, "Valid phone number required"),
  ship_line1: z.string().min(5, "Address is required"),
  ship_line2: z.string().optional(),
  ship_city: z.string().min(2, "City is required"),
  ship_province: z.string().optional(),
  ship_postal: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart, appliedCoupon, couponDiscount } = useCartStore();
  const { user, accessToken } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  const subtotal = getTotalPrice();
  const total = Math.max(0, subtotal - couponDiscount);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      ship_name: user?.name || "",
    },
  });

  const onSubmit = async (data: CheckoutFormValues) => {
    if (!accessToken) {
      setError("Please login to complete your order");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const orderResponse = await axios.post(
        `${API_URL}/orders`,
        {
          items: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
          payment_method: "cod",
          coupon_code: appliedCoupon,
          discount_amount: couponDiscount,
          ...data,
        },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      clearCart();
      setOrderSuccess(orderResponse.data.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Checkout failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-6 shadow-lg">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">Order Confirmed!</h2>
          <p className="text-slate-600">
            Your order <span className="text-[var(--primary)] font-bold">#{orderSuccess.order_number}</span> has been placed successfully.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Payment</span>
              <span className="text-amber-600 font-bold uppercase">Cash on Delivery</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Total</span>
              <span className="text-slate-900 font-bold">Rs. {parseFloat(orderSuccess.total_amount).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Status</span>
              <span className="text-emerald-600 font-bold">Confirmed</span>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Our team will contact you shortly to confirm delivery details.
          </p>
          <div className="flex gap-3">
            <Link href="/dashboard/orders" className="flex-1 py-3 bg-slate-100 border border-slate-200 hover:bg-slate-200 rounded-xl font-bold text-sm text-center text-slate-700 transition-all">
              View Orders
            </Link>
            <Link href="/" className="flex-1 py-3 bg-[var(--primary)] hover:opacity-90 rounded-xl font-bold text-sm text-center text-white transition-all">
              Keep Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center p-4">
        <ShoppingBag size={64} className="text-slate-300 mb-6" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">Add some awesome tech to get started!</p>
        <Link href="/" className="px-8 py-3 bg-[var(--primary)] hover:opacity-90 rounded-xl font-bold transition-all text-white">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] pt-8 pb-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-[var(--primary)]">
                <Truck size={20} />
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900">Checkout</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-1 mb-2">
                <h3 className="text-lg font-bold text-slate-900">Shipping Details</h3>
                <p className="text-xs text-slate-500">Where should we deliver your order?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase flex items-center gap-2">
                    <User size={14} /> Full Name
                  </label>
                  <input
                    {...register("ship_name")}
                    placeholder="Muhammad Ali"
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all ${errors.ship_name ? "border-red-300" : "border-slate-200"}`}
                  />
                  {errors.ship_name && <p className="text-xs text-red-600">{errors.ship_name.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase flex items-center gap-2">
                    <Phone size={14} /> Phone
                  </label>
                  <input
                    {...register("ship_phone")}
                    placeholder="+92 300 1234567"
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all ${errors.ship_phone ? "border-red-300" : "border-slate-200"}`}
                  />
                  {errors.ship_phone && <p className="text-xs text-red-600">{errors.ship_phone.message}</p>}
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase flex items-center gap-2">
                    <MapPin size={14} /> Address
                  </label>
                  <input
                    {...register("ship_line1")}
                    placeholder="House No, Street, Area"
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all ${errors.ship_line1 ? "border-red-300" : "border-slate-200"}`}
                  />
                  {errors.ship_line1 && <p className="text-xs text-red-600">{errors.ship_line1.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase">City</label>
                  <input
                    {...register("ship_city")}
                    placeholder="e.g. Islamabad"
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all ${errors.ship_city ? "border-red-300" : "border-slate-200"}`}
                  />
                  {errors.ship_city && <p className="text-xs text-red-600">{errors.ship_city.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase">Postal Code</label>
                  <input
                    {...register("ship_postal")}
                    placeholder="e.g. 44000"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              {/* Payment — COD only */}
              <div className="space-y-1 pt-4">
                <h3 className="text-lg font-bold text-slate-900">Payment Method</h3>
              </div>

              <div className="p-5 rounded-2xl border-2 border-emerald-500 bg-emerald-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Banknote size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-bold text-emerald-600">Cash on Delivery</p>
                    <p className="text-[11px] text-slate-500">Pay when you receive your order</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>Place Order (Cash on Delivery) <ChevronRight size={20} /></>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 sticky top-28 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-8">Order Summary</h3>

              <div className="space-y-5 mb-8 overflow-y-auto max-h-[400px] pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-16 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{item.name}</h4>
                      <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-[var(--primary)]">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-200">
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 text-sm">
                    <span className="flex items-center gap-1">Discount ({appliedCoupon})</span>
                    <span>-Rs. {couponDiscount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium uppercase text-xs">FREE</span>
                </div>
                <div className="flex justify-between text-slate-900 text-xl font-black pt-3 border-t border-slate-200">
                  <span>Total</span>
                  <span className="text-[var(--primary)]">Rs. {total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
