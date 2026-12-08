import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ProductCard from "@/components/ProductCard";
import QuoteButton from "@/components/QuoteButton";
import ProductWhatsAppButton from "@/components/ProductWhatsAppButton";
import ProductEnquiryCta from "@/components/ProductEnquiryCta";
import { productCategories } from "@/data/categoriesData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import { productsData } from "@/data/productsData";
import { companyInfo } from "@/data/companyInfo";
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Gauge,
  Layers,
  Sparkles,
  Phone,
  HelpCircle,
  Activity,
  FileSpreadsheet,
  Workflow,
  Award,
} from "lucide-react";

interface CategoryPageProps {
  params: {
    categorySlug: string;
  };
}

export function generateStaticParams() {
  return productCategories.map((c) => ({
    categorySlug: c.slug,
  }));
}

export function generateMetadata({ params }: CategoryPageProps) {
  const category = productCategories.find((c) => c.slug === params.categorySlug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} Manufacturer & Exporter in Vasai, Mumbai | Aqua Fresh Technology`,
    description: category.description.slice(0, 160),
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = productCategories.find((c) => c.slug === params.categorySlug);

  if (!category) {
    notFound();
  }

  // Filter products belonging to this category
  const matchingProducts = productsData.filter(
    (p) => p.categorySlug === category.slug
  );

  // Fallback to related products if this category has fewer than 2
  const relatedProducts =
    matchingProducts.length > 0
      ? matchingProducts
      : productsData.slice(0, 3);

  // FAQ Schema JSON-LD if FAQs exist
  const faqJsonLd = category.faqs && category.faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: category.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <div>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Category Unique Banner */}
      <PageBanner
        badge="Product Category"
        title={category.name}
        subtitle={category.shortDescription}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: category.name },
        ]}
        theme="cyan"
        stats={[
          { label: "Models Available", value: category.productCount },
          { label: "Compliance", value: "CPCB / SPCB / ISO" },
          { label: "Construction", value: "Epoxy MS / FRP / SS" },
          { label: "Testing", value: "100% FAT" },
        ]}
      />

      {/* Category Overview & Technical Deep Dive */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-aqua-600" />
                Engineering Specification &amp; Overview
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight leading-tight">
                High-Performance {category.name} Engineered by Aqua Fresh Technology
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                {category.description}
              </p>

              {/* Key Features */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
                  Key Design Features:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
                  Primary Applications:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.applications.map((app, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={`relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white ${
                  isIsolatedProductImage(category.image) ? "bg-white p-4" : "bg-slate-100"
                }`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className={`w-full h-[400px] ${
                    isIsolatedProductImage(category.image) ? "object-contain" : "object-cover"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 text-white p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <span className="text-xs font-bold text-aqua-300 block">
                    Vasai Workshop Fabrication
                  </span>
                  <span className="text-sm font-extrabold">{category.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional: 6-Stage Working Process Section */}
      {category.processSteps && category.processSteps.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
                <Workflow className="w-3.5 h-3.5 text-aqua-600" />
                Treatment Methodology
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                Engineered Wastewater Treatment Working Process
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our multi-barrier treatment train ensures complete physical, chemical, and biological degradation of hazardous pollutants to comply with statutory norms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.processSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-aqua-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-10 h-10 rounded-xl bg-aqua-50 text-aqua-700 font-extrabold text-sm flex items-center justify-center border border-aqua-100">
                        {step.step}
                      </span>
                      <Activity className="w-4 h-4 text-slate-300" />
                    </div>
                    <h4 className="text-base font-bold text-navy-900 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Equipment Models in this Category */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5 text-navy-600" />
              Catalogue Models
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
              Featured Systems &amp; Equipment Models in this Category
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              Click any model for comprehensive technical specifications, P&amp;ID flow diagrams, and direct factory pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Optional: Technical Specifications Comparison Table */}
      {category.technicalSpecs && category.technicalSpecs.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
                <FileSpreadsheet className="w-3.5 h-3.5 text-aqua-600" />
                Technical Benchmark
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                Technical Specifications &amp; System Comparison
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Compare engineering specifications across our Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), and Zero Liquid Discharge (ZLD) systems.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-sm bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-navy-900 text-white font-bold text-xs uppercase tracking-wider">
                    <th className="py-4 px-4 sm:px-6 border-b border-navy-800">Technical Parameter</th>
                    <th className="py-4 px-4 sm:px-6 border-b border-navy-800 bg-navy-850">Industrial ETP</th>
                    <th className="py-4 px-4 sm:px-6 border-b border-navy-800">Packaged STP</th>
                    <th className="py-4 px-4 sm:px-6 border-b border-navy-800 bg-navy-850">ZLD Effluent Recovery</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {category.technicalSpecs.map((spec, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
                      <td className="py-3.5 px-4 sm:px-6 font-semibold text-navy-900">{spec.parameter}</td>
                      <td className="py-3.5 px-4 sm:px-6 bg-slate-50/40">{spec.etp}</td>
                      <td className="py-3.5 px-4 sm:px-6">{spec.stp}</td>
                      <td className="py-3.5 px-4 sm:px-6 bg-slate-50/40 font-medium text-aqua-900">{spec.zld}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Optional: Benefits Section */}
      {category.benefits && category.benefits.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                Value Proposition
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                Key Advantages of Aqua Fresh Wastewater Systems
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why manufacturing units, residential townships, and commercial properties choose Aqua Fresh Technology for pollution control engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.benefits.map((benefit, idx) => {
                const parts = benefit.split(":");
                const title = parts.length > 1 ? parts[0] : `Benefit ${idx + 1}`;
                const text = parts.length > 1 ? parts.slice(1).join(":") : benefit;

                return (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-aqua-200 hover:bg-white transition-all shadow-xs"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-navy-900 mb-1">{title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Optional: FAQs Section */}
      {category.faqs && category.faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5 text-aqua-600" />
                Frequently Asked Questions
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                {category.name} FAQs
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Common technical and commercial questions about our industrial effluent and sewage treatment plants.
              </p>
            </div>

            <div className="space-y-4">
              {category.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:border-aqua-300 transition-colors"
                >
                  <h4 className="text-sm sm:text-base font-bold text-navy-900 flex items-start gap-2.5">
                    <span className="text-aqua-600 font-extrabold">Q.</span>
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 pl-6 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Factory Direct Enquiry CTA */}
      <ProductEnquiryCta
        productName={category.name}
        heading={`Need an Engineered ${category.name}?`}
        description={
          category.slug === "wastewater-treatment-plants"
            ? "Speak directly with our senior environmental engineers in Vasai, Mumbai. Share your effluent test parameters or site requirements for custom sizing, P&ID layout, and factory-direct pricing."
            : `Speak directly with our senior application engineers in Vasai, Mumbai. Share your raw water test parameters or site requirements for custom sizing, P&ID layout, and factory-direct pricing for ${category.name}.`
        }
      />
    </div>
  );
}
