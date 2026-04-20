import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/seo/Analytics";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gillani Tech — Premium Printers & Computer Accessories",
    template: "%s | Gillani Tech",
  },
  description:
    "Shop genuine printers, ink, toner, cables, keyboards, mice and IT accessories at Gillani Tech. Fast delivery across Pakistan.",
  keywords: ["printers", "computer accessories", "ink", "toner", "Pakistan", "Gillani Tech"],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Gillani Tech",
    title: "Gillani Tech — Premium Printers & Computer Accessories",
    description: "Shop genuine printers, ink, toner, cables, keyboards, mice and IT accessories.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      </head>
      <body 
        className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]"
        suppressHydrationWarning
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
