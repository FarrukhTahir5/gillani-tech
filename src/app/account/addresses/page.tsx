"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import {
  MapPin,
  Plus,
  Trash2,
  Star,
  Loader2,
  ChevronLeft,
  Phone,
  User,
  Building,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Address {
  id: string;
  label?: string;
  full_name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  province?: string;
  postal_code?: string;
  is_default: boolean;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { accessToken, isAuthenticated } = useAuthStore();
  const router = useRouter();

  const [form, setForm] = useState({
    label: "",
    full_name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    province: "",
    postal_code: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }
    fetchAddresses();
  }, [isAuthenticated]);

  const fetchAddresses = async () => {
    try {
      const res = await axios.get(`${API_URL}/addresses`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setAddresses(res.data.data || []);
    } catch {
      setError("Failed to load addresses");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await axios.post(`${API_URL}/addresses`, form, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setForm({ label: "", full_name: "", phone: "", line1: "", line2: "", city: "", province: "", postal_code: "" });
      setShowForm(false);
      fetchAddresses();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to add address");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/addresses/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      fetchAddresses();
    } catch {}
  };

  const handleSetDefault = async (id: string) => {
    try {
      await axios.put(`${API_URL}/addresses/${id}/default`, null, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      fetchAddresses();
    } catch {}
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <button
          onClick={() => router.push("/account")}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6"
        >
          <ChevronLeft size={16} /> Back to Account
        </button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Shipping Addresses</h1>
            <p className="text-sm text-slate-500 mt-1">Manage your delivery addresses</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[var(--primary)] text-white font-bold rounded-xl hover:bg-[var(--primary-container)] transition-colors text-sm"
          >
            <Plus size={16} /> Add Address
          </button>
        </div>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Add Form */}
        {showForm && (
          <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 space-y-4">
            <h3 className="font-bold text-slate-900">New Address</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                placeholder="Label (e.g. Home, Office)"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Full Name *"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                required
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Phone *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                required
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Address Line 1 *"
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
                required
                className="sm:col-span-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Address Line 2"
                value={form.line2}
                onChange={(e) => setForm({ ...form, line2: e.target.value })}
                className="sm:col-span-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Province"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
              <input
                placeholder="Postal Code"
                value={form.postal_code}
                onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-[var(--primary)] text-white font-bold rounded-xl hover:bg-[var(--primary-container)] transition-colors text-sm disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Address"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Address List */}
        {addresses.length === 0 ? (
          <div className="py-16 bg-white border border-slate-200 rounded-2xl border-dashed text-center">
            <MapPin size={40} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">No addresses saved</h3>
            <p className="text-sm text-slate-500">Add a shipping address to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`bg-white rounded-2xl border p-5 transition-all ${
                  addr.is_default ? "border-[var(--primary)] ring-1 ring-[var(--primary)]/20" : "border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-slate-900">{addr.full_name}</span>
                      {addr.label && (
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-semibold rounded-md">
                          {addr.label}
                        </span>
                      )}
                      {addr.is_default && (
                        <span className="px-2 py-0.5 bg-sky-50 text-[var(--primary)] text-xs font-bold rounded-md flex items-center gap-1">
                          <Star size={10} fill="currentColor" /> Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
                    <p className="text-sm text-slate-600">
                      {addr.city}{addr.province ? `, ${addr.province}` : ""} {addr.postal_code || ""}
                    </p>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                      <Phone size={12} /> {addr.phone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!addr.is_default && (
                      <button
                        onClick={() => handleSetDefault(addr.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-[var(--primary)] hover:bg-sky-50 rounded-lg transition-colors"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(addr.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
