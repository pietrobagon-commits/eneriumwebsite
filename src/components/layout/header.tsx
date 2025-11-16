"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { CartSlideOver } from "./cart-slideover";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Prodotti", href: "/prodotti" },
  { name: "Performance", href: "/prodotti?line=performance" },
  { name: "Daily Essentials", href: "/prodotti?line=daily" },
  { name: "Longevity", href: "/prodotti?line=longevity" },
  { name: "Chi Siamo", href: "/chi-siamo" },
  { name: "Contatti", href: "/contatti" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isOpen, toggleCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed left-0 right-0 top-0 z-50 transition-all ${
          scrolled
            ? "bg-white/95 shadow-md backdrop-blur-md"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <nav className="container mx-auto flex items-center justify-between py-4 md:py-5 lg:py-6">
          {/* Logo */}
          <Link href="/" className="z-50">
            <motion.div
              className="font-heading text-xl font-bold tracking-tight md:text-2xl lg:text-3xl"
              whileHover={{ scale: 1.05 }}
            >
              <span className={scrolled ? "text-black" : "text-white"}>
                ENERIUM
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navigation.slice(0, 6).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-accent lg:text-base ${
                  scrolled ? "text-gray-700" : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search - Desktop only */}
            <button
              className={`hidden transition-colors hover:text-accent lg:block ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Account - Desktop only */}
            <Link href="/account">
              <button
                className={`hidden transition-colors hover:text-accent lg:block ${
                  scrolled ? "text-gray-700" : "text-white"
                }`}
              >
                <User className="h-5 w-5" />
              </button>
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className={`relative transition-colors hover:text-accent ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <motion.span
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-black"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden ${scrolled ? "text-gray-700" : "text-white"}`}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="border-t border-gray-200 bg-white py-6">
                <div className="container">
                  <div className="flex flex-col space-y-4">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-base font-medium text-gray-700 transition-colors hover:text-accent"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/account"
                      className="text-base font-medium text-gray-700 transition-colors hover:text-accent"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Il Mio Account
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Cart Slide Over */}
      <CartSlideOver />
    </>
  );
}
