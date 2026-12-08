import React from "react";
import Link from "next/link";
import { solutionsData } from "@/data/solutionsData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Droplet,
  Layers,
  Sparkles,
} from "lucide-react";

export default function CoreSolutions() {
  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-aqua-600" />
              Tailored Engineering Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
              Our Core Industrial Water Solutions
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              From heavy-duty reverse osmosis to turnkey packaged mineral water processing, we solve complex water purity challenges with certified equipment.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-bold text-aqua-600 hover:text-aqua-800 transition-colors whitespace-nowrap"
          >
            <span>View All Engineering Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Core Solutions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutionsData.map((sol, index) => (
            <div
              key={sol.id}
              className="group p-7 rounded-3xl bg-slate-50/70 border border-slate-200/90 hover:bg-white hover:border-aqua-400 hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Visual Icon & Index */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-300 group-hover:text-aqua-600 transition-colors">
                    0{index + 1}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                    {sol.typicalCapacities}
                  </span>
                </div>

                <div
                  className={`h-44 w-full rounded-2xl overflow-hidden ${
                    isIsolatedProductImage(sol.image) ? "bg-white p-2 border border-slate-100" : "bg-slate-200"
                  }`}
                >
                  <img
                    src={sol.image}
                    alt={sol.title}
                    className={`w-full h-full ${
                      isIsolatedProductImage(sol.image) ? "object-contain" : "object-cover"
                    } group-hover:scale-105 transition-transform duration-500`}
                    loading="lazy"
                  />
                </div>

                <h3 className="text-xl font-bold text-navy-900 group-hover:text-aqua-600 transition-colors">
                  {sol.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {sol.shortDescription}
                </p>

                {/* Features Highlights */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/60">
                  {sol.features.slice(0, 2).map((feat, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-aqua-600 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-6 mt-6 border-t border-slate-200/60">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-850 group-hover:text-aqua-600 transition-colors"
                >
                  <span>Explore Solution Details</span>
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
