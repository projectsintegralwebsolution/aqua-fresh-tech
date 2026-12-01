import React from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

export default function QualityCertificationsSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Certificate Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {companyInfo.certifications.map((cert, index) => (
              <div
                key={index}
                className="group p-5 rounded-3xl bg-white border border-slate-200/90 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-4">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain p-2 group-hover:scale-103 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-aqua-700 bg-aqua-50 px-2.5 py-0.5 rounded-full mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Certification
                  </div>
                  <h3 className="text-base font-bold text-navy-900 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Quality Commitment Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-aqua-600" />
              Verified Standards & Compliance
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight leading-tight">
              Uncompromising Commitment to Quality & ISO Standards
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              At Aqua Fresh Technology, quality is not a final inspection checkbox—it is engineered into every stage of design, raw material procurement, stainless steel welding, and electrical automation.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-navy-900">
                    Bureau of Indian Standards (BIS IS 14543 / 13428) Alignment
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Our plants are pre-engineered to satisfy all physical, chemical, and microbiological testing mandates during statutory BIS audits.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-navy-900">
                    Food-Grade SS 304 / SS 316 Metallurgy
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Zero compromises on sanitary stainless steel contact surfaces, argon purged welds, and non-toxic food-grade gaskets.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-navy-900">
                    100% Factory Acceptance Testing (FAT)
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Every plant undergoes continuous dry-run pump safety testing and hydrostatic line leak verification before dispatch from Vasai.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/quality-certifications"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-navy-900 bg-white hover:bg-aqua-50 border border-slate-200 shadow-sm transition-all"
              >
                <span>Read Full Quality Policy & Standards</span>
                <ArrowRight className="w-4 h-4 text-aqua-600" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
