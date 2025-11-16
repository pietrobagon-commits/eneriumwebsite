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
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl">
              Scienza e Qualità
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Ogni prodotto ENERIUM è frutto di ricerca scientifica avanzata e ingredienti brevettati
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "GMP Certified", description: "Produzione certificata GMP" },
              { title: "ISO 9001", description: "Standard qualità internazionali" },
              { title: "Lab Tested", description: "Testato in laboratorio indipendente" },
              { title: "Made in Italy", description: "Orgogliosamente italiano" },
            ].map((cert, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-8 text-center shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                  <span className="text-2xl font-bold text-black">{i + 1}</span>
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold">{cert.title}</h3>
                <p className="text-gray-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section bg-black text-white">
        <div className="container text-center">
          <h2 className="mb-4 font-heading text-4xl font-bold md:text-5xl">
            10,000+ Atleti ci hanno scelto
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-lg text-gray-400">
            Unisciti alla community di atleti che hanno scelto l&apos;eccellenza
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-8">
              <div className="mb-2 text-4xl font-bold text-accent">4.8/5</div>
              <p className="text-gray-400">Rating medio</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-8">
              <div className="mb-2 text-4xl font-bold text-accent">24-48h</div>
              <p className="text-gray-400">Spedizione veloce</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-8">
              <div className="mb-2 text-4xl font-bold text-accent">100%</div>
              <p className="text-gray-400">Garanzia qualità</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
