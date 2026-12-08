import React from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Award,
  Factory,
  Wrench,
  Users,
} from "lucide-react";

export default function CompanyIntro() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background Subtle Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Manufacturing Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img
                src="/images/company-intro-equipment.webp"
                alt="Aqua Fresh Technology Industrial RO Plant and Water Treatment Equipment"
                className="w-full h-[480px] object-contain object-center hover:scale-103 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>

              {/* Inset Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-aqua-500/10 text-aqua-600 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    <Factory className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-navy-900">
                      In-House Fabrication Works
                    </div>
                    <div className="text-xs text-slate-500">
                      Merchant Industrial Estate, Vasai East, Mumbai
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Floating Stamp */}
            <div className="absolute -top-6 -right-6 hidden sm:flex flex-col items-center justify-center w-28 h-28 rounded-2xl bg-navy-900 text-white shadow-xl border-2 border-white ring-8 ring-aqua-500/10">
              <span className="text-3xl font-black text-aqua-400">20+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 text-center px-2">
                Years Of Purity
              </span>
            </div>
          </div>

          {/* Right Column: Narrative & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-aqua-600" />
              Welcome to Aqua Fresh Technology
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight leading-tight">
              A Trusted Leader in Industrial Water Treatment Plants
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Based in Vasai, Mumbai (Maharashtra), <strong className="text-navy-900">Aqua Fresh Technology</strong> is an ISO 9001:2015 certified manufacturer, exporter, and supplier of heavy-duty Industrial Reverse Osmosis (RO) Plants, Mineral Water Processing Systems, Demineralisation (DM) Units, Water Softeners, and Turnkey Packaged Drinking Water Bottling Machinery.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              With over 20+ years of dedicated engineering excellence and more than 500+ operational plant installations across India and international markets, our core mission is simple: deliver maximum recovery, minimal chemical consumption, and rock-solid reliability for demanding industrial applications and commercial water bottling businesses.
            </p>

            {/* Core Capability Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-2 rounded-lg bg-aqua-100 text-aqua-700 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">ISO 9001:2015 Certified</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Strict quality control on piping, welding, and membrane staging.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700 flex-shrink-0">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Dual Manufacturing Units</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Spacious production & assembly bays in Vasai and Nallasopara.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-2 rounded-lg bg-indigo-100 text-indigo-700 flex-shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Turnkey Project Delivery</h4>
                  <p className="text-xs text-slate-500 mt-0.5">From hydrogeological testing to BIS IS 14543 certification.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-700 flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Dedicated Service Engineers</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Prompt pan-India commissioning and emergency spare support.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-navy-900 hover:bg-navy-800 shadow-md hover:shadow-lg transition-all"
              >
                <span>Discover Our Company</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/infrastructure"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-navy-850 bg-slate-100 hover:bg-slate-200 transition-all"
              >
                <span>View Factory & Facilities</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
