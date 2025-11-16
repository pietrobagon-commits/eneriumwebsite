"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/data/products";
import type { ProductLine } from "@/types";

export default function ProductsPage() {
  const [selectedLine, setSelectedLine] = useState<ProductLine | "all">("all");
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc" | "newest">("popular");

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = selectedLine === "all"
      ? products
      : products.filter((p) => p.line === selectedLine);

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.variants[0].price - b.variants[0].price;
        case "price-desc":
          return b.variants[0].price - a.variants[0].price;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "popular":
        default:
          return b.reviewCount - a.reviewCount;
      }
    });

    return sorted;
  }, [selectedLine, sortBy]);

  return (
    <main className="min-h-screen pt-24">
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="mb-4 font-heading text-4xl font-bold md:text-5xl">
            Tutti i Prodotti
          </h1>
          <p className="text-lg text-gray-600">
            Scopri la nostra gamma completa di integratori premium
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Line Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedLine("all")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedLine === "all"
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Tutti
            </button>
            <button
              onClick={() => setSelectedLine("performance")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedLine === "performance"
                  ? "bg-performance text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Performance
            </button>
            <button
              onClick={() => setSelectedLine("daily")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedLine === "daily"
                  ? "bg-daily text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Daily Essentials
            </button>
            <button
              onClick={() => setSelectedLine("longevity")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedLine === "longevity"
                  ? "bg-longevity text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Health & Longevity
            </button>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="popular">Più Popolari</option>
            <option value="newest">Novità</option>
            <option value="price-asc">Prezzo: Basso → Alto</option>
            <option value="price-desc">Prezzo: Alto → Basso</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAndSortedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Empty State */}
        {filteredAndSortedProducts.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-600">
              Nessun prodotto trovato con i filtri selezionati.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
