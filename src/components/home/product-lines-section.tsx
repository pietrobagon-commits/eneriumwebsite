"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, Heart, Shield } from "lucide-react";

const productLines = [
  {
    name: "PERFORMANCE",
    slug: "performance",
    color: "performance",
    gradient: "from-performance-dark to-performance-light",
    icon: Zap,
    description: "Massimizza forza, energia e risultati",
    products: ["Pre-Workout", "Intra-Workout", "Post-Workout"],
  },
  {
    name: "DAILY ESSENTIALS",
    slug: "daily",
    color: "daily",
    gradient: "from-daily-dark to-daily-light",
    icon: Heart,
    description: "Salute e benessere quotidiano",
    products: ["Multivitaminici", "Omega-3", "Creatina"],
  },
  {
    name: "HEALTH & LONGEVITY",
    slug: "longevity",
    color: "longevity",
    gradient: "from-longevity-dark to-longevity-light",
    icon: Shield,
    description: "Longevità e ottimizzazione cellulare",
    products: ["NMN", "Antiossidanti", "Supporto Metabolico"],
  },
];

export function ProductLinesSection() {
  return (
    <section id="product-lines" className="section bg-white">
      <div className="container">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            Le Nostre Linee
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600 md:text-lg">
            Tre linee scientificamente formulate per supportare ogni aspetto della tua performance e salute
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {productLines.map((line, index) => {
            const Icon = line.icon;
            return (
              <motion.div
                key={line.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/prodotti?line=${line.slug}`}>
                  <motion.div
                    className={`group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br ${line.gradient} p-6 text-white shadow-xl transition-all md:p-8`}
                    whileHover={{
                      scale: 1.02,
                      y: -8,
                      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                    }}
                    style={{ perspective: "1000px" }}
                  >
                    {/* Icon */}
                    <div className="mb-4 md:mb-6">
                      <div className="inline-flex rounded-full bg-white/20 p-3 backdrop-blur-sm md:p-4">
                        <Icon className="h-6 w-6 md:h-8 md:w-8" />
                      </div>
                    </div>

                    {/* Line Name */}
                    <h3 className="mb-2 font-heading text-xl font-bold uppercase tracking-wide md:mb-3 md:text-2xl">
                      {line.name}
                    </h3>

                    {/* Description */}
                    <p className="mb-4 text-sm text-white/90 md:mb-6 md:text-base">{line.description}</p>

                    {/* Products List */}
                    <div className="mb-6 space-y-2">
                      {line.products.map((product) => (
                        <div
                          key={product}
                          className="flex items-center gap-2 text-sm text-white/80"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
                          <span>{product}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Button
                      variant="outline"
                      className="w-full border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-black"
                    >
                      Esplora la Linea
                    </Button>

                    {/* Decorative Element */}
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl transition-all group-hover:scale-150"></div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
