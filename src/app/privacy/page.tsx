"use client";

import React from "react";
import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-[var(--primary)] to-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-widest mb-6">
            <Shield size={14} />
            <span>Legal</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-blue-100/70 text-lg max-w-2xl mx-auto">
            Your privacy matters to us. Learn how we collect, use, and protect
            your personal information.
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

            {/* Introduction */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                Introduction
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gillani Tech ("we," "us," or "our") is committed to protecting
                your personal information and your right to privacy. This Privacy
                Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website gillanitech.com, make
                purchases, or interact with our services. Please read this policy
                carefully. If you do not agree with the terms of this Privacy
                Policy, please do not access our website.
              </p>
            </div>

            {/* 1. Information We Collect */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                1. Information We Collect
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="text-sm text-slate-600 leading-relaxed space-y-2 list-disc list-inside">
                <li>
                  <span className="font-semibold text-slate-900">
                    Personal Information:
                  </span>{" "}
                  Name, email address, phone number, shipping address, and
                  billing address when you create an account or place an order.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Payment Information:
                  </span>{" "}
                  Credit/debit card details are processed securely through our
                  payment provider (Stripe) and are not stored on our servers.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Buyback Information:
                  </span>{" "}
                  Item details, condition descriptions, and contact information
                  you provide when submitting a sell/buyback request.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Communication Data:
                  </span>{" "}
                  Messages you send through our contact form, email, or WhatsApp
                  support.
                </li>
              </ul>
            </div>

            {/* 2. Automatically Collected Information */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                2. Automatically Collected Information
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                When you visit our website, we may automatically collect certain
                information about your device, including your IP address,
                browser type, operating system, referring URLs, and browsing
                behavior on our site. We use cookies and similar tracking
                technologies to collect this information. This data helps us
                improve our website performance, understand user preferences, and
                provide a better shopping experience.
              </p>
            </div>

            {/* 3. How We Use Your Information */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                3. How We Use Your Information
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We use the information we collect for the following purposes:
              </p>
              <ul className="text-sm text-slate-600 leading-relaxed space-y-2 list-disc list-inside">
                <li>
                  To process and fulfill your orders, including shipping and
                  delivery.
                </li>
                <li>
                  To communicate with you about your orders, account, and
                  customer support inquiries.
                </li>
                <li>
                  To process buyback requests and issue payments for accepted
                  items.
                </li>
                <li>
                  To send you promotional emails and newsletters (only if you
                  have opted in).
                </li>
                <li>
                  To improve our website, products, and services based on user
                  feedback and analytics.
                </li>
                <li>
                  To detect, prevent, and address fraud, unauthorized
                  transactions, and other illegal activities.
                </li>
                <li>To comply with applicable laws and regulations.</li>
              </ul>
            </div>

            {/* 4. Sharing of Information */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                4. Sharing of Information
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We do not sell, trade, or rent your personal information to third
                parties. We may share your information only in the following
                circumstances:
              </p>
              <ul className="text-sm text-slate-600 leading-relaxed space-y-2 list-disc list-inside">
                <li>
                  <span className="font-semibold text-slate-900">
                    Service Providers:
                  </span>{" "}
                  We share information with trusted third-party service providers
                  who assist us in operating our website, processing payments,
                  and delivering orders (e.g., Stripe for payments, courier
                  services for shipping).
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Legal Requirements:
                  </span>{" "}
                  We may disclose your information if required by law, court
                  order, or governmental regulation.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Business Transfers:
                  </span>{" "}
                  In the event of a merger, acquisition, or sale of assets, your
                  information may be transferred as part of that transaction.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    With Your Consent:
                  </span>{" "}
                  We may share your information with your explicit consent.
                </li>
              </ul>
            </div>

            {/* 5. Data Security */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                5. Data Security
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We implement appropriate technical and organizational security
                measures to protect your personal information against
                unauthorized access, alteration, disclosure, or destruction.
                These measures include encrypted data transmission (SSL/TLS),
                secure server infrastructure, and restricted access to personal
                data. However, no method of transmission over the Internet or
                electronic storage is 100% secure, and we cannot guarantee
                absolute security.
              </p>
            </div>

            {/* 6. Cookies */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                6. Cookies and Tracking Technologies
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our website uses cookies and similar tracking technologies to
                enhance your browsing experience. Cookies are small data files
                stored on your device that help us remember your preferences,
                understand how you use our site, and serve relevant content. You
                can control cookie preferences through your browser settings.
                Disabling cookies may affect the functionality of certain
                features on our website.
              </p>
            </div>

            {/* 7. Your Rights */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                7. Your Rights
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Depending on your location, you may have the following rights
                regarding your personal information:
              </p>
              <ul className="text-sm text-slate-600 leading-relaxed space-y-2 list-disc list-inside">
                <li>
                  The right to access and receive a copy of your personal data.
                </li>
                <li>
                  The right to correct inaccurate or incomplete personal data.
                </li>
                <li>
                  The right to request deletion of your personal data, subject
                  to legal obligations.
                </li>
                <li>
                  The right to withdraw consent for marketing communications at
                  any time.
                </li>
                <li>
                  The right to lodge a complaint with a data protection
                  authority.
                </li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                To exercise any of these rights, please contact us at{" "}
                <a
                  href="mailto:support@gillanitech.com"
                  className="text-[var(--primary)] font-semibold hover:underline"
                >
                  support@gillanitech.com
                </a>
                .
              </p>
            </div>

            {/* 8. Data Retention */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                8. Data Retention
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We retain your personal information only for as long as necessary
                to fulfill the purposes for which it was collected, including to
                satisfy any legal, accounting, or reporting requirements. Order
                and transaction records are retained for a minimum of 3 years for
                tax and legal compliance. Account data is retained until you
                request deletion or your account is inactive for more than 2
                years.
              </p>
            </div>

            {/* 9. Children's Privacy */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                9. Children's Privacy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our services are not intended for children under the age of 18.
                We do not knowingly collect personal information from children.
                If we become aware that we have collected personal data from a
                child, we will take steps to delete such information promptly. If
                you believe we have inadvertently collected information from a
                child, please contact us immediately.
              </p>
            </div>

            {/* 10. Changes to This Policy */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                10. Changes to This Policy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may update this Privacy Policy from time to time. The updated
                version will be indicated by a revised "Last updated" date and
                the new policy will be effective as soon as it is accessible. We
                encourage you to review this Privacy Policy periodically to stay
                informed about how we are protecting your information. Your
                continued use of our services after any changes constitutes
                acceptance of the updated policy.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <h2 className="text-lg font-extrabold text-slate-900">
                Contact Us
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you have any questions or concerns about this Privacy Policy or
                our data practices, please contact us:
              </p>
              <ul className="text-sm text-slate-600 leading-relaxed space-y-1 list-disc list-inside">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:support@gillanitech.com"
                    className="text-[var(--primary)] font-semibold hover:underline"
                  >
                    support@gillanitech.com
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <span className="font-semibold text-slate-900">
                    +92 300 1234567
                  </span>
                </li>
                <li>
                  Address: Blue Area, Islamabad, Pakistan
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
