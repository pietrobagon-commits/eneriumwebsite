"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartSlideOver() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getShipping,
    getTotal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();
  const freeShippingThreshold = 50;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Slide Over Panel */}
          <motion.div
            className="fixed right-0 top-0 z-50 h-full w-full bg-white shadow-2xl sm:w-[480px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <h2 className="font-heading text-2xl font-bold">
                  Carrello ({items.length})
                </h2>
                <button
                  onClick={closeCart}
                  className="rounded-full p-2 transition-colors hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              {subtotal > 0 && subtotal < freeShippingThreshold && (
                <div className="border-b border-gray-200 px-6 py-4">
                  <div className="mb-2 text-sm text-gray-600">
                    Aggiungi <span className="font-bold text-black">{formatPrice(freeShippingThreshold - subtotal)}</span> per la spedizione gratuita!
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                    <motion.div
                      className="h-full bg-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressToFreeShipping}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              )}

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag className="mb-4 h-16 w-16 text-gray-300" />
                    <p className="mb-2 text-lg font-medium text-gray-900">
                      Il tuo carrello è vuoto
                    </p>
                    <p className="mb-6 text-sm text-gray-500">
                      Inizia ad aggiungere i tuoi prodotti preferiti!
                    </p>
                    <Link href="/prodotti">
                      <Button variant="primary" onClick={closeCart}>
                        Scopri i Prodotti
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.productId}-${item.variantId}`}
                        className="flex gap-4 rounded-lg border border-gray-200 p-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                      >
                        {/* Image */}
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                          <Image
                            src={item.image || "/placeholder-product.jpg"}
                            alt={item.productName}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between">
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {item.productName}
                              </h3>
                              {item.variantName && (
                                <p className="text-sm text-gray-500">
                                  {item.variantName}
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() =>
                                removeItem(item.productId, item.variantId)
                              }
                              className="text-gray-400 hover:text-error"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 transition-colors hover:bg-gray-100"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 transition-colors hover:bg-gray-100"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="font-heading text-lg font-bold">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-gray-200 px-6 py-4">
                  <div className="mb-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotale</span>
                      <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Spedizione</span>
                      <span className="font-medium">
                        {shipping === 0 ? (
                          <span className="text-success">Gratis</span>
                        ) : (
                          formatPrice(shipping)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2 text-base">
                      <span className="font-bold">Totale</span>
                      <span className="font-heading text-xl font-bold">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <Link href="/checkout">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full"
                      onClick={closeCart}
                    >
                      Procedi al Checkout
                    </Button>
                  </Link>

                  <Link href="/prodotti">
                    <Button
                      variant="outline"
                      size="lg"
                      className="mt-2 w-full"
                      onClick={closeCart}
                    >
                      Continua lo Shopping
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
