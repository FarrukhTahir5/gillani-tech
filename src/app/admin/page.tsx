"use client";

import React, { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import {
  DollarSign,
  ShoppingCart,
  Clock,
  Package,
  Loader2,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

import api from "@/lib/api";

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  totalProducts: number;
}

interface RecentOrder {
  id: string;
  order_number: string;
  customer_name: string;
  total_amount: number;
  status: string;
  payment_status: string;
  created_at: string;
}

interface LowStockProduct {
  id: string;
  name: string;
  stock?: number;
  quantity?: number;
  stock_quantity?: number;
  price: number;
  slug: string;
}

const getStatusColor = (status: string) => {
  const s = status?.toLowerCase();
  if (s === "confirmed" || s === "shipped" || s === "delivered") return "text-emerald-700 bg-emerald-50 border-emerald-100";
  if (s === "processing" || s === "pending") return "text-amber-700 bg-amber-50 border-amber-100";
  if (s === "cancelled") return "text-red-700 bg-red-50 border-red-100";
  return "text-slate-600 bg-slate-50 border-slate-100";
};

export default function AdminDashboardPage() {
  const { accessToken } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<LowStockProduct[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) return;
      try {
        const [statsRes, ordersRes, productsRes] = await Promise.allSettled([
          api.get("/admin/dashboard/stats"),
          api.get("/orders/admin/all?limit=10"),
          api.get("/products?limit=200"),
        ]);

        if (statsRes.status === "fulfilled") {
          setStats(statsRes.value.data.data || statsRes.value.data);
        }

        if (ordersRes.status === "fulfilled") {
          const orders = ordersRes.value.data.data?.orders || ordersRes.value.data.data || [];
          setRecentOrders(Array.isArray(orders) ? orders.slice(0, 10) : []);
        }

        if (productsRes.status === "fulfilled") {
          const products = productsRes.value.data.data?.products || productsRes.value.data.data || [];
          const lowStock = Array.isArray(products)
            ? products.filter(
                (p: any) => (p.stock || p.quantity || p.stock_quantity || 0) <= 5
              )
            : [];
          setLowStockProducts(lowStock.slice(0, 10));
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [accessToken]);

  const statCards = [
    {
      label: "Total Revenue",
      value: stats
        ? `Rs. ${Number(stats.totalRevenue || 0).toLocaleString()}`
        : "---",
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Total Orders",
      value: stats?.totalOrders?.toLocaleString() || "---",
      icon: ShoppingCart,
      color: "text-[var(--primary)]",
      bg: "bg-sky-50",
    },
    {
      label: "Pending Orders",
      value: stats?.pendingOrders?.toLocaleString() || "---",
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Total Products",
      value: stats?.totalProducts?.toLocaleString() || "---",
      icon: Package,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-8 h-8 text-[var(--primary)] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page title */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of your store performance
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-slate-200 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {card.label}
                </span>
                <div
                  className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center`}
                >
                  <Icon size={18} className={card.color} />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-[var(--primary)]" />
              <h2 className="text-base font-bold text-slate-900">
                Recent Orders
              </h2>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold text-[var(--primary)] hover:underline flex items-center gap-1"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Order #
                  </th>
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-slate-400"
                    >
                      No recent orders
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-sm font-semibold text-[var(--primary)] hover:underline"
                        >
                          #{order.order_number}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-700">
                        {order.customer_name}
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-slate-900">
                        Rs. {Number(order.total_amount).toLocaleString()}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="bg-white border border-slate-200 rounded-2xl">
          <div className="flex items-center gap-2 p-5 border-b border-slate-100">
            <AlertTriangle size={18} className="text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">
              Low Stock Alert
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {lowStockProducts.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-400">
                All products are well stocked
              </div>
            ) : (
              lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="px-5 py-3 flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/product/${product.slug}`}
                      className="text-sm font-semibold text-slate-900 hover:text-[var(--primary)] truncate block"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-slate-400">
                      Rs. {Number(product.price).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                      (product.stock ?? 0) === 0
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {product.stock ?? 0} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
