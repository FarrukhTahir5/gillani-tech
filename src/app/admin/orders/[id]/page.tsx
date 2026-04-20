"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  User,
  Phone,
  MapPin,
  CreditCard,
  Clock,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Save,
  Tag,
  FileText,
  AlertCircle,
  CheckCircle2,
  Circle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const STATUS_STEPS = ["pending", "processing", "shipped", "delivered"];

function OrderDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { accessToken } = useAuthStore();
  const orderId = params.id as string;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Admin actions state
  const [selectedStatus, setSelectedStatus] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [courierName, setCourierName] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchOrder = async () => {
    if (!accessToken || !orderId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/orders/admin/all?limit=1000`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) {
        // Fallback: try direct endpoint
        const res2 = await fetch(`${API_URL}/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!res2.ok) throw new Error("Failed to fetch order");
        const data2 = await res2.json();
        setOrder(data2.data || data2);
      } else {
        const data = await res.json();
        const ordersArr = data.data?.orders || data.data || [];
        const found = Array.isArray(ordersArr)
          ? ordersArr.find((o: any) => o.id === orderId)
          : null;
        if (found) {
          setOrder(found);
        } else {
          // Fallback
          const res2 = await fetch(`${API_URL}/orders/${orderId}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          if (!res2.ok) throw new Error("Order not found");
          const data2 = await res2.json();
          setOrder(data2.data || data2);
        }
      }
    } catch (err: any) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [accessToken, orderId]);

  useEffect(() => {
    if (order) {
      setSelectedStatus(order.status || "");
      setAdminNotes(order.admin_notes || order.notes || "");
      setTrackingNumber(order.tracking_number || "");
      setCourierName(order.courier_name || "");
    }
  }, [order]);

  const clearActionMessages = () => {
    setActionSuccess(null);
    setActionError(null);
  };

  const handleUpdateStatus = async () => {
    if (!selectedStatus) return;
    setActionLoading("status");
    clearActionMessages();
    try {
      const res = await fetch(`${API_URL}/orders/admin/${orderId}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ status: selectedStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      setActionSuccess("Status updated successfully");
      await fetchOrder();
    } catch (err) {
      setActionError("Failed to update status");
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveTracking = async () => {
    setActionLoading("tracking");
    clearActionMessages();
    try {
      const res = await fetch(`${API_URL}/orders/admin/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ status: order.status, tracking_number: trackingNumber, courier: courierName }),
      });
      if (!res.ok) throw new Error("Failed to save tracking info");
      setActionSuccess("Tracking info saved");
      await fetchOrder();
    } catch (err) {
      setActionError("Failed to save tracking info");
    } finally {
      setActionLoading(null);
    }
  };

  const handleMarkPaid = async () => {
    setActionLoading("payment");
    clearActionMessages();
    try {
      const res = await fetch(`${API_URL}/orders/admin/${orderId}/payment`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ payment_status: "paid" }),
      });
      if (!res.ok) throw new Error("Failed to update payment");
      setActionSuccess("Payment marked as paid");
      await fetchOrder();
    } catch (err) {
      setActionError("Failed to update payment status");
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveNotes = async () => {
    setActionLoading("notes");
    clearActionMessages();
    try {
      const res = await fetch(`${API_URL}/orders/admin/${orderId}/notes`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ admin_notes: adminNotes }),
      });
      if (!res.ok) throw new Error("Failed to save notes");
      setActionSuccess("Notes saved");
      await fetchOrder();
    } catch (err) {
      setActionError("Failed to save notes");
    } finally {
      setActionLoading(null);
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

  const getStepStatus = (step: string) => {
    if (!order) return "upcoming";
    const currentIdx = STATUS_STEPS.indexOf(order.status?.toLowerCase());
    const stepIdx = STATUS_STEPS.indexOf(step);
    if (order.status?.toLowerCase() === "cancelled") {
      return step === "pending" && order.status?.toLowerCase() === "cancelled"
        ? "cancelled"
        : "upcoming";
    }
    if (stepIdx < currentIdx) return "completed";
    if (stepIdx === currentIdx) return "current";
    return "upcoming";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-8 h-8 text-[var(--primary)] animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <AlertCircle size={40} className="text-red-400 mb-4" />
        <p className="text-lg font-semibold text-slate-900 mb-2">
          Order Not Found
        </p>
        <p className="text-sm text-slate-500 mb-6">
          {error || "The requested order could not be loaded."}
        </p>
        <button
          onClick={() => router.push("/admin/orders")}
          className="px-5 py-2.5 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-container)] transition-colors text-sm"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/orders")}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
              Order #{order.order_number}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Placed on{" "}
              {new Date(order.created_at).toLocaleDateString("en-PK", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
        <span
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${getStatusColor(
            order.status
          )}`}
        >
          {order.status}
        </span>
      </div>

      {/* Success/Error banners */}
      {actionSuccess && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700">
          <CheckCircle2 size={16} />
          {actionSuccess}
        </div>
      )}
      {actionError && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
          <AlertCircle size={16} />
          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Order info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Timeline */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-6">
              Order Timeline
            </h2>
            {order.status?.toLowerCase() === "cancelled" ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle size={20} className="text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-red-600">
                    Order Cancelled
                  </p>
                  <p className="text-xs text-slate-400">
                    This order has been cancelled
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                {STATUS_STEPS.map((step, idx) => {
                  const stepStatus = getStepStatus(step);
                  const stepIcons: Record<string, any> = {
                    pending: Clock,
                    processing: Package,
                    shipped: Truck,
                    delivered: CheckCircle,
                  };
                  const StepIcon = stepIcons[step] || Circle;

                  return (
                    <React.Fragment key={step}>
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            stepStatus === "completed"
                              ? "bg-emerald-100"
                              : stepStatus === "current"
                              ? "bg-[var(--primary)]/10 ring-2 ring-[var(--primary)]"
                              : "bg-slate-100"
                          }`}
                        >
                          {stepStatus === "completed" ? (
                            <CheckCircle
                              size={20}
                              className="text-emerald-500"
                            />
                          ) : stepStatus === "current" ? (
                            <StepIcon
                              size={20}
                              className="text-[var(--primary)]"
                            />
                          ) : (
                            <Circle size={20} className="text-slate-300" />
                          )}
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            stepStatus === "completed"
                              ? "text-emerald-600"
                              : stepStatus === "current"
                              ? "text-[var(--primary)]"
                              : "text-slate-400"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                      {idx < STATUS_STEPS.length - 1 && (
                        <div
                          className={`flex-1 h-0.5 mx-2 rounded ${
                            stepStatus === "completed"
                              ? "bg-emerald-300"
                              : "bg-slate-200"
                          }`}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                Order Items ({order.items?.length || 0})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="text-center px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="text-right px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Unit Price
                    </th>
                    <th className="text-right px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(order.items || []).map((item: any, idx: number) => (
                    <tr
                      key={item.id || idx}
                      className="border-b border-slate-50"
                    >
                      <td className="px-5 py-3">
                        <Link
                          href={`/product/${item.product?.slug || "#"}`}
                          className="text-sm font-semibold text-slate-900 hover:text-[var(--primary)] transition-colors"
                        >
                          {item.product?.name || item.product_name || "Product"}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-500">
                        {item.product?.sku || item.sku || "---"}
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-700 text-center">
                        {item.quantity}
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-700 text-right">
                        Rs. {Number(item.price || item.unit_price || 0).toLocaleString()}
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-slate-900 text-right">
                        Rs.{" "}
                        {Number(
                          (item.price || item.unit_price || 0) *
                            (item.quantity || 1)
                        ).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Order Totals */}
            <div className="p-6 border-t border-slate-200 bg-slate-50">
              <div className="max-w-xs ml-auto space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-slate-900 font-medium">
                    Rs.{" "}
                    {Number(
                      order.subtotal || order.total_amount - (order.shipping_cost || 0) + (order.discount || 0)
                    ).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="text-slate-900 font-medium">
                    Rs.{" "}
                    {Number(order.shipping_cost || order.shipping || 0).toLocaleString()}
                  </span>
                </div>
                {(order.discount || order.coupon_discount) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Discount</span>
                    <span className="text-emerald-600 font-medium">
                      - Rs.{" "}
                      {Number(
                        order.discount || order.coupon_discount || 0
                      ).toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-base border-t border-slate-200 pt-2">
                  <span className="font-bold text-slate-900">Grand Total</span>
                  <span className="font-extrabold text-[var(--primary)]">
                    Rs. {Number(order.total_amount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Customer info & Admin actions */}
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-4">
              Customer Info
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Name</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.customer_name ||
                      order.shipping_name ||
                      order.user?.name ||
                      "---"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Phone</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.phone || order.shipping_phone || "---"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Address</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.shipping_address || order.address || "---"}
                  </p>
                  <p className="text-sm text-slate-600">
                    {order.city || order.shipping_city || ""},{" "}
                    {order.shipping_province || order.province || ""}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    Payment Method
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.payment_method || "COD"}
                  </p>
                  <span
                    className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      order.payment_status?.toLowerCase() === "paid"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {order.payment_status || "Pending"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Actions */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900">Admin Actions</h2>

            {/* Update Status */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Update Status
              </label>
              <div className="flex gap-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="flex-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button
                  onClick={handleUpdateStatus}
                  disabled={actionLoading === "status"}
                  className="px-4 py-2.5 bg-[var(--primary)] text-white font-semibold rounded-xl text-sm hover:bg-[var(--primary-container)] transition-colors disabled:opacity-60"
                >
                  {actionLoading === "status" ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Save size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Tracking Number */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Tracking Info
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Tracking number"
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
              <input
                type="text"
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                placeholder="Courier name (e.g., TCS, Leopards)"
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
              <button
                onClick={handleSaveTracking}
                disabled={actionLoading === "tracking"}
                className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-50 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {actionLoading === "tracking" ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Truck size={14} />
                )}
                Save Tracking
              </button>
            </div>

            {/* Mark as Paid */}
            {order.payment_status?.toLowerCase() !== "paid" && (
              <button
                onClick={handleMarkPaid}
                disabled={actionLoading === "payment"}
                className="w-full py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-sm hover:bg-emerald-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {actionLoading === "payment" ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <CreditCard size={14} />
                )}
                Mark as Paid
              </button>
            )}

            {/* Admin Notes */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                <FileText size={12} /> Admin Notes
              </label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                placeholder="Add internal notes about this order..."
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all resize-none"
              />
              <button
                onClick={handleSaveNotes}
                disabled={actionLoading === "notes"}
                className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-50 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {actionLoading === "notes" ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Save size={14} />
                )}
                Save Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-[var(--primary)] animate-spin" />
        </div>
      }
    >
      <OrderDetailContent />
    </Suspense>
  );
}
