"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuthStore } from "../../../store/authStore";
import { Package, Clock, CheckCircle, Truck, ExternalLink, Loader2, Search } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
import Image from "next/image";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { accessToken } = useAuthStore();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${API_URL}/orders/my`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setOrders(response.data.data);
      } catch (err) {
        console.error("Fetch Orders Error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (accessToken) {
      fetchOrders();
    }
  }, [accessToken]);

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending": return <Clock className="text-amber-500" size={18} />;
      case "processing": return <Package className="text-sky-500" size={18} />;
      case "shipped": return <Truck className="text-blue-500" size={18} />;
      case "delivered": return <CheckCircle className="text-emerald-500" size={18} />;
      default: return <Clock className="text-slate-500" size={18} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-[var(--primary)] mb-4" size={40} />
        <p className="text-slate-600 font-medium">Tracking your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] pt-28 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Order History</h1>
            <p className="text-slate-500">Track and manage your Gillani Tech purchases.</p>
          </div>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[var(--primary)] transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search order number..."
              className="pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all w-64"
            />
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="py-24 bg-white border border-slate-200 border-dashed rounded-[2.5rem] flex flex-col items-center text-center px-6">
            <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400 mb-6">
              <Package size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No orders found</h2>
            <p className="text-slate-500 max-w-sm mb-8">You haven't placed any orders yet. High-performance gear is just a few clicks away!</p>
            <Link href="/" className="px-8 py-3 bg-[var(--primary)] hover:opacity-90 rounded-xl font-bold transition-all text-white">
               Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="group bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-slate-300 transition-all shadow-sm">
                {/* Order Header */}
                <div className="p-6 md:p-8 bg-slate-50 flex flex-wrap items-center justify-between gap-6 border-b border-slate-200">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Order Number</p>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                       #{order.order_number}
                       <span className="px-2 py-0.5 rounded-md bg-slate-200 text-[10px] font-bold text-slate-600">
                         {new Date(order.created_at).toLocaleDateString()}
                       </span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right space-y-1">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Total Amount</p>
                        <p className="text-lg font-black text-[var(--primary)]">Rs. {order.total_amount}</p>
                    </div>
                    <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{order.status}</span>
                    </div>
                  </div>
                </div>

                {/* Order Content */}
                <div className="p-6 md:p-8 space-y-6">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="flex gap-6 items-center">
                      <div className="relative w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 flex-shrink-0 overflow-hidden">
                         <Image
                            src={item.product?.images?.[0]?.url || "https://via.placeholder.com/150"}
                            alt={item.product?.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                      </div>
                      <div className="flex-1 space-y-1">
                         <h4 className="text-slate-900 font-bold hover:text-[var(--primary)] transition-colors line-clamp-1">{item.product?.name}</h4>
                         <p className="text-xs text-slate-500">Model: {item.product?.model_number || "Standard"}</p>
                         <div className="flex items-center gap-4 pt-1">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-600">Qty: {item.quantity}</span>
                            <span className="text-sm font-bold text-slate-900">Rs. {item.price}</span>
                         </div>
                      </div>
                      <Link href={`/product/${item.product?.slug}`} className="p-2.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-all">
                        <ExternalLink size={18} />
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Order Footer Actions */}
                <div className="px-8 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                   <button className="px-5 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-100 transition-all">
                     Download Invoice
                   </button>
                   <Link href={`/checkout/success?orderId=${order.id}`} className="px-5 py-2 rounded-xl bg-sky-50 text-sky-600 text-xs font-bold hover:bg-sky-100 transition-all">
                     View Details
                   </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
