import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuoteButton from "@/components/QuoteButton";
import { industriesData } from "@/data/industriesData";
import {
  Factory,
  ShieldCheck,
  CheckCircle2,
  Building,
  ArrowRight,
  Pill,
  Utensils,
  Droplets,
  Hotel,
  FlaskConical,
} from "lucide-react";

export const metadata = {
  title: "Industries Served | Water Treatment for Pharma, F&B, Manufacturing",
  description:
    "Aqua Fresh Technology delivers specialized industrial water treatment systems for pharmaceuticals, food & beverage, packaged drinking water, hotels, textiles, and manufacturing plants.",
};

const iconMap: Record<string, React.ReactNode> = {
  pharmaceutical: <Pill className="w-6 h-6 text-aqua-600" />,
  "food-beverage": <Utensils className="w-6 h-6 text-aqua-600" />,
  "packaged-drinking-water": <Droplets className="w-6 h-6 text-aqua-600" />,
  hospitality: <Hotel className="w-6 h-6 text-aqua-600" />,
  manufacturing: <Factory className="w-6 h-6 text-aqua-600" />,
  "commercial-establishments": <Building className="w-6 h-6 text-aqua-600" />,
  "textiles-chemicals": <FlaskConical className="w-6 h-6 text-aqua-600" />,
};

export default function IndustriesPage() {
  return (
    <div>
      <PageBanner
        badge="Market Verticals"
        title="Industrial Sectors & Applications We Serve"
        subtitle="Engineered water purification, demineralisation, and softening solutions tailored for the specific regulatory and purity demands of modern industries."
        breadcrumbs={[{ label: "Industries" }]}
        theme="navy"
        stats={[
          { label: "Sectors Covered", value: "8+ Industries" },
          { label: "Total Installations", value: "500+ Units" },
          { label: "Pan-India Presence", value: "18+ States" },
          { label: "Compliance", value: "USP / BIS / FSSAI" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {industriesData.map((ind, idx) => (
            <div
              key={ind.id}
              className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-aqua-300 transition-all shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-xs flex-shrink-0">
                    {iconMap[ind.slug] || <Factory className="w-6 h-6 text-aqua-600" />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-navy-900">
                      {ind.name}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tailored water quality standards and equipment sizing
                    </p>
                  </div>
                </div>

                <QuoteButton
                  product={ind.name}
                  className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition-all shadow-xs self-start sm:self-auto cursor-pointer"
                >
                  Request Industry Proposal
                </QuoteButton>
              </div>

              <p className="text-slate-600 text-base leading-relaxed">
                {ind.fullDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                {/* Requirements */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    Regulatory & Technical Mandates
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {ind.keyRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-aqua-600 flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Solutions */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    Recommended Equipment Systems
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {ind.recommendedSolutions.map((sol, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Case Study Highlight */}
                <div className="p-4 rounded-2xl bg-aqua-50/70 border border-aqua-200/80 space-y-2">
                  <h4 className="text-xs font-bold text-aqua-900 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-aqua-600" />
                    Verified Project Reference
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{ind.caseStudyHighlight}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
