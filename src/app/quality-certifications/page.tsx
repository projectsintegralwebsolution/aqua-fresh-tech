import React from "react";
import PageBanner from "@/components/PageBanner";
import { companyInfo } from "@/data/companyInfo";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  FileCheck2,
  FlaskConical,
  Gauge,
  Factory,
} from "lucide-react";

export const metadata = {
  title: "Quality Policy & ISO 9001:2015 Certifications",
  description:
    "View the ISO 9001:2015 accreditation, CE standards, and rigorous testing protocols of Aqua Fresh Technology in Vasai, Mumbai.",
};

export default function QualityCertificationsPage() {
  return (
    <div>
      <PageBanner
        badge="Quality Assurance"
        title="Quality Policy & Certifications"
        subtitle="Our engineering operations conform to international ISO 9001:2015 management standards and Bureau of Indian Standards (BIS) drinking water norms."
        breadcrumbs={[{ label: "Quality & Certifications" }]}
        theme="cyan"
        stats={[
          { label: "Certification", value: "ISO 9001:2015" },
          { label: "Hydrostatic Testing", value: "100% FAT" },
          { label: "Piping Metallurgy", value: "SS 304 / SS 316" },
          { label: "Standards", value: "BIS IS 14543" },
        ]}
      />

      {/* Main Certificates Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-aqua-600" />
              Verified Accreditation Documents
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
              Certified Manufacturing Standards
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Every reverse osmosis plant, softening system, and demineraliser produced by Aqua Fresh Technology is engineered under strict ISO 9001:2015 quality protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {companyInfo.certifications.map((cert, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-96 w-full rounded-2xl overflow-hidden bg-white border border-slate-200 p-4 flex items-center justify-center">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-aqua-700 bg-aqua-100 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-4 h-4" />
                    {cert.issuer}
                  </div>
                  <h3 className="text-xl font-bold text-navy-900">{cert.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Stage Testing Protocol */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
              Our 5-Stage Quality Inspection Protocol
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              From raw stainless steel sheets to final electrical telemetry, no machine leaves our Vasai plant without rigorous verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                step: "01",
                title: "Raw Material Metallurgical Check",
                desc: "Verification of SS 304/316 alloy composition using spectrometer analysis to guarantee corrosion immunity.",
              },
              {
                step: "02",
                title: "Weld Penetration Inspection",
                desc: "Dye penetrant and visual inspection of argon purged TIG welds ensuring zero crevices or porosity.",
              },
              {
                step: "03",
                title: "Hydrostatic Pressure Hold",
                desc: "24-hour continuous pressure holding at 1.5x working pressure (up to 25 Bar) to test for micro-leaks.",
              },
              {
                step: "04",
                title: "Electrical & Safety Interlocks",
                desc: "Verification of dry-run trips, thermal overloads, high-pressure cutoffs, and phase monitoring logic.",
              },
              {
                step: "05",
                title: "Membrane Performance Baseline",
                desc: "Pre-dispatch flow rate, flux, and salt rejection benchmarking recorded in the plant's official test certificate.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3"
              >
                <span className="text-2xl font-black text-aqua-600">{p.step}</span>
                <h4 className="text-sm font-bold text-navy-900">{p.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
