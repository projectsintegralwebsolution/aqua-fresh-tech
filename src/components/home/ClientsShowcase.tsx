import React from "react";
import { companyInfo } from "@/data/companyInfo";
import { Users, Award, ShieldCheck } from "lucide-react";

export default function ClientsShowcase() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-aqua-600" />
            Trusted Enterprise Partners
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 tracking-tight">
            Our Valuable Clients
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm">
            Proudly supplying heavy-duty RO systems and mineral water plants to leading industrial and commercial institutions across India.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 items-center">
          {companyInfo.clients.map((client, idx) => (
            <div
              key={idx}
              className="h-24 sm:h-28 p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-aqua-300 shadow-2xs hover:shadow-md transition-all duration-300 flex items-center justify-center group"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 opacity-80 group-hover:opacity-100"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Footnote stats */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-xs text-slate-500 text-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Over 350+ Commercial Clients Across India</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-aqua-600" />
            <span>Pan-India Installation & Commissioning Network</span>
          </div>
        </div>
      </div>
    </section>
  );
}
