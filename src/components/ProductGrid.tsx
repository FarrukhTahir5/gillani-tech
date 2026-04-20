"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import { PackageOpen, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function ProductGrid() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/products`);
      setProducts(response.data.data);
    } catch (err) {
      console.error("Fetch Products Error:", err);
      setError("Failed to load products. Using sample data for now.");
      // Fallback sample data if needed, but we'll try to use real data first
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <Loader2 className="w-12 h-12 text-sky-500 animate-spin mb-4" />
        <p className="text-slate-400 font-medium">Discovering latest tech...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-slate-900/50 border border-slate-800 rounded-3xl border-dashed">
        <PackageOpen className="w-16 h-16 text-slate-700 mb-6" />
        <h3 className="text-xl font-bold text-white mb-2">Inventory Loading...</h3>
        <p className="text-slate-400 max-w-sm text-center">
          Our store is being stocked. Check back in a few minutes for the latest tech arrivals.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
