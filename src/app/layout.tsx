import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import QuoteModal from "@/components/QuoteModal";
import { QuoteModalProvider } from "@/context/QuoteModalContext";
import { companyInfo } from "@/data/companyInfo";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aquafreshtech.com"),
  title: {
    default: "Aqua Fresh Technology | Best Industrial RO Plant Manufacturer in Vasai, Mumbai, India",
    template: "%s | Aqua Fresh Technology",
  },
  description:
    "Aqua Fresh Technology is a leading ISO 9001:2015 certified manufacturer and exporter of Industrial RO Plants, Mineral Water Treatment Plants, Packaged Drinking Water Plants, DM Plants, and Automatic Bottling Machinery in Vasai, Mumbai, Maharashtra, India.",
  keywords: [
    "Industrial RO Plant Manufacturer",
    "Water Treatment Plant Manufacturer Vasai",
    "Mineral Water Plant Manufacturer Mumbai",
    "Packaged Drinking Water Plant",
    "DM Water Plant Exporter",
    "Water Softening Plant Maharashtra",
    "Bottle Filling Machine India",
    "Commercial Reverse Osmosis System",
    "Turnkey Mineral Water Bottling Plant",
    "Aqua Fresh Technology Vasai",
  ],
  authors: [{ name: "Aqua Fresh Technology" }],
  creator: "Aqua Fresh Technology",
  publisher: "Aqua Fresh Technology",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.aquafreshtech.com",
    siteName: "Aqua Fresh Technology",
    title: "Aqua Fresh Technology | Industrial RO & Mineral Water Plant Manufacturer",
    description:
      "Premier manufacturer and exporter of Industrial Reverse Osmosis Plants, Mineral Water Processing Plants, and Bottling Machinery based in Vasai, Mumbai, India.",
    images: [
      {
        url: "/images/product/ro-plant.jpg",
        width: 1200,
        height: 630,
        alt: "Aqua Fresh Technology Industrial RO Plant",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/favicon.ico",
    shortcut: "/images/favicon.ico",
    apple: "/images/aqualogo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    url: "https://www.aquafreshtech.com",
    logo: "https://www.aquafreshtech.com/images/aqualogo.png",
    description:
      "Leading manufacturer and exporter of Industrial RO Plants, Mineral Water Treatment Plants, and Automatic Bottling Machinery in Vasai, Mumbai, India.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gala No. 1, Merchant Industrial Estate No. 6, Golani Naka, Vasai East",
      addressLocality: "Palghar, Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "401208",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: companyInfo.phones.primary,
        contactType: "customer service",
        areaServed: ["IN", "AE", "KE", "NG", "BD"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    sameAs: [
      companyInfo.socialLinks.indiamart,
      companyInfo.socialLinks.facebook,
      companyInfo.socialLinks.linkedin,
    ],
  };

  const jsonLdLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: companyInfo.name,
    image: "https://www.aquafreshtech.com/images/why.jpg",
    telephone: companyInfo.phones.primary,
    email: companyInfo.emails.primary,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gala No. 1, Merchant Industrial Estate No. 6, Golani Naka, Vasai East",
      addressLocality: "Palghar, Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "401208",
      addressCountry: "IN",
    },
    priceRange: "₹₹₹",
    openingHours: "Mo-Sa 09:00-19:30",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;0,900;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans antialiased text-slate-800 bg-white">
        <QuoteModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <QuoteModal />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
