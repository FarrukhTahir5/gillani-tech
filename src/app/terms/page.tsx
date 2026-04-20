"use client";

import React from "react";
import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <FileText size={14} />
            <span>Legal</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-lg shadow-slate-100 space-y-8">
            <p className="text-xs text-slate-400">
              Last updated: April 9, 2026
            </p>

            {/* 1. Acceptance of Terms */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                1. Acceptance of Terms
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                By accessing and using the Gillani Tech website
                (gillanitech.com) and services, you accept and agree to be bound
                by these Terms of Service. If you do not agree to these terms,
                please do not use our website or services. These terms apply to
                all visitors, users, customers, and others who access or use our
                platform.
              </p>
            </div>

            {/* 2. Use of Services */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                2. Use of Services
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                You agree to use our services only for lawful purposes and in
                accordance with these Terms. You must not use our platform in any
                way that violates any applicable federal, provincial, or local
                law or regulation. You are responsible for maintaining the
                confidentiality of your account credentials and for all
                activities that occur under your account.
              </p>
            </div>

            {/* 3. Account Registration */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                3. Account Registration
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                To place orders and access certain features, you may need to
                create an account. You agree to provide accurate, current, and
                complete information during registration and to update such
                information to keep it accurate, current, and complete. You must
                be at least 18 years old to create an account. You are
                responsible for safeguarding your password and for all activities
                conducted under your account.
              </p>
            </div>

            {/* 4. Products and Pricing */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                4. Products and Pricing
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All product prices are listed in Pakistani Rupees (PKR) and are
                inclusive of applicable taxes unless stated otherwise. We reserve
                the right to modify prices at any time without prior notice.
                Prices at the time of order placement will be honored. We strive
                to display accurate product information, including images,
                descriptions, and specifications, but we do not guarantee that
                all information is entirely error-free. In the event of a pricing
                error, we reserve the right to cancel any orders placed at the
                incorrect price.
              </p>
            </div>

            {/* 5. Orders and Payment */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                5. Orders and Payment
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                By placing an order, you make an offer to purchase the selected
                products. All orders are subject to acceptance and availability.
                We reserve the right to refuse or cancel any order for any
                reason, including suspected fraud, unauthorized transactions, or
                violations of these Terms. Accepted payment methods include Cash
                on Delivery (COD) and online payments via Credit or Debit Card.
                Payment must be made in full before products are shipped, unless
                paying via COD.
              </p>
            </div>

            {/* 6. Shipping and Delivery */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                6. Shipping and Delivery
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We ship products across Pakistan through reputable courier
                services. Estimated delivery times are provided as guidance and
                may vary depending on your location, courier availability, and
                other factors beyond our control. Gillani Tech is not liable for
                delays caused by courier services, natural disasters, or other
                force majeure events. Risk of loss and title for items purchased
                pass to you upon delivery of the items to the carrier.
              </p>
            </div>

            {/* 7. Returns and Refunds */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                7. Returns and Refunds
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We offer a 7-day return policy from the date of delivery for
                products that are defective, damaged, or incorrect. Returned
                items must be in their original packaging with all accessories
                and documentation included. Refunds will be processed within 5-7
                business days after we receive and inspect the returned product.
                Shipping costs for returns due to our error (wrong or defective
                item) will be borne by Gillani Tech. Returns for buyer's remorse
                may incur a restocking fee.
              </p>
            </div>

            {/* 8. Buyback / Sell Program */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                8. Buyback / Sell Program
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our buyback program allows you to sell your used tech equipment
                to Gillani Tech. By submitting a buyback request, you agree to
                provide accurate information about the item's condition and
                specifications. Price quotes are estimates and may be adjusted
                after physical inspection of the item. Gillani Tech reserves the
                right to reject any buyback submission. Payment for accepted
                items will be made via bank transfer within 3-5 business days of
                inspection.
              </p>
            </div>

            {/* 9. Intellectual Property */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                9. Intellectual Property
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All content on the Gillani Tech website, including text,
                graphics, logos, images, and software, is the property of
                Gillani Tech or its content suppliers and is protected by
                intellectual property laws. You may not reproduce, distribute,
                modify, or create derivative works from any content on this
                website without our express written permission.
              </p>
            </div>

            {/* 10. Limitation of Liability */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                10. Limitation of Liability
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                To the maximum extent permitted by law, Gillani Tech shall not be
                liable for any indirect, incidental, special, consequential, or
                punitive damages arising from your use of our services. Our total
                liability to you for any claims arising out of or relating to
                these Terms or our services shall not exceed the amount you paid
                to Gillani Tech for the specific product or service giving rise
                to the claim.
              </p>
            </div>

            {/* 11. Governing Law */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                11. Governing Law
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                These Terms of Service shall be governed by and construed in
                accordance with the laws of Pakistan. Any disputes arising from
                these Terms or your use of our services shall be resolved through
                binding arbitration in Islamabad, Pakistan, or in the courts of
                Islamabad, at our discretion.
              </p>
            </div>

            {/* 12. Changes to Terms */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                12. Changes to Terms
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We reserve the right to update or modify these Terms of Service
                at any time without prior notice. Changes will be effective
                immediately upon posting on the website. Your continued use of
                our services after any changes constitutes acceptance of the
                updated Terms. We encourage you to review this page periodically
                for the latest information.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <h2 className="text-lg font-extrabold text-slate-900">
                Contact Us
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you have any questions about these Terms of Service, please
                contact us at{" "}
                <a
                  href="mailto:support@gillanitech.com"
                  className="text-[var(--primary)] font-semibold hover:underline"
                >
                  support@gillanitech.com
                </a>{" "}
                or call us at{" "}
                <span className="font-semibold text-slate-900">
                  +92 300 1234567
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
