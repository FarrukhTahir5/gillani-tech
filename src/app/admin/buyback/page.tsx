"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/store/authStore";
import {
  RotateCcw,
  RefreshCw,
  Loader2,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  DollarSign,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const STATUS_TABS = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Reviewed", value: "reviewed" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
];

interface BuybackRequest {
  id: string;
  product_name: string;
  condition: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  status: string;
  offered_price: number | null;
  original_price: number | null;
  description: string;
  images?: string[];
  created_at: string;
  updated_at?: string;
  [key: string]: any;
}

export default function AdminBuybackPage() {
  const { accessToken } = useAuthStore();
  const [requests, setRequests] = useState<BuybackRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Inline edit state
  const [editPrice, setEditPrice] = useState("");
  const [editStatus, setEditStatus] = useState("");

  const fetchRequests = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeTab) params.set("status", activeTab);

      const res = await fetch(
        `${API_URL}/buyback/admin/all?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (!res.ok) throw new Error("Failed to fetch buyback requests");
      const data = await res.json();
      const reqs = data.data?.requests || data.data || [];
      setRequests(Array.isArray(reqs) ? reqs : []);
    } catch (err) {
      console.error("Fetch buyback error:", err);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, [accessToken, activeTab]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleExpand = (req: BuybackRequest) => {
    if (expandedId === req.id) {
      setExpandedId(null);
    } else {
      setExpandedId(req.id);
      setEditPrice(req.offered_price?.toString() || "");
      setEditStatus(req.status || "");
    }
  };

  const clearMessages = () => {
    setSuccess(null);
    setError(null);
  };

  const handleUpdateRequest = async (reqId: string) => {
    setActionLoading(reqId);
    clearMessages();
    try {
      const body: any = {};
      if (editStatus) body.status = editStatus;
      if (editPrice) body.offered_price = Number(editPrice);

      const res = await fetch(`${API_URL}/buyback/admin/${reqId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to update request");
      setSuccess("Buyback request updated");
      await fetchRequests();
      setExpandedId(null);
    } catch (err) {
      setError("Failed to update request");
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "pending") return "bg-amber-100 text-amber-700";
    if (s === "reviewed") return "bg-blue-100 text-blue-700";
    if (s === "accepted") return "bg-emerald-100 text-emerald-700";
    if (s === "rejected") return "bg-red-100 text-red-700";
    return "bg-slate-100 text-slate-700";
  };

  const getStatusIcon = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "pending") return Clock;
    if (s === "reviewed") return AlertCircle;
    if (s === "accepted") return CheckCircle;
    if (s === "rejected") return XCircle;
    return Clock;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
            Buyback Requests
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {requests.length} requests total
          </p>
        </div>
        <button
          onClick={fetchRequests}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Messages */}
      {success && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700">
          <CheckCircle size={16} />
          {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex flex-wrap gap-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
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

      {/* Requests List */}
      <div className="space-y-3">
        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl py-20 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-[var(--primary)] animate-spin mr-2" />
            <span className="text-sm text-slate-400">
              Loading requests...
            </span>
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl py-20 flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
              <RotateCcw size={28} className="text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-600">
              No buyback requests found
            </p>
          </div>
        ) : (
          requests.map((req) => {
            const isExpanded = expandedId === req.id;
            const StatusIcon = getStatusIcon(req.status);
            return (
              <div
                key={req.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
              >
                {/* Row header */}
                <button
                  onClick={() => handleExpand(req)}
                  className="w-full flex items-center justify-between p-5 hover:bg-slate-50/50 transition-colors text-left"
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <RotateCcw size={18} className="text-slate-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {req.product_name || "Unknown Product"}
                        </p>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(
                            req.status
                          )}`}
                        >
                          {req.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-500">
                          {req.customer_name || req.customer_email || "---"}
                        </span>
                        <span className="text-xs text-slate-300">|</span>
                        <span className="text-xs text-slate-500">
                          {req.condition || "---"}
                        </span>
                        <span className="text-xs text-slate-300">|</span>
                        <span className="text-xs text-slate-500">
                          {new Date(req.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {req.offered_price ? (
                        <p className="text-sm font-bold text-[var(--primary)]">
                          Rs. {Number(req.offered_price).toLocaleString()}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-400">No offer yet</p>
                      )}
                    </div>
                  </div>
                  <div className="ml-3 flex-shrink-0">
                    {isExpanded ? (
                      <ChevronUp size={18} className="text-slate-400" />
                    ) : (
                      <ChevronDown size={18} className="text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-0 border-t border-slate-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5">
                      {/* Request details */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-slate-900">
                          Request Details
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Customer</span>
                            <span className="text-slate-900 font-medium">
                              {req.customer_name || "---"}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Email</span>
                            <span className="text-slate-900 font-medium">
                              {req.customer_email || "---"}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Phone</span>
                            <span className="text-slate-900 font-medium">
                              {req.customer_phone || "---"}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Condition</span>
                            <span className="text-slate-900 font-medium capitalize">
                              {req.condition || "---"}
                            </span>
                          </div>
                          {req.original_price && (
                            <div className="flex justify-between">
                              <span className="text-slate-500">
                                Original Price
                              </span>
                              <span className="text-slate-900 font-medium">
                                Rs.{" "}
                                {Number(req.original_price).toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>
                        {req.description && (
                          <div>
                            <p className="text-xs text-slate-400 font-medium mb-1">
                              Description
                            </p>
                            <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3">
                              {req.description}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Admin actions */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-slate-900">
                          Update Request
                        </h3>
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                              Status
                            </label>
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value)}
                              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
                            >
                              <option value="pending">Pending</option>
                              <option value="reviewed">Reviewed</option>
                              <option value="accepted">Accepted</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                              <DollarSign size={12} /> Offered Price (Rs.)
                            </label>
                            <input
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              placeholder="Enter offered price"
                              min="0"
                              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
                            />
                          </div>
                          <button
                            onClick={() => handleUpdateRequest(req.id)}
                            disabled={actionLoading === req.id}
                            className="w-full py-2.5 bg-[var(--primary)] text-white font-semibold rounded-xl text-sm hover:bg-[var(--primary-container)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                          >
                            {actionLoading === req.id ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Save size={14} />
                            )}
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
