"use client";

import React, { useState } from "react";
import axios from "axios";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle,
  Clock,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await axios.post(`${API_URL}/contact`, form);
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

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <Mail size={14} />
            <span>Contact Us</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Have a question, need help with an order, or want to discuss a bulk
            purchase? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Phone,
                title: "Phone",
                detail: "+92 300 1234567",
                sub: "Mon-Sat, 9am - 8pm PKT",
              },
              {
                icon: Mail,
                title: "Email",
                detail: "support@gillanitech.com",
                sub: "We reply within 24 hours",
              },
              {
                icon: MapPin,
                title: "Address",
                detail: "Blue Area, Islamabad",
                sub: "Pakistan",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp",
                detail: "+92 300 1234567",
                sub: "Quick responses on chat",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[var(--background)] border border-slate-200 rounded-2xl p-6 text-center space-y-3 hover:border-[var(--primary)]/30 hover:shadow-lg hover:shadow-slate-100 transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[var(--primary)] mx-auto">
                  <item.icon size={22} />
                </div>
                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-[var(--primary)]">
                  {item.detail}
                </p>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-lg shadow-slate-100">
            {isSuccess ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center">
                  <CheckCircle size={40} className="text-emerald-500" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Message Sent!
                </h2>
                <p className="text-slate-500 max-w-md mx-auto">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white font-bold rounded-xl transition-all active:scale-95"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-slate-500 text-sm">
                    Fill out the form and we will respond as soon as possible.
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-900">
                        Your Name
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
                      <label className="text-sm font-semibold text-slate-900">
                        Email Address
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
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-900">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-900">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      required
                      placeholder="Tell us more about your inquiry..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm resize-none"
                    />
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
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">
              Business <span className="text-[var(--primary)]">Hours</span>
            </h2>
            <p className="text-slate-500 text-sm">
              We are here to help during these hours.
            </p>
          </div>
          <div className="max-w-md mx-auto bg-[var(--background)] border border-slate-200 rounded-2xl overflow-hidden">
            {[
              { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
              { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
              { day: "Sunday", hours: "Closed" },
            ].map((row, i) => (
              <div
                key={row.day}
                className={`flex items-center justify-between px-6 py-4 ${
                  i !== 2 ? "border-b border-slate-200" : ""
                }`}
              >
                <span className="text-sm font-semibold text-slate-900">
                  {row.day}
                </span>
                <span className="text-sm text-slate-500 flex items-center gap-2">
                  <Clock size={14} />
                  {row.hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
