import { HeroSection } from "@/components/home/hero-section";
import { ProductLinesSection } from "@/components/home/product-lines-section";
import { FeaturedProductsSection } from "@/components/home/featured-products-section";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductLinesSection />
      <FeaturedProductsSection />

      {/* Science & Quality Section */}
      <section className="section bg-muted">
        <div className="container">
          <div className="mb-12 text-center md:mb-16">
            <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
              Scienza e Qualità
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600 md:text-lg">
              Ogni prodotto ENERIUM è frutto di ricerca scientifica avanzata e ingredienti brevettati
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {[
              { title: "GMP Certified", description: "Produzione certificata GMP" },
              { title: "ISO 9001", description: "Standard qualità internazionali" },
              { title: "Lab Tested", description: "Testato in laboratorio indipendente" },
              { title: "Made in Italy", description: "Orgogliosamente italiano" },
            ].map((cert, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg md:p-8"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent md:mb-4 md:h-16 md:w-16">
                  <span className="text-xl font-bold text-black md:text-2xl">{i + 1}</span>
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold md:text-xl">{cert.title}</h3>
                <p className="text-sm text-gray-600 md:text-base">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section bg-black text-white">
        <div className="container text-center">
          <h2 className="mb-3 font-heading text-3xl font-bold md:mb-4 md:text-4xl lg:text-5xl">
            10,000+ Atleti ci hanno scelto
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base text-gray-400 md:mb-12 md:text-lg">
            Unisciti alla community di atleti che hanno scelto l&apos;eccellenza
          </p>

          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 md:p-8">
              <div className="mb-2 text-3xl font-bold text-accent md:text-4xl">4.8/5</div>
              <p className="text-sm text-gray-400 md:text-base">Rating medio</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 md:p-8">
              <div className="mb-2 text-3xl font-bold text-accent md:text-4xl">24-48h</div>
              <p className="text-sm text-gray-400 md:text-base">Spedizione veloce</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 md:p-8">
              <div className="mb-2 text-3xl font-bold text-accent md:text-4xl">100%</div>
              <p className="text-sm text-gray-400 md:text-base">Garanzia qualità</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
