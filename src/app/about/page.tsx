"use client";

import React from "react";
import {
  ShieldCheck,
  Truck,
  Headphones,
  RotateCcw,
  Users,
  Target,
  Award,
  Heart,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <Award size={14} />
            <span>About Us</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Built on Trust,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-200">
              Driven by Quality
            </span>
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Gillani Tech is your trusted partner for premium printers, computer
            accessories, and IT solutions across Pakistan.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
                Our <span className="text-[var(--primary)]">Story</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Gillani Tech started with a simple mission: to make genuine,
                high-quality tech products accessible to everyone in Pakistan.
                Founded by a team of passionate technology enthusiasts, we saw a
                gap in the market for reliable IT equipment at fair prices.
              </p>
              <p className="text-slate-600 leading-relaxed">
                From our humble beginnings as a small online store, we have grown
                into one of the most trusted names for printers, ink, toner, and
                computer accessories in the country. Our commitment to quality,
                transparency, and customer satisfaction drives every decision we
                make.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Today, we serve thousands of customers nationwide, from
                individual buyers to large organizations, delivering products
                that meet the highest standards of reliability and performance.
              </p>
            </div>
            <div className="bg-sky-50 rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-4">
              <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-3xl font-extrabold text-[var(--primary)]">
                    5K+
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Happy Customers
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-3xl font-extrabold text-[var(--primary)]">
                    500+
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Products Listed
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-3xl font-extrabold text-[var(--primary)]">
                    50+
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Trusted Brands
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-3xl font-extrabold text-[var(--primary)]">
                    3+
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Years of Service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="bg-gradient-to-br from-[var(--primary)] to-blue-800 rounded-3xl p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[40%] h-full bg-white/10 blur-[80px] -rotate-12 translate-x-1/2" />
            <div className="relative z-10 max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest">
                <Target size={14} />
                <span>Our Mission</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
                Empowering Pakistan with Reliable Technology
              </h2>
              <p className="text-blue-100/70 leading-relaxed">
                Our mission is to bridge the gap between world-class technology
                and Pakistani consumers. We believe everyone deserves access to
                genuine, high-quality IT products without overpaying. We
                carefully curate every product in our catalog, ensuring it meets
                strict quality standards before reaching your doorstep.
              </p>
              <p className="text-blue-100/70 leading-relaxed">
                We are committed to building long-term relationships with our
                customers through honest pricing, expert support, and a seamless
                shopping experience from browse to delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Why Choose{" "}
              <span className="text-[var(--primary)]">Gillani Tech</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Here is what sets us apart from the rest.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "100% Genuine Products",
                desc: "Every product we sell is sourced from authorized distributors. No fakes, no compromises.",
              },
              {
                icon: Truck,
                title: "Fast Nationwide Delivery",
                desc: "We ship across Pakistan with tracked delivery. Orders over Rs. 50,000 ship free.",
              },
              {
                icon: Headphones,
                title: "Expert Technical Support",
                desc: "Our team of tech experts is available to help you choose and troubleshoot products.",
              },
              {
                icon: RotateCcw,
                title: "Hassle-Free Returns",
                desc: "Not satisfied? Return within 7 days for a full refund. No questions asked.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[var(--background)] border border-slate-200 rounded-2xl p-6 space-y-4 hover:border-[var(--primary)]/30 hover:shadow-lg hover:shadow-slate-100 transition-all group"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                  <item.icon size={22} />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
              Our <span className="text-[var(--primary)]">Values</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: "Customer First",
                desc: "Every decision starts with what is best for our customers. Your satisfaction is our top priority.",
              },
              {
                icon: ShieldCheck,
                title: "Integrity",
                desc: "Honest pricing, transparent policies, and genuine products. We build trust through actions.",
              },
              {
                icon: Users,
                title: "Community",
                desc: "We are building more than a store. We are creating a community of tech enthusiasts across Pakistan.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[var(--primary)] mx-auto">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
