"use client";

import React from "react";
import Link from "next/link";
import { productCategories } from "@/data/categoriesData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import { useQuoteModal } from "@/context/QuoteModalContext";
import {
  ShieldAlert,
  Droplets,
  PackageCheck,
  Filter,
  Layers,
  Sparkles,
  Building2,
  Milk,
  Cog,
  Briefcase,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "industrial-ro-plants": <ShieldAlert className="w-5 h-5" />,
  "mineral-water-plants": <Droplets className="w-5 h-5" />,
  "packaged-drinking-water-plants": <PackageCheck className="w-5 h-5" />,
  "water-treatment-plants": <Filter className="w-5 h-5" />,
  "water-softening-plants": <Layers className="w-5 h-5" />,
  "demineralisation-plants": <Sparkles className="w-5 h-5" />,
  "commercial-ro-systems": <Building2 className="w-5 h-5" />,
  "bottling-plants": <Milk className="w-5 h-5" />,
  "filling-machines": <Cog className="w-5 h-5" />,
  "turnkey-water-projects": <Briefcase className="w-5 h-5" />,
};

export default function ProductCategoriesGrid() {
  const { openQuoteModal } = useQuoteModal();
  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5 text-aqua-600" />
            Engineered Water Systems
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
            Our Primary Product Categories
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Explore our comprehensive range of industrial water purification plants, commercial reverse osmosis machinery, and automatic water bottling systems.
          </p>
        </div>

        {/* Categories Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories
            .filter((c) => c.slug !== "wastewater-treatment-plants")
            .map((cat) => (
            <div
              key={cat.id}
              className="group rounded-3xl bg-white border border-slate-200/80 hover:border-aqua-400 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Real Product Image */}
                <div
                  className={`relative h-60 w-full overflow-hidden ${
                    isIsolatedProductImage(cat.image) ? "bg-white p-3" : "bg-slate-100"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className={`w-full h-full ${
                      isIsolatedProductImage(cat.image) ? "object-contain" : "object-cover"
                    } group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"></div>

                  {/* Icon Stamp */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-white/95 backdrop-blur-md text-navy-900 shadow-md">
                    {iconMap[cat.slug] || <Droplets className="w-5 h-5 text-aqua-600" />}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-aqua-500/80 backdrop-blur-xs">
                      {cat.productCount}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-aqua-300 transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <div className="p-6">
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {cat.shortDescription}
                  </p>

                  {/* Key Highlights list */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                    {cat.keyFeatures.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="text-xs text-slate-500 flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-aqua-500"></span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/category/${cat.slug}`}
                  className="w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-slate-50 group-hover:bg-aqua-50 text-xs font-bold text-navy-900 group-hover:text-aqua-700 transition-colors border border-slate-100 group-hover:border-aqua-200"
                >
                  <span>Explore {cat.name}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-850 to-primary-dark text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold">
              Looking for a custom water purification plant or custom capacity?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm">
              Our engineering team custom designs skids for specific raw water TDS and process requirements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-6 py-3 rounded-xl font-bold text-sm text-navy-950 bg-aqua-400 hover:bg-aqua-300 transition-all shadow-md active:scale-95 whitespace-nowrap cursor-pointer"
          >
            Request Custom Plant Design
          </button>
        </div>
      </div>
    </section>
  );
}
