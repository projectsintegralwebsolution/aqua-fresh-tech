import React from "react";
import Link from "next/link";
import { industriesData } from "@/data/industriesData";
import {
  Pill,
  Utensils,
  Droplets,
  Hotel,
  Factory,
  Building,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  pharmaceutical: <Pill className="w-5 h-5 text-aqua-600" />,
  "food-beverage": <Utensils className="w-5 h-5 text-aqua-600" />,
  "packaged-drinking-water": <Droplets className="w-5 h-5 text-aqua-600" />,
  hospitality: <Hotel className="w-5 h-5 text-aqua-600" />,
  manufacturing: <Factory className="w-5 h-5 text-aqua-600" />,
  "commercial-establishments": <Building className="w-5 h-5 text-aqua-600" />,
  "textiles-chemicals": <FlaskConical className="w-5 h-5 text-aqua-600" />,
};

export default function IndustriesSection() {
  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5 text-aqua-600" />
              Sectors & Market Segments
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We design specialized water treatment systems engineered for strict regulatory compliance across pharmaceutical, food processing, hospitality, and heavy manufacturing sectors.
            </p>
          </div>

          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-bold text-aqua-600 hover:text-aqua-800 transition-colors whitespace-nowrap"
          >
            <span>View All Industries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industriesData.map((ind) => (
            <div
              key={ind.id}
              className="group rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-aqua-400 hover:shadow-premium-hover transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs group-hover:bg-aqua-50 group-hover:border-aqua-200 transition-colors">
                  {iconMap[ind.slug] || <Factory className="w-5 h-5 text-aqua-600" />}
                </div>

                <h3 className="text-lg font-bold text-navy-900 group-hover:text-aqua-600 transition-colors">
                  {ind.name}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {ind.shortDescription}
                </p>

                <div className="space-y-1 pt-2 border-t border-slate-200/60 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700 block">Key Standards:</span>
                  <span className="line-clamp-1 text-slate-600">{ind.keyRequirements[0]}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60">
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-850 group-hover:text-aqua-600 transition-colors"
                >
                  <span>Explore Industry Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
