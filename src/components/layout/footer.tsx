import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  prodotti: [
    { name: "Performance", href: "/prodotti?line=performance" },
    { name: "Daily Essentials", href: "/prodotti?line=daily" },
    { name: "Health & Longevity", href: "/prodotti?line=longevity" },
    { name: "Tutti i Prodotti", href: "/prodotti" },
  ],
  azienda: [
    { name: "Chi Siamo", href: "/chi-siamo" },
    { name: "La Nostra Scienza", href: "/scienza" },
    { name: "Blog", href: "/blog" },
    { name: "Contatti", href: "/contatti" },
  ],
  supporto: [
    { name: "FAQ", href: "/faq" },
    { name: "Spedizioni", href: "/spedizioni" },
    { name: "Resi e Rimborsi", href: "/resi" },
    { name: "Termini e Condizioni", href: "/termini" },
  ],
  account: [
    { name: "Il Mio Account", href: "/account" },
    { name: "I Miei Ordini", href: "/account/ordini" },
    { name: "Lista Desideri", href: "/account/wishlist" },
    { name: "Referral Program", href: "/account/referral" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com/enerium" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/enerium_official" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/enerium" },
  { name: "YouTube", icon: Youtube, href: "https://youtube.com/enerium" },
];

export function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container py-12">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="mb-4 font-heading text-2xl font-bold md:text-3xl">
              Iscriviti alla Newsletter
            </h3>
            <p className="mb-6 text-gray-400">
              Ricevi sconti esclusivi, consigli sulla nutrizione e lanci di nuovi prodotti
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="La tua email"
                className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent sm:w-80"
              />
              <Button variant="primary" size="lg">
                <Mail className="h-5 w-5" />
                Iscriviti
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4 font-heading text-2xl font-bold">ENERIUM</div>
            <p className="mb-6 text-sm text-gray-400">
              Integratori premium con ingredienti brevettati per atleti d&apos;élite.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-gray-900 p-2 transition-colors hover:bg-accent hover:text-black"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="mb-4 font-heading font-bold">Prodotti</h4>
            <ul className="space-y-2">
              {footerLinks.prodotti.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-bold">Azienda</h4>
            <ul className="space-y-2">
              {footerLinks.azienda.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-bold">Supporto</h4>
            <ul className="space-y-2">
              {footerLinks.supporto.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-bold">Account</h4>
            <ul className="space-y-2">
              {footerLinks.account.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
            <p>
              &copy; {new Date().getFullYear()} ENERIUM. Tutti i diritti riservati.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="hover:text-accent">
                Privacy Policy
              </Link>
              <Link href="/cookie" className="hover:text-accent">
                Cookie Policy
              </Link>
              <Link href="/termini" className="hover:text-accent">
                Termini e Condizioni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
