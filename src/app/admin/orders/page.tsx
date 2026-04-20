"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  RefreshCw,
  MoreHorizontal,
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ArrowUpDown,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const STATUS_TABS = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Processing", value: "processing" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

const ORDERS_PER_PAGE = 20;

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  city: string;
  items: any[];
  total_amount: number;
  payment_status: string;
  status: string;
  created_at: string;
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const { accessToken } = useAuthStore();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeTab) params.set("status", activeTab);
      if (search) params.set("search", search);
      params.set("page", page.toString());
      params.set("limit", ORDERS_PER_PAGE.toString());

      const res = await fetch(
        `${API_URL}/orders/admin/all?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();

      const ordersArr = data.data?.orders || data.data || [];
      setOrders(Array.isArray(ordersArr) ? ordersArr : []);
      setTotalOrders(data.data?.total || ordersArr.length || 0);
      setTotalPages(
        data.data?.totalPages ||
          Math.ceil((data.data?.total || ordersArr.length) / ORDERS_PER_PAGE) ||
          1
      );
    } catch (err) {
      console.error("Fetch orders error:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [accessToken, activeTab, search, page]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    setPage(1);
  }, [activeTab, search]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = () => setOpenDropdown(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const updateOrderStatus = async (
    orderId: string,
    newStatus: string,
    event?: React.MouseEvent
  ) => {
    if (event) {
      event.stopPropagation();
    }
    setActionLoading(orderId);
    try {
      const res = await fetch(
        `${API_URL}/orders/admin/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );
      if (!res.ok) throw new Error("Failed to update status");
      await fetchOrders();
    } catch (err) {
      console.error("Update status error:", err);
      alert("Failed to update order status. Please try again.");
    } finally {
      setActionLoading(null);
      setOpenDropdown(null);
    }
  };

  const getStatusColor = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "pending") return "bg-amber-100 text-amber-700";
    if (s === "processing") return "bg-blue-100 text-blue-700";
    if (s === "shipped") return "bg-indigo-100 text-indigo-700";
    if (s === "delivered") return "bg-emerald-100 text-emerald-700";
    if (s === "cancelled") return "bg-red-100 text-red-700";
    return "bg-slate-100 text-slate-700";
  };

  const getPaymentColor = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "paid") return "bg-emerald-100 text-emerald-700";
    return "bg-amber-100 text-amber-700";
  };

  const getNextActions = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "pending")
      return [
        {
          label: "Mark Processing",
          status: "processing",
          icon: Package,
          color: "text-blue-600",
        },
        {
          label: "Mark Cancelled",
          status: "cancelled",
          icon: XCircle,
          color: "text-red-600",
        },
      ];
    if (s === "processing")
      return [
        {
          label: "Mark Shipped",
          status: "shipped",
          icon: Truck,
          color: "text-indigo-600",
        },
      ];
    if (s === "shipped")
      return [
        {
          label: "Mark Delivered",
          status: "delivered",
          icon: CheckCircle,
          color: "text-emerald-600",
        },
      ];
    return [];
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
            Orders
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {totalOrders} total orders
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex flex-wrap gap-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setActiveTab(tab.value);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.value
                ? "bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by order number or customer name..."
          className="w-full pl-11 pr-28 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-[var(--primary)] text-white text-sm font-semibold rounded-lg hover:bg-[var(--primary-container)] transition-colors"
        >
          Search
        </button>
      </form>

      {/* Orders Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    <ArrowUpDown size={12} /> Order #
                  </div>
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Customer
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Phone
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  City
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Items
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Total
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Payment
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Date
                </th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} className="py-20 text-center">
                    <Loader2 className="w-6 h-6 text-[var(--primary)] animate-spin mx-auto mb-2" />
                    <p className="text-sm text-slate-400">Loading orders...</p>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                        <Package size={28} className="text-slate-400" />
                      </div>
                      <p className="text-sm font-semibold text-slate-600">
                        No orders found
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Try adjusting your filters or search query
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const nextActions = getNextActions(order.status);
                  const isActionLoading = actionLoading === order.id;

                  return (
                    <tr
                      key={order.id}
                      className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <button
                          onClick={() =>
                            router.push(`/admin/orders/${order.id}`)
                          }
                          className="text-sm font-semibold text-[var(--primary)] hover:underline"
                        >
                          #{order.order_number}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 whitespace-nowrap">
                        {order.customer_name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">
                        {order.phone || "---"}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500 whitespace-nowrap">
                        {order.city || "---"}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 text-center">
                        {order.items?.length || 0}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap">
                        Rs. {Number(order.total_amount).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getPaymentColor(
                            order.payment_status
                          )}`}
                        >
                          {order.payment_status || "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(order.created_at).toLocaleDateString(
                          "en-PK",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              router.push(`/admin/orders/${order.id}`)
                            }
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[var(--primary)] hover:bg-sky-50 transition-colors"
                            title="View details"
                          >
                            <Eye size={16} />
                          </button>
                          {nextActions.length > 0 && (
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenDropdown(
                                    openDropdown === order.id
                                      ? null
                                      : order.id
                                  );
                                }}
                                disabled={isActionLoading}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
                                title="Quick actions"
                              >
                                {isActionLoading ? (
                                  <Loader2
                                    size={16}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <MoreHorizontal size={16} />
                                )}
                              </button>
                              {openDropdown === order.id && (
                                <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1">
                                  {nextActions.map((action) => {
                                    const ActionIcon = action.icon;
                                    return (
                                      <button
                                        key={action.status}
                                        onClick={(e) =>
                                          updateOrderStatus(
                                            order.id,
                                            action.status,
                                            e
                                          )
                                        }
                                        className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-medium ${action.color} hover:bg-slate-50 transition-colors`}
                                      >
                                        <ActionIcon size={14} />
                                        {action.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && orders.length > 0 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-200">
            <p className="text-xs text-slate-500">
              Showing {(page - 1) * ORDERS_PER_PAGE + 1} -{" "}
              {Math.min(page * ORDERS_PER_PAGE, totalOrders)} of {totalOrders}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <span className="px-3 py-2 text-sm font-bold text-slate-900">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
