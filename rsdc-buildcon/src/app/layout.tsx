import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { QuoteModalProvider } from "@/components/QuoteModalContext";
import { Navbar } from "@/components/Navbar";
import { Footer, MobileActionBar, WhatsAppFloatingButton } from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RSDC Buildcon | Architectural Design & Turnkey Home Construction in Bhilai, Durg & Raipur",
    template: "%s | RSDC Buildcon",
  },
  description:
    "Architectural design, ₹2/sqft Vastu house plans pan-India, and transparent turnkey home construction (₹900–₹1,700/sqft) in Bhilai, Durg & Raipur since 2014.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    title: "RSDC Buildcon — Architectural Design & Turnkey Home Construction",
    description:
      "200+ designs delivered & 15+ turnkey homes built since 2014. Compare ₹900, ₹1,400 & ₹1,700/sqft packages, calculate home cost, and browse Vastu house plans.",
    images: [
      {
        url: "/images/hero-villa.jpg",
        width: 1600,
        height: 900,
        alt: "RSDC Buildcon modern architectural residence",
      },
    ],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.legalName,
  url: siteConfig.url,
  telephone: "+91-9098119556",
  email: siteConfig.contact.email,
  foundingDate: "2014",
  founder: {
    "@type": "Person",
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.title,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Indira Nagar, Kushwaha Bhawan, Supela",
    addressLocality: "Bhilai",
    addressRegion: "Chhattisgarh",
    postalCode: "490023",
    addressCountry: "IN",
  },
  areaServed: ["Bhilai", "Durg", "Raipur", "Naya Raipur", "Jamshedpur", "Jamalpur", "India"],
  priceRange: "₹₹",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <QuoteModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileActionBar />
          <WhatsAppFloatingButton />
        </QuoteModalProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
