"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { getFeaturedProducts } from "@/data/products";

export function FeaturedProductsSection() {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <h2 className="mb-3 font-heading text-3xl font-bold md:mb-4 md:text-4xl lg:text-5xl">
              Prodotti in Evidenza
            </h2>
            <p className="max-w-2xl text-base text-gray-600 md:text-lg">
              I nostri best-seller scelti da migliaia di atleti
            </p>
          </div>
          <Link href="/prodotti" className="hidden md:block">
            <Button variant="outline" size="lg">
              Vedi Tutti i Prodotti
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/prodotti">
            <Button variant="outline" size="lg">
              Vedi Tutti i Prodotti
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
