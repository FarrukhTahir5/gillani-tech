"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
  category: string;
};

const faqs: FAQ[] = [
  {
    category: "Orders & Shipping",
    question: "How do I place an order?",
    answer:
      "Browse our products on the Shop page, add items to your cart, and proceed to checkout. You will need to create an account or log in, provide your shipping details, and choose a payment method (Cash on Delivery or Credit/Debit Card). Once confirmed, you will receive an order confirmation via email.",
  },
  {
    category: "Orders & Shipping",
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash on Delivery (COD) and online payments via Credit or Debit Card processed securely through Stripe. COD is available for orders up to Rs. 200,000.",
  },
  {
    category: "Orders & Shipping",
    question: "How long does delivery take?",
    answer:
      "Delivery times vary by location. For major cities (Islamabad, Lahore, Karachi, Rawalpindi), delivery usually takes 2-3 business days. For other areas, delivery may take 4-7 business days. You will receive tracking information once your order is shipped.",
  },
  {
    category: "Orders & Shipping",
    question: "Do you offer free shipping?",
    answer:
      "Yes! We offer free shipping on all orders above Rs. 50,000. For orders below that amount, a flat shipping fee of Rs. 250 applies nationwide.",
  },
  {
    category: "Returns & Warranty",
    question: "What is your return policy?",
    answer:
      "We offer a 7-day hassle-free return policy. If you receive a defective or incorrect product, you can initiate a return within 7 days of delivery. The item must be in its original packaging with all accessories included. Contact our support team to start the return process.",
  },
  {
    category: "Returns & Warranty",
    question: "Do your products come with a warranty?",
    answer:
      "Yes, all products sold by Gillani Tech come with the manufacturer's original warranty, typically 1 year. Printers and some accessories may have extended warranty periods. The specific warranty details are mentioned on each product page.",
  },
  {
    category: "Sell / Buyback",
    question: "How does the Sell / Buyback program work?",
    answer:
      "Visit our Sell page and fill out the form with details about your used tech (printers, laptops, accessories, etc.). Our team will review your submission and send you a price quote within 24 hours. If you accept the quote, ship the item to us and receive your payment via bank transfer.",
  },
  {
    category: "Sell / Buyback",
    question: "What items do you accept for buyback?",
    answer:
      "We accept a wide range of used tech including printers, laptops, desktop PCs, monitors, keyboards, mice, networking equipment, storage devices, ink and toner cartridges, and various cables and adapters. Items must be in working condition (fair or better).",
  },
  {
    category: "Account & Support",
    question: "How do I track my order?",
    answer:
      "Log in to your account and go to Dashboard > Orders. You will see all your orders with their current status and tracking information. You can also contact our support team via WhatsApp or email for order updates.",
  },
  {
    category: "Account & Support",
    question: "How can I contact customer support?",
    answer:
      "You can reach us through multiple channels: call us at +92 300 1234567, email support@gillanitech.com, or message us on WhatsApp. Our support team is available Monday through Saturday, 9 AM to 8 PM PKT. We typically respond within a few hours during business hours.",
  },
];

const categories = [...new Set(faqs.map((f) => f.category))];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <HelpCircle size={14} />
            <span>FAQ</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Find answers to common questions about orders, shipping, returns, and
            more.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8">
          {/* Search */}
          <div className="relative mb-4">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] text-sm"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeCategory === "All"
                  ? "bg-[var(--primary)] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-[var(--primary)] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 border-dashed rounded-2xl">
              <HelpCircle size={40} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                No matching questions
              </h3>
              <p className="text-slate-500 text-sm">
                Try a different search term or category.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all hover:border-slate-300"
                  >
                    <button
                      onClick={() => toggle(index)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-sm font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        isOpen ? "max-h-96" : "max-h-0"
                      }`}
                    >
                      <div className="px-6 pb-5 pt-0">
                        <div className="border-t border-slate-100 pt-4">
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-3">
            Still Have Questions?
          </h2>
          <p className="text-slate-500 max-w-md mx-auto mb-6">
            Could not find what you were looking for? Our support team is ready
            to help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white font-bold rounded-xl transition-all active:scale-95"
          >
            Contact Support
          </a>
        </div>
      </section>
    </div>
  );
}
