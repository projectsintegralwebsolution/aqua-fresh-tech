import React from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import EnquiryForm from "@/components/EnquiryForm";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  Headphones,
} from "lucide-react";

export default function FinalCta() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: CTA Messaging & Quick Access */}
          <div className="lg:col-span-5 space-y-6 lg:pt-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
              <Headphones className="w-3.5 h-3.5 text-aqua-600" />
              Direct Engineering Consultation
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight leading-tight">
              Looking for the Right Water Treatment Solution?
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Connect with our team to discuss your water treatment requirements and explore a solution suited to your application. We provide free raw water test report analysis, plant sizing, and detailed commercial project estimates.
            </p>

            {/* Quick Contact Box */}
            <div className="p-6 rounded-3xl bg-navy-900 text-white space-y-4 shadow-xl">
              <h4 className="text-sm font-bold text-aqua-400 uppercase tracking-wider">
                Direct Engineering Helpline
              </h4>
              <div className="space-y-3 text-sm">
                <a
                  href={`tel:${companyInfo.phones.primary.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 hover:text-aqua-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-aqua-400">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">Call Factory Engineers</span>
                    <span className="font-bold text-base">{companyInfo.phones.primary}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${companyInfo.emails.primary}`}
                  className="flex items-center gap-3 hover:text-aqua-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-aqua-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">Email Specifications</span>
                    <span className="font-bold text-sm">{companyInfo.emails.primary}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-slate-300 pt-2 border-t border-navy-800">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-aqua-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-xs">
                    <span className="block text-slate-400">Works Location</span>
                    <span>Merchant Industrial Estate, Vasai East, Mumbai</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Unique Functional Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              formTitle="Request a Consultation & Pricing"
              formSubtitle="Submit your project details below to receive equipment sizing, P&ID layout, and direct factory pricing."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
