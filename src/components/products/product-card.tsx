"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, getProductLineBadge } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, openCart } = useCartStore();

  const defaultVariant = product.variants[0];
  const hasDiscount = defaultVariant.originalPrice && defaultVariant.originalPrice > defaultVariant.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: product.id,
      variantId: defaultVariant.id,
      productName: product.name,
      variantName: defaultVariant.flavor || defaultVariant.size || "",
      image: product.images[0],
      price: defaultVariant.price,
      quantity: 1,
      line: product.line,
    });

    toast.success("Prodotto aggiunto al carrello!", {
      duration: 2000,
      position: "bottom-right",
    });

    setTimeout(() => openCart(), 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/prodotti/${product.slug}`}>
        <motion.div
          className="group relative h-full overflow-hidden rounded-xl border border-border bg-white transition-all"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ y: -4, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
        >
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-50">
            <Image
              src={product.images[0] || "/placeholder-product.jpg"}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />

            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              {product.isNew && (
                <Badge variant="new">NEW</Badge>
              )}
              {product.isBestSeller && (
                <Badge variant="bestseller">BEST SELLER</Badge>
              )}
              {product.isLimited && (
                <Badge variant="error">LIMITED</Badge>
              )}
              {hasDiscount && (
                <Badge variant="warning">
                  -{Math.round(((defaultVariant.originalPrice! - defaultVariant.price) / defaultVariant.originalPrice!) * 100)}%
                </Badge>
              )}
            </div>

            {/* Wishlist Button */}
            <motion.button
              className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-gray-100"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.preventDefault();
                toast.success("Aggiunto ai preferiti!");
              }}
            >
              <Heart className="h-5 w-5 text-gray-700" />
            </motion.button>

            {/* Quick Add to Cart - Appears on Hover */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 p-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                size="sm"
                variant="primary"
                className="w-full shadow-lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4" />
                Aggiungi al Carrello
              </Button>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4 md:p-5 lg:p-6">
            {/* Product Line Badge */}
            <Badge
              className={`mb-2 ${getProductLineBadge(product.line)}`}
            >
              {product.line.toUpperCase()}
            </Badge>

            {/* Product Name */}
            <h3 className="mb-2 font-heading text-base font-bold leading-tight text-black transition-colors group-hover:text-accent md:text-lg lg:text-xl">
              {product.name}
            </h3>

            {/* Short Description */}
            <p className="mb-3 line-clamp-2 text-xs text-gray-600 md:text-sm">
              {product.shortDescription}
            </p>

            {/* Rating */}
            <div className="mb-3 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-xl font-bold text-black md:text-2xl">
                {formatPrice(defaultVariant.price)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-500 line-through md:text-sm">
                  {formatPrice(defaultVariant.originalPrice!)}
                </span>
              )}
            </div>

            {/* Stock Indicator */}
            {defaultVariant.stock < 10 && defaultVariant.stock > 0 && (
              <p className="mt-2 text-xs text-warning">
                Solo {defaultVariant.stock} rimasti!
              </p>
            )}
            {defaultVariant.stock === 0 && (
              <p className="mt-2 text-xs text-error">Esaurito</p>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
