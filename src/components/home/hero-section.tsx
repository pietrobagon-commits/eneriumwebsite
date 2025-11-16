"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById("product-lines");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-40"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          {/* Fallback Image */}
        </video>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-20 py-20 text-center md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Tagline */}
          <motion.div
            className="mb-6 flex flex-wrap items-center justify-center gap-2 font-heading text-sm font-bold tracking-widest text-accent sm:gap-4 sm:text-base md:mb-8 md:text-lg lg:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hidden h-px w-8 bg-accent sm:block md:w-12"></span>
            <span>REBUILD</span>
            <span className="text-white">.</span>
            <span>RELOAD</span>
            <span className="text-white">.</span>
            <span>REVIVE</span>
            <span className="hidden h-px w-8 bg-accent sm:block md:w-12"></span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="mb-6 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            ENERIUM
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mx-auto mb-8 max-w-3xl px-4 text-base text-gray-300 sm:text-lg md:mb-12 md:px-0 md:text-xl lg:text-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Integratori Premium con Ingredienti Brevettati
            <br className="hidden sm:block" />
            Formulazioni Scientificamente Avanzate per Atleti d&apos;Élite
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link href="/prodotti">
              <Button size="xl" variant="primary">
                Scopri i Prodotti
              </Button>
            </Link>
            <Link href="/scienza">
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                La Nostra Scienza
              </Button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-12 flex flex-wrap items-center justify-center gap-4 px-4 text-xs text-gray-400 sm:gap-6 md:mt-16 md:text-sm lg:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 flex-shrink-0 rounded-full bg-success"></div>
              <span className="whitespace-nowrap">Ingredienti Brevettati</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 flex-shrink-0 rounded-full bg-success"></div>
              <span className="whitespace-nowrap">Made in Italy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 flex-shrink-0 rounded-full bg-success"></div>
              <span className="whitespace-nowrap">Lab Tested</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 flex-shrink-0 rounded-full bg-success"></div>
              <span className="whitespace-nowrap">Spedizione 24/48h</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-white"
        onClick={scrollToProducts}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, repeatType: "reverse" }}
      >
        <ChevronDown className="h-8 w-8" />
      </motion.button>
    </section>
  );
}
