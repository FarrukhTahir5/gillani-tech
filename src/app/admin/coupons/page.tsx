"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/store/authStore";
import {
  Plus,
  Tag,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  min_order: number;
  usage_limit: number | null;
  usage_count: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
  [key: string]: any;
}

export default function AdminCouponsPage() {
  const { accessToken } = useAuthStore();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [formCode, setFormCode] = useState("");
  const [formType, setFormType] = useState("percentage");
  const [formValue, setFormValue] = useState("");
  const [formMinOrder, setFormMinOrder] = useState("");
  const [formUsageLimit, setFormUsageLimit] = useState("");
  const [formExpiresAt, setFormExpiresAt] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  const fetchCoupons = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/coupons`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to fetch coupons");
      const data = await res.json();
      const couponArr = data.data?.coupons || data.data || [];
      setCoupons(Array.isArray(couponArr) ? couponArr : []);
    } catch (err) {
      console.error("Fetch coupons error:", err);
      setCoupons([]);
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  const clearMessages = () => {
    setSuccess(null);
    setError(null);
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    clearMessages();
    try {
      const body: any = {
        code: formCode.toUpperCase().trim(),
        type: formType,
        value: Number(formValue),
      };
      if (formMinOrder) body.min_order = Number(formMinOrder);
      if (formUsageLimit) body.usage_limit = Number(formUsageLimit);
      if (formExpiresAt) body.expires_at = formExpiresAt;

      const res = await fetch(`${API_URL}/coupons`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create coupon");
      }
      setSuccess("Coupon created successfully");
      resetForm();
      await fetchCoupons();
    } catch (err: any) {
      setError(err.message || "Failed to create coupon");
    } finally {
      setFormLoading(false);
    }
  };

  const resetForm = () => {
    setFormCode("");
    setFormType("percentage");
    setFormValue("");
    setFormMinOrder("");
    setFormUsageLimit("");
    setFormExpiresAt("");
    setShowForm(false);
  };

  const toggleActive = async (coupon: Coupon) => {
    setActionLoading(coupon.id);
    clearMessages();
    try {
      const res = await fetch(`${API_URL}/coupons/${coupon.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ is_active: !coupon.is_active }),
      });
      if (!res.ok) throw new Error("Failed to toggle coupon");
      setCoupons((prev) =>
        prev.map((c) =>
          c.id === coupon.id ? { ...c, is_active: !c.is_active } : c
        )
      );
    } catch (err) {
      setError("Failed to update coupon status");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (couponId: string) => {
    if (!confirm("Are you sure you want to delete this coupon?")) return;
    setActionLoading(couponId);
    clearMessages();
    try {
      const res = await fetch(`${API_URL}/coupons/${couponId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to delete coupon");
      setSuccess("Coupon deleted");
      setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    } catch (err) {
      setError("Failed to delete coupon");
    } finally {
      setActionLoading(null);
    }
  };

  const isExpired = (coupon: Coupon) => {
    if (!coupon.expires_at) return false;
    return new Date(coupon.expires_at) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
            Coupons
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {coupons.length} coupons total
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchCoupons}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[var(--primary)] text-white font-semibold rounded-xl text-sm hover:bg-[var(--primary-container)] transition-colors"
          >
            <Plus size={16} />
            {showForm ? "Cancel" : "Create Coupon"}
          </button>
        </div>
      </div>

      {/* Messages */}
      {success && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700">
          <CheckCircle2 size={16} />
          {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Create Coupon Form */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Tag size={18} className="text-[var(--primary)]" />
            Create New Coupon
          </h2>
          <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Coupon Code *
              </label>
              <input
                type="text"
                value={formCode}
                onChange={(e) => setFormCode(e.target.value.toUpperCase())}
                placeholder="SUMMER2025"
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Discount Type *
              </label>
              <select
                value={formType}
                onChange={(e) => setFormType(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (Rs.)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Discount Value *
              </label>
              <input
                type="number"
                value={formValue}
                onChange={(e) => setFormValue(e.target.value)}
                placeholder={formType === "percentage" ? "10" : "500"}
                required
                min="0"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Min Order Amount
              </label>
              <input
                type="number"
                value={formMinOrder}
                onChange={(e) => setFormMinOrder(e.target.value)}
                placeholder="1000"
                min="0"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Usage Limit
              </label>
              <input
                type="number"
                value={formUsageLimit}
                onChange={(e) => setFormUsageLimit(e.target.value)}
                placeholder="Unlimited"
                min="1"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Expiry Date
              </label>
              <input
                type="date"
                value={formExpiresAt}
                onChange={(e) => setFormExpiresAt(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 bg-white border border-slate-200 text-slate-600 font-semibold rounded-xl text-sm hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formLoading}
                className="px-5 py-3 bg-[var(--primary)] text-white font-bold rounded-xl text-sm hover:bg-[var(--primary-container)] transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {formLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Plus size={16} />
                )}
                Create Coupon
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Coupons Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Code
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Value
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Min Order
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Usage
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Expires
                </th>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-20 text-center">
                    <Loader2 className="w-6 h-6 text-[var(--primary)] animate-spin mx-auto mb-2" />
                    <p className="text-sm text-slate-400">
                      Loading coupons...
                    </p>
                  </td>
                </tr>
              ) : coupons.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                        <Tag size={28} className="text-slate-400" />
                      </div>
                      <p className="text-sm font-semibold text-slate-600">
                        No coupons yet
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Create your first coupon to offer discounts
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => {
                  const expired = isExpired(coupon);
                  return (
                    <tr
                      key={coupon.id}
                      className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${
                        expired ? "opacity-60" : ""
                      }`}
                    >
                      <td className="px-5 py-3">
                        <span className="text-sm font-bold text-slate-900 font-mono">
                          {coupon.code}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-600 capitalize">
                        {coupon.type}
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-slate-900">
                        {coupon.type === "percentage"
                          ? `${coupon.value}%`
                          : `Rs. ${Number(coupon.value).toLocaleString()}`}
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-600">
                        {coupon.min_order
                          ? `Rs. ${Number(coupon.min_order).toLocaleString()}`
                          : "---"}
                      </td>
                      <td className="px-5 py-3 text-sm text-slate-600">
                        {coupon.usage_count || 0}
                        {coupon.usage_limit
                          ? ` / ${coupon.usage_limit}`
                          : " (unlimited)"}
                      </td>
                      <td className="px-5 py-3">
                        <button
                          onClick={() => toggleActive(coupon)}
                          disabled={actionLoading === coupon.id}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 ${
                            coupon.is_active && !expired
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {actionLoading === coupon.id ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : coupon.is_active && !expired ? (
                            <Eye size={12} />
                          ) : (
                            <EyeOff size={12} />
                          )}
                          {expired
                            ? "Expired"
                            : coupon.is_active
                            ? "Active"
                            : "Inactive"}
                        </button>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-500 whitespace-nowrap">
                        {coupon.expires_at
                          ? new Date(coupon.expires_at).toLocaleDateString()
                          : "Never"}
                      </td>
                      <td className="px-5 py-3">
                        <button
                          onClick={() => handleDelete(coupon.id)}
                          disabled={actionLoading === coupon.id}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                          title="Delete coupon"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
