import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ProductCard from "@/components/ProductCard";
import QuoteButton from "@/components/QuoteButton";
import ProductWhatsAppButton from "@/components/ProductWhatsAppButton";
import ProductEnquiryCta from "@/components/ProductEnquiryCta";
import { productsData } from "@/data/productsData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Download,
  Gauge,
  HelpCircle,
  Wrench,
  Layers,
  ArrowRight,
  Factory,
  ChevronDown,
} from "lucide-react";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return productsData.map((p) => ({
    slug: p.slug,
  }));
}

export function generateMetadata({ params }: ProductPageProps) {
  const product = productsData.find((p) => p.slug === params.slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} | Manufacturer Vasai Mumbai`,
    description: product.shortDescription,
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = productsData.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  // Related products in same category or adjacent
  const relatedProducts = productsData
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, 3);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : productsData.filter((p) => p.id !== product.id).slice(0, 3);

  // Schema Markup for Product
  const productJsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: `https://www.aquafreshtech.com${product.image}`,
    description: product.shortDescription,
    brand: {
      "@type": "Brand",
      name: "Aqua Fresh Technology",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "Contact For Quotation",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Aqua Fresh Technology",
      },
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Unique Product Banner & 2. Breadcrumb Navigation */}
      <PageBanner
        badge={product.categoryName}
        title={product.name}
        subtitle={product.shortDescription}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: product.categoryName, href: `/category/${product.categorySlug}` },
          { label: product.name },
        ]}
        theme="navy"
        stats={[
          { label: "Design Capacity", value: product.capacity },
          { label: "Rejection Rate", value: "98.5%+" },
          { label: "Warranty", value: "1 Year Standard" },
          { label: "Certification", value: "ISO 9001:2015" },
        ]}
      />

      {/* Main Product Showcase Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* 4. High-Quality Product Image Gallery */}
            <div className="lg:col-span-5 space-y-4">
              <div
                className={`rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg ${
                  isIsolatedProductImage(product.image) ? "bg-white p-4" : "bg-slate-100"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-[420px] object-center ${
                    isIsolatedProductImage(product.image) ? "object-contain" : "object-cover"
                  }`}
                />
              </div>

              {/* Thumbnail Gallery */}
              {product.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {product.gallery.map((img, i) => (
                    <div
                      key={i}
                      className={`rounded-xl overflow-hidden border border-slate-200 h-24 ${
                        isIsolatedProductImage(img) ? "bg-white p-1.5" : "bg-slate-50"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        className={`w-full h-full ${
                          isIsolatedProductImage(img) ? "object-contain" : "object-cover"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* PDF Brochure Download if available */}
              {product.pdfBrochure && (
                <div className="p-4 rounded-2xl bg-aqua-50 border border-aqua-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-aqua-600" />
                    <div>
                      <div className="text-xs font-bold text-navy-900">
                        Technical Spec Sheet (PDF)
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Official Engineering Brochure
                      </div>
                    </div>
                  </div>
                  <a
                    href={product.pdfBrochure}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-aqua-600 hover:bg-aqua-700 text-white font-semibold text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                </div>
              )}
            </div>

            {/* 3. Product Name, Introduction & 5. Detailed Description */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                <Gauge className="w-3.5 h-3.5 text-aqua-600" />
                Rated Capacity: {product.capacity}
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
                {product.name}
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                {product.fullDescription}
              </p>

              {/* 6. Key Features */}
              <div className="pt-2">
                <h3 className="text-base font-bold text-navy-900 uppercase tracking-wider mb-3">
                  Key Engineering Features:
                </h3>
                <div className="space-y-2">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3.5">
                <QuoteButton
                  product={product.name}
                  className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-navy-900 hover:bg-navy-800 shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  Request Price Quotation
                </QuoteButton>
                <ProductWhatsAppButton productName={product.name} />
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl font-semibold text-sm text-navy-850 bg-slate-100 hover:bg-slate-200 transition-all"
                >
                  Schedule Factory Inspection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Technical Specifications Table */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold text-aqua-600 uppercase tracking-wider block">
              Factory Benchmark
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
              Technical Specifications
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              Standard engineering parameters for {product.name}. Customized configurations available for specific site water chemistry.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {Object.entries(product.specifications).map(([key, value], idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-1 sm:grid-cols-12 p-4 text-xs sm:text-sm ${
                    idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                  }`}
                >
                  <div className="sm:col-span-5 font-bold text-navy-900">
                    {key}
                  </div>
                  <div className="sm:col-span-7 text-slate-700 font-medium mt-1 sm:mt-0">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Working Principle & 9. Applications */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Working Principle */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 text-aqua-700 text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5 text-aqua-600" />
                Operating Science
              </div>
              <h3 className="text-2xl font-bold text-navy-900">
                Working Principle & Process Flow
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                {product.workingPrinciple}
              </p>
            </div>

            {/* Applications & Industries Served */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-navy-900 uppercase tracking-wider">
                  Typical Applications:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.applications.map((app, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-aqua-600 flex-shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10. Benefits */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h3 className="text-lg font-bold text-navy-900 uppercase tracking-wider">
                  Key Operational Benefits:
                </h3>
                <div className="space-y-2">
                  {product.benefits.map((ben, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></span>
                      <span>{ben}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Installation & Maintenance Guidance */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900">
                Installation & Preventative Maintenance Protocol
              </h3>
            </div>
            <p className="text-slate-600 text-base leading-relaxed">
              {product.maintenanceInfo}
            </p>
          </div>
        </div>
      </section>

      {/* 14. Frequently Asked Questions (Accordion Style) */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5 text-aqua-600" />
                Engineering FAQs
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                Frequently Asked Questions about {product.name}
              </h3>
            </div>

            <div className="space-y-4">
              {product.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <h4 className="text-base font-bold text-navy-900 flex items-start gap-2">
                    <span className="text-aqua-600 font-extrabold">Q.</span>
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-slate-600 text-base pl-5 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. Related Products Slider/Grid */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black text-navy-900 tracking-tight">
                Related Equipment & Upgrades
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Explore matching industrial RO plants, bottling machines, and water softeners.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-aqua-600 hover:text-aqua-800 flex items-center gap-1"
            >
              All Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fallbackRelated.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* 15. Bottom Factory Direct Enquiry CTA */}
      <ProductEnquiryCta
        productName={product.name}
        heading={`Need an Engineered ${product.name}?`}
        description={
          product.categorySlug === "wastewater-treatment-plants"
            ? "Speak directly with our senior environmental engineers in Vasai, Mumbai. Share your effluent test parameters or site requirements for custom sizing, P&ID layout, and factory-direct pricing."
            : `Speak directly with our senior application engineers in Vasai, Mumbai. Share your raw water test parameters or site requirements for custom sizing, P&ID layout, and factory-direct pricing for ${product.name}.`
        }
      />
    </div>
  );
}
