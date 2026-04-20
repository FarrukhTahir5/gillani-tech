"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/store/authStore";
import api from "@/lib/api";
import {
  Plus,
  Trash2,
  Loader2,
  FolderOpen,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Category {
  id: string;
  name: string;
  slug?: string;
  parent_id?: string | null;
  parent?: { id: string; name: string } | null;
  product_count?: number;
  _count?: { products: number };
  [key: string]: any;
}

export default function AdminCategoriesPage() {
  const { accessToken } = useAuthStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newParent, setNewParent] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      const cats = res.data.data?.categories || res.data.data || [];
      setCategories(Array.isArray(cats) ? cats : []);
    } catch (err: any) {
      console.error("Fetch categories error:", err);
      setError(err.response?.data?.error || "Failed to fetch categories");
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const clearMessages = () => {
    setSuccess(null);
    setError(null);
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setSubmitLoading(true);
    clearMessages();
    try {
      const body: any = { name: newName.trim() };
      if (newParent) body.parent_id = newParent;

      await api.post("/categories", body);
      setSuccess("Category created successfully");
      setNewName("");
      setNewParent("");
      await fetchCategories();
    } catch (err: any) {
      setError(err.response?.data?.error || err.response?.data?.message || "Failed to create category");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (categoryId: string) => {
    setDeleteLoading(categoryId);
    clearMessages();
    try {
      await api.delete(`/categories/${categoryId}`);
      setSuccess("Category deleted");
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      setDeleteConfirm(null);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to delete category");
    } finally {
      setDeleteLoading(null);
    }
  };

  const getProductCount = (cat: Category) =>
    cat.product_count || cat._count?.products || 0;

  // Top-level categories (no parent)
  const topLevel = categories.filter((c) => !c.parent_id);
  // All categories for parent dropdown
  const parentOptions = categories;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">
            Categories
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {categories.length} categories total
          </p>
        </div>
        <button
          onClick={fetchCategories}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Category Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Plus size={18} className="text-[var(--primary)]" />
            Add Category
          </h2>
          <form onSubmit={handleAddCategory} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Category Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Laser Printers"
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Parent Category (optional)
              </label>
              <select
                value={newParent}
                onChange={(e) => setNewParent(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
              >
                <option value="">None (Top-level)</option>
                {parentOptions.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={submitLoading || !newName.trim()}
              className="w-full py-3 bg-[var(--primary)] text-white font-bold rounded-xl hover:bg-[var(--primary-container)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2 text-sm"
            >
              {submitLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Plus size={16} />
              )}
              {submitLoading ? "Creating..." : "Create Category"}
            </button>
          </form>
        </div>

        {/* Categories List */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FolderOpen size={18} className="text-[var(--primary)]" />
              All Categories
            </h2>
          </div>
          {loading ? (
            <div className="py-20 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-[var(--primary)] animate-spin" />
            </div>
          ) : categories.length === 0 ? (
            <div className="py-20 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                <FolderOpen size={28} className="text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-600">
                No categories yet
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between px-5 py-4 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {cat.name}
                      </p>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-500">
                        {getProductCount(cat)} products
                      </span>
                    </div>
                    {cat.parent && (
                      <p className="text-xs text-slate-400 mt-0.5">
                        Parent: {cat.parent.name}
                      </p>
                    )}
                  </div>
                  <div>
                    {deleteConfirm === cat.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-600 font-medium">
                          Delete?
                        </span>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          disabled={deleteLoading === cat.id}
                          className="px-3 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-60"
                        >
                          {deleteLoading === cat.id ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            "Yes"
                          )}
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          clearMessages();
                          setDeleteConfirm(cat.id);
                        }}
                        className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete category"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
