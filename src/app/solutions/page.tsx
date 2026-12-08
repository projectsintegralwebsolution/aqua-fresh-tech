import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuoteButton from "@/components/QuoteButton";
import { solutionsData } from "@/data/solutionsData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Droplets,
  Layers,
  Sparkles,
  Settings,
  Factory,
} from "lucide-react";

export const metadata = {
  title: "Water Treatment Solutions & Turnkey Engineering Services",
  description:
    "Comprehensive industrial water treatment solutions: Industrial RO, Mineral Water Plants, Packaged Drinking Water Plants, DM Plants, and Softeners by Aqua Fresh Technology.",
};

export default function SolutionsPage() {
  return (
    <div>
      <PageBanner
        badge="Engineering Services"
        title="Comprehensive Water Treatment Solutions"
        subtitle="End-to-end industrial purification, membrane separation, and turnkey plant execution engineered for maximum water recovery and continuous duty."
        breadcrumbs={[{ label: "Solutions" }]}
        theme="blue"
        stats={[
          { label: "Solutions", value: "6 Core Verticals" },
          { label: "Turnkey Setup", value: "End-to-End" },
          { label: "BIS Compliance", value: "IS 14543/13428" },
          { label: "Engineering Base", value: "Vasai, Mumbai" },
        ]}
      />

      {/* Solutions Detailed List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {solutionsData.map((sol, index) => {
            const isReversed = index % 2 !== 0;
            return (
              <div
                key={sol.id}
                id={sol.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 border-t first:border-t-0 border-slate-100"
              >
                {/* Visual */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    className={`relative rounded-3xl overflow-hidden shadow-xl border-4 border-white ${
                      isIsolatedProductImage(sol.image) ? "bg-white p-4" : "bg-slate-100"
                    }`}
                  >
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className={`w-full h-[380px] ${
                        isIsolatedProductImage(sol.image) ? "object-contain" : "object-cover"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                      <span className="text-xs font-semibold text-aqua-300 block">
                        Rated Capacities
                      </span>
                      <span className="text-sm font-bold">{sol.typicalCapacities}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-7 space-y-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aqua-50 text-aqua-700 text-xs font-bold uppercase tracking-wider">
                    <span>Solution 0{index + 1}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
                    {sol.title}
                  </h2>

                  <p className="text-slate-600 text-base leading-relaxed">
                    {sol.fullDescription}
                  </p>

                  {/* 4-Step Process Flow in This Solution */}
                  <div className="pt-2">
                    <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-2.5">
                      Process Methodology:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {sol.processSteps.map((step, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1"
                        >
                          <div className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-aqua-600 text-white text-[10px] flex items-center justify-center font-bold">
                              {i + 1}
                            </span>
                            <span>{step.title}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-normal pl-5">
                            {step.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-1.5 pt-2">
                    {sol.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <QuoteButton
                      product={sol.title}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-navy-900 hover:bg-navy-800 transition-all shadow-sm cursor-pointer"
                    >
                      <span>Inquire About {sol.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </QuoteButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
