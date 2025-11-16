"use client";

import { useState } from "react";
import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProductBySlug, products } from "@/data/products";
import { formatPrice, getProductLineBadge } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import toast from "react-hot-toast";
import { ProductCard } from "@/components/products/product-card";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "ingredients" | "usage" | "reviews">("description");

  const { addItem, openCart } = useCartStore();

  if (!product) {
    return (
      <main className="min-h-screen pt-24">
        <div className="container py-12 text-center">
          <h1 className="mb-4 font-heading text-3xl font-bold">Prodotto non trovato</h1>
          <Link href="/prodotti">
            <Button variant="primary">Torna ai Prodotti</Button>
          </Link>
        </div>
      </main>
    );
  }

  const selectedVariant = product.variants[selectedVariantIndex];
  const hasDiscount = selectedVariant.originalPrice && selectedVariant.originalPrice > selectedVariant.price;

  const relatedProducts = products
    .filter((p) => p.line === product.line && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      productName: product.name,
      variantName: selectedVariant.flavor || selectedVariant.size || "",
      image: product.images[0],
      price: selectedVariant.price,
      quantity,
      line: product.line,
    });

    toast.success(`${quantity}x ${product.name} aggiunto al carrello!`);
    setTimeout(() => openCart(), 300);
  };

  return (
    <main className="min-h-screen pt-24">
      <div className="container py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link href="/prodotti" className="hover:text-accent">Prodotti</Link>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        {/* Product Section */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
              <Image
                src={product.images[0] || "/placeholder-product.jpg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.slice(1, 4).map((image, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={image || "/placeholder-product.jpg"}
                    alt={`${product.name} ${i + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <Badge className={`mb-4 ${getProductLineBadge(product.line)}`}>
              {product.line.toUpperCase()}
            </Badge>

            <h1 className="mb-4 font-heading text-4xl font-bold">{product.name}</h1>

            {/* Rating */}
            <div className="mb-4 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviewCount} recensioni)
              </span>
            </div>

            <p className="mb-6 text-lg text-gray-700">{product.shortDescription}</p>

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="font-heading text-4xl font-bold">
                {formatPrice(selectedVariant.price)}
              </span>
              {hasDiscount && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(selectedVariant.originalPrice!)}
                </span>
              )}
            </div>

            {/* Variant Selector */}
            {product.variants.length > 1 && (
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium">
                  {product.variants[0].flavor ? "Gusto" : "Formato"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, index) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariantIndex(index)}
                      className={`rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all ${
                        index === selectedVariantIndex
                          ? "border-accent bg-accent text-black"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {variant.flavor || variant.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Quantità</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 font-bold transition-colors hover:border-gray-400"
                >
                  -
                </button>
                <span className="w-16 text-center text-xl font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 font-bold transition-colors hover:border-gray-400"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock */}
            {selectedVariant.stock < 10 && selectedVariant.stock > 0 && (
              <p className="mb-4 text-sm text-warning">
                Solo {selectedVariant.stock} disponibili!
              </p>
            )}

            {/* Actions */}
            <div className="mb-6 flex gap-3">
              <Button
                size="xl"
                variant="primary"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={selectedVariant.stock === 0}
              >
                <ShoppingCart className="h-5 w-5" />
                {selectedVariant.stock === 0 ? "Esaurito" : "Aggiungi al Carrello"}
              </Button>
              <Button size="xl" variant="outline" onClick={() => toast.success("Aggiunto ai preferiti!")}>
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="xl" variant="outline" onClick={() => toast.success("Link copiato!")}>
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Benefits */}
            <div className="space-y-2 rounded-lg bg-muted p-4">
              {["Ingredienti brevettati", "Made in Italy", "Spedizione 24-48h", "Garanzia qualità"].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-success" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="mb-8 flex gap-4 border-b border-gray-200">
            {(["description", "ingredients", "usage", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium uppercase tracking-wide transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-accent text-black"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {tab === "description" && "Descrizione"}
                {tab === "ingredients" && "Ingredienti"}
                {tab === "usage" && "Modalità d'uso"}
                {tab === "reviews" && `Recensioni (${product.reviewCount})`}
              </button>
            ))}
          </div>

          <div className="prose max-w-none">
            {activeTab === "description" && (
              <div>
                <p className="text-lg">{product.description}</p>
              </div>
            )}
            {activeTab === "ingredients" && (
              <div className="space-y-4">
                {product.ingredients.map((ing, i) => (
                  <div key={i} className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold">{ing.name}</h3>
                        {ing.description && <p className="mt-1 text-sm text-gray-600">{ing.description}</p>}
                      </div>
                      <div className="text-right">
                        <span className="font-bold">{ing.amount}</span>
                        {ing.isPatented && (
                          <Badge variant="success" className="ml-2">Brevettato</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "usage" && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-bold">Dosaggio</h3>
                  <p>{product.usage.dosage}</p>
                </div>
                <div>
                  <h3 className="mb-2 font-bold">Quando Assumerlo</h3>
                  <p>{product.usage.timing}</p>
                </div>
                <div>
                  <h3 className="mb-2 font-bold">Raccomandazioni</h3>
                  <ul className="list-inside list-disc space-y-1">
                    {product.usage.recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="text-center py-12">
                <p className="text-gray-600">Le recensioni saranno disponibili a breve.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-8 font-heading text-3xl font-bold">Prodotti Correlati</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
