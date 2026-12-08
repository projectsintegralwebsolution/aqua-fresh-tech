import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { companyInfo } from "@/data/companyInfo";
import {
  ShieldCheck,
  Award,
  Factory,
  Target,
  Eye,
  CheckCircle2,
  Users,
  Wrench,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "About Aqua Fresh Technology | Water Plant Manufacturer Vasai, Mumbai",
  description:
    "Learn about Aqua Fresh Technology, founded in 2006. Leading ISO 9001:2015 certified manufacturer of Industrial RO Plants, Mineral Water Plants, and Bottling Systems in Vasai, Mumbai.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Dedicated Page Banner */}
      <PageBanner
        badge="About Our Company"
        title="Engineering Pure Water Solutions Since 2006"
        subtitle="Aqua Fresh Technology is an ISO 9001:2015 certified manufacturer and exporter dedicated to industrial water purification and turnkey mineral water bottling projects."
        breadcrumbs={[{ label: "About Us" }]}
        theme="navy"
        stats={[
          { label: "Years Established", value: "20+" },
          { label: "Plants Commissioned", value: "500+" },
          { label: "Manufacturing Bays", value: "2 Units" },
          { label: "Client Retainage", value: "99%" },
        ]}
      />

      {/* Company Story & Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-aqua-600" />
                Our Corporate Journey
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
                Pioneering Water Purification & Bottling Machinery in Maharashtra
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                Founded with a vision to make high-efficiency water treatment accessible to commercial enterprises and manufacturing corporations, <strong className="text-navy-900">Aqua Fresh Technology</strong> has grown into one of western India's most respected engineering firms.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                Operating out of two dedicated production facilities in Merchant Industrial Estate, Golani Naka, Vasai East, and Gharat Compound, Nallasopara Phata, our workshop floor houses advanced shearing machines, automated TIG welding bays, pipe bending fixtures, and clean assembly lines for rotary bottle packaging machinery.
              </p>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h4 className="text-sm font-bold text-navy-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-aqua-600" />
                  Our Core Philosophy:
                </h4>
                <p className="text-xs text-slate-600 italic">
                  "When I make my clients smile through dependable water quality and zero plant breakdowns, that is real success."
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <img
                  src="/images/why.jpg"
                  alt="Aqua Fresh Technology Factory"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <div className="font-bold text-sm">Main Fabrication & Assembly Bay</div>
                  <div className="text-xs text-slate-200">Vasai East, Palghar District, Mumbai</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-premium space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-aqua-50 text-aqua-600 flex items-center justify-center">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900">Our Strategic Vision</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                To be the foremost international standard manufacturer of sustainable water purification systems and packaging machinery, empowering businesses worldwide with energy-efficient technologies, pristine water quality, and environmentally conscious water recovery solutions.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Continuous innovation in membrane flux optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Expansion of export footprint across Africa, Middle East, and Asia
                </li>
              </ul>
            </div>

            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-premium space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900">Our Corporate Mission</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                To engineer custom-built water treatment plants that reliably meet stringent regulatory standards (BIS, WHO, FSSAI), while delivering maximum return on investment through robust stainless-steel fabrication, low operational power, and responsive after-sales service.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  100% adherence to ISO 9001:2015 quality manufacturing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Turnkey client success from civil layout to licensing audits
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Nationwide Supply Footprint */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
              Pan-India Supply & Export Network
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Aqua Fresh Technology has commissioned plants across all major industrial clusters in India:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 text-center text-xs font-semibold text-slate-700">
            {[
              "Mumbai & Vasai",
              "Thane & Navi Mumbai",
              "Nashik & Pune",
              "Ahmedabad & Surat",
              "Vadodara & Vapi",
              "Hyderabad",
              "Bengaluru",
              "Chennai & Coimbatore",
              "Delhi NCR & Gurgaon",
              "Kolkata & Jamshedpur",
              "Visakhapatnam",
              "Bhopal & Indore",
              "Lucknow & Kanpur",
              "Bhubaneswar",
              "Nagpur & Hubli",
              "Kochi & Kollam",
              "Jaipur & Chandigarh",
              "International Export",
            ].map((loc, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-aqua-400 hover:bg-aqua-50 transition-colors"
              >
                {loc}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
