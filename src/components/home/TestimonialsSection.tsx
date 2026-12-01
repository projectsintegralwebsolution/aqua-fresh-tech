import React from "react";
import { Quote, Star, Building2, CheckCircle2 } from "lucide-react";

const testimonials = [
  {
    quote:
      "We installed a 3000 LPH automatic RO plant from Aqua Fresh Technology for our beverage unit in Boisar MIDC. The system has been running continuously for over three years with minimal membrane fouling and flawless water TDS reduction.",
    author: "Technical Operations Director",
    company: "Beverage & Food Processing Facility, Palghar",
    system: "Automatic 3000 LPH Industrial RO Plant",
    rating: 5,
  },
  {
    quote:
      "Starting our packaged drinking water brand seemed daunting with all the BIS norms. Aqua Fresh Technology delivered a complete turnkey package—from 2000 LPH RO to automatic bottle rinsing and capping. Their laboratory guidance was invaluable in securing our ISI mark on the first inspection.",
    author: "Managing Partner",
    company: "Packaged Drinking Water Enterprise, Gujarat",
    system: "Turnkey Mineral Water & Bottling Line",
    rating: 5,
  },
  {
    quote:
      "Our steam boiler tubes were suffering from severe calcium scaling due to high borewell hardness. Aqua Fresh Technology engineered a heavy-duty industrial water softener that reduced our feed water hardness to near zero. Our fuel efficiency immediately improved.",
    author: "Plant Chief Engineer",
    company: "Textile & Dyeing Mills, Surat",
    system: "Industrial Water Softening Plant",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-aqua-600" />
            Client Satisfaction
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
            Trusted by Industrial Plant Operators
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Read direct feedback from factory managers, entrepreneurs, and project engineers operating Aqua Fresh Technology water systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between relative"
            >
              <div className="space-y-4">
                <Quote className="w-10 h-10 text-aqua-200" />
                <p className="text-slate-700 text-base leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 space-y-1">
                <div className="font-bold text-navy-900 text-sm">
                  {t.author}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {t.company}
                </div>
                <div className="text-[11px] font-semibold text-aqua-600 pt-1">
                  Verified Installation: {t.system}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
