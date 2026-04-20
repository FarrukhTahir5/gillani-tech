"use client";

import React, { useState, useEffect, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  DollarSign,
  Package,
  FileText,
  Settings2,
  Image as ImageIcon,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import api from "@/lib/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface Spec {
  label: string;
  value: string;
}

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { accessToken } = useAuthStore();

  // Basic Info
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brand, setBrand] = useState("");
  const [modelNumber, setModelNumber] = useState("");
  const [sku, setSku] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [description, setDescription] = useState("");

  // Pricing & Inventory
  const [price, setPrice] = useState("");
  const [comparePrice, setComparePrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  // Specs & Images
  const [specs, setSpecs] = useState<Spec[]>([{ label: "", value: "" }]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [existingImages, setExistingImages] = useState<any[]>([]);

  // UI State
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [productRes, categoriesRes] = await Promise.all([
        api.get(`/products/${id}`),
        api.get(`/categories`),
      ]);

      const product = productRes.data.data;
      setCategories(categoriesRes.data.data || categoriesRes.data || []);

      // Set fields
      setName(product.name || "");
      setCategoryId(product.category_id || "");
      setBrand(product.brand || "");
      setModelNumber(product.model_number || "");
      setSku(product.sku || "");
      setShortDesc(product.short_desc || "");
      setDescription(product.description || "");
      setPrice(String(product.price || ""));
      setComparePrice(String(product.compare_price || ""));
      setCostPrice(String(product.cost_price || ""));
      setStockQuantity(String(product.stock_quantity || ""));
      setIsActive(product.is_active);
      setIsFeatured(product.is_featured);
      setExistingImages(product.images || []);
      
      if (product.specs && product.specs.length > 0) {
        setSpecs(product.specs.map((s: any) => ({ label: s.label, value: s.value })));
      } else {
        setSpecs([{ label: "", value: "" }]);
      }

      if (product.images && product.images.length > 0) {
        const url = product.images[0].url;
        setImagePreview(url.startsWith("http") ? url : `${API_URL_BASE}${url}`);
      }
    } catch (err) {
      console.error("Fetch data error:", err);
      setError("Failed to load product data.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addSpec = () => setSpecs([...specs, { label: "", value: "" }]);
  const removeSpec = (index: number) => setSpecs(specs.filter((_, i) => i !== index));
  const updateSpec = (index: number, field: keyof Spec, value: string) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = value;
    setSpecs(newSpecs);
  };

  const generateSlug = (val: string) => {
    return val
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price || !stockQuantity) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("slug", generateSlug(name));
      formData.append("category_id", categoryId); // Can be empty
      formData.append("brand", brand);
      formData.append("model_number", modelNumber);
      formData.append("sku", sku);
      formData.append("short_desc", shortDesc);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("compare_price", comparePrice);
      formData.append("cost_price", costPrice);
      formData.append("stock_quantity", stockQuantity);
      formData.append("is_active", String(isActive));
      formData.append("is_featured", String(isFeatured));

      const filteredSpecs = specs.filter((s) => s.label.trim() && s.value.trim());
      formData.append("specs", JSON.stringify(filteredSpecs));

      if (imageFile) {
        formData.append("images", imageFile);
      }

      await api.put(`/products/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      router.push("/admin/products");
    } catch (err: any) {
      console.error("Update product error:", err);
      setError(err.response?.data?.error || err.response?.data?.message || "Failed to update product.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200">
        <Loader2 className="w-10 h-10 text-[var(--primary)] animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-extrabold text-slate-900">Edit Product</h1>
        </div>
        <button
          form="product-form"
          type="submit"
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--primary)] text-white font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50"
        >
          {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          {isSaving ? "Updating..." : "Update Product"}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm animate-shake">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <form id="product-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Basic Info & Description */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <FileText size={18} className="text-[var(--primary)]" />
              <h2 className="font-bold text-slate-900">Basic Information</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., HP LaserJet Pro"
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g., HP"
                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Model</label>
                  <input
                    type="text"
                    value={modelNumber}
                    onChange={(e) => setModelNumber(e.target.value)}
                    placeholder="e.g., M404dn"
                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">SKU</label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="GT-PRN-001"
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Short Description</label>
                <textarea
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="A brief summary of the product..."
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed specifications and features..."
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none min-h-[160px]"
                />
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <Settings2 size={18} className="text-[var(--primary)]" />
                <h2 className="font-bold text-slate-900">Specifications</h2>
              </div>
              <button
                type="button"
                onClick={addSpec}
                className="text-xs font-bold text-[var(--primary)] hover:opacity-80 transition-all flex items-center gap-1"
              >
                <Plus size={14} />
                Add Spec
              </button>
            </div>

            <div className="space-y-3">
              {specs.map((spec, index) => (
                <div key={index} className="flex gap-3 group">
                  <input
                    type="text"
                    value={spec.label}
                    onChange={(e) => updateSpec(index, "label", e.target.value)}
                    placeholder="Label (e.g. Print Speed)"
                    className="flex-1 px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg outline-none text-sm"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => updateSpec(index, "value", e.target.value)}
                    placeholder="Value (e.g. 40 ppm)"
                    className="flex-1 px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg outline-none text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpec(index)}
                    disabled={specs.length === 1}
                    className="p-2.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 disabled:hidden transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar */}
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <DollarSign size={18} className="text-[var(--primary)]" />
              <h2 className="font-bold text-slate-900">Pricing & Stock</h2>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Selling Price *</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Compare Price</label>
                <input
                  type="number"
                  value={comparePrice}
                  onChange={(e) => setComparePrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Quantity *</label>
                <input
                  type="number"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
                  required
                />
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <Package size={18} className="text-[var(--primary)]" />
              <h2 className="font-bold text-slate-900">Classification</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl outline-none text-sm"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <label className="text-sm font-semibold text-slate-700">Is Active</label>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-5 h-5 accent-[var(--primary)]"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <label className="text-sm font-semibold text-slate-700">Is Featured</label>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-5 h-5 accent-[var(--primary)]"
                />
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <ImageIcon size={18} className="text-[var(--primary)]" />
              <h2 className="font-bold text-slate-900">Product Image</h2>
            </div>

            <div className="space-y-4">
              {imagePreview && (
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-slate-100 shadow-inner group">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(existingImages.length > 0 ? existingImages[0].url : null);
                    }}
                    className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur rounded-lg shadow-sm text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              
              <label className="flex flex-col items-center justify-center gap-2 w-full p-8 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 hover:border-[var(--primary)]/50 transition-all">
                <Plus size={24} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-500">
                  {imageFile ? "Change Image" : "Upload New Image"}
                </span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
              <p className="text-[10px] text-center text-slate-400">
                JPG, PNG or WEBP up to 5MB
              </p>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}
