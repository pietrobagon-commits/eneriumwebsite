import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ENERIUM - Integratori Premium per Atleti",
  description: "REBUILD . RELOAD . REVIVE - Integratori sportivi premium con ingredienti brevettati di altissima qualità. Performance, Daily Essentials, Health & Longevity.",
  keywords: ["integratori sportivi", "integratori premium", "pre-workout", "post-workout", "creatina", "proteine", "omega-3", "performance atletica"],
  authors: [{ name: "ENERIUM" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://enerium.com",
    siteName: "ENERIUM",
    title: "ENERIUM - Integratori Premium per Atleti",
    description: "REBUILD . RELOAD . REVIVE - Integratori sportivi premium con ingredienti brevettati di altissima qualità.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ENERIUM - Integratori Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ENERIUM - Integratori Premium per Atleti",
    description: "REBUILD . RELOAD . REVIVE - Integratori sportivi premium con ingredienti brevettati di altissima qualità.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${sora.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#0A0A0A",
              color: "#FAFAFA",
              padding: "16px",
              borderRadius: "8px",
            },
            success: {
              iconTheme: {
                primary: "#F1C40F",
                secondary: "#0A0A0A",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
