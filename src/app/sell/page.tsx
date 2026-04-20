"use client";

import React, { useState } from "react";
import axios from "axios";
import {
  ArrowRight,
  CheckCircle,
  Loader2,
  Package,
  DollarSign,
  ShieldCheck,
  Truck,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function SellPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    item_type: "",
    brand_model: "",
    condition: "",
    description: "",
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await axios.post(`${API_URL}/buyback`, form);
      setIsSuccess(true);
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-6 shadow-lg shadow-slate-100">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Request Submitted!
          </h2>
          <p className="text-slate-500">
            Thank you for your sell request. Our team will review your item and
            get back to you within 24 hours with a quote.
          </p>
          <div className="bg-slate-50 rounded-2xl p-5 space-y-3 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Item</span>
              <span className="text-slate-900 font-semibold">
                {form.brand_model || form.item_type}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Condition</span>
              <span className="text-slate-900 font-semibold capitalize">
                {form.condition}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Status</span>
              <span className="text-emerald-600 font-bold">Under Review</span>
            </div>
          </div>
          <button
            onClick={() => {
              setIsSuccess(false);
              setForm({
                item_type: "",
                brand_model: "",
                condition: "",
                description: "",
                name: "",
                email: "",
                phone: "",
              });
            }}
            className="w-full py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white font-bold rounded-xl transition-all active:scale-95"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <DollarSign size={14} />
            <span>Trade-In Program</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Sell Your Used Tech to Us
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Got old printers, laptops, or accessories lying around? Turn them
            into cash. Get a fair quote within 24 hours.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                step: "01",
                title: "Submit Your Item",
                desc: "Fill in the details about your used tech",
              },
              {
                icon: DollarSign,
                step: "02",
                title: "Get a Quote",
                desc: "We review and send you a fair price quote",
              },
              {
                icon: Truck,
                step: "03",
                title: "Ship & Get Paid",
                desc: "Send us the item and receive your payment",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[var(--primary)]">
                  <item.icon size={24} />
                </div>
                <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-widest">
                  Step {item.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-lg shadow-slate-100">
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                Submit Your Item
              </h2>
              <p className="text-slate-500 text-sm">
                Fill out the form below and we will get back to you with a quote.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Item Type */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">
                  Item Type
                </label>
                <select
                  name="item_type"
                  value={form.item_type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm cursor-pointer"
                >
                  <option value="">Select item type</option>
                  <option value="printer">Printer</option>
                  <option value="laptop">Laptop</option>
                  <option value="desktop">Desktop PC</option>
                  <option value="monitor">Monitor</option>
                  <option value="keyboard">Keyboard</option>
                  <option value="mouse">Mouse</option>
                  <option value="ink_toner">Ink / Toner Cartridge</option>
                  <option value="cable">Cable / Adapter</option>
                  <option value="storage">Storage (HDD/SSD/USB)</option>
                  <option value="networking">Networking Equipment</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Brand & Model */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">
                  Brand & Model
                </label>
                <input
                  type="text"
                  name="brand_model"
                  value={form.brand_model}
                  onChange={handleChange}
                  required
                  placeholder="e.g. HP LaserJet Pro M404dn"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
                />
              </div>

              {/* Condition */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">
                  Condition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["excellent", "good", "fair", "poor"].map((cond) => (
                    <label
                      key={cond}
                      className={`flex items-center justify-center gap-2 px-4 py-3 border rounded-xl cursor-pointer transition-all text-sm font-medium ${
                        form.condition === cond
                          ? "border-[var(--primary)] bg-sky-50 text-[var(--primary)]"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="condition"
                        value={cond}
                        checked={form.condition === cond}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span className="capitalize">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Describe the item's condition, age, accessories included, any issues..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm resize-none"
                />
              </div>

              {/* Divider */}
              <div className="border-t border-slate-100 pt-6">
                <h3 className="text-sm font-bold text-slate-900 mb-4">
                  Your Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Muhammad Ali"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+92 300 1234567"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Request
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
