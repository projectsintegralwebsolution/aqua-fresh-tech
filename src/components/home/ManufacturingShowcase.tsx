import React from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import { isIsolatedProductImage } from "@/lib/imageFit";
import {
  Factory,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";

const infrastructureHighlights = [
  {
    title: "Skid Fabrication & SS TIG Welding Bay",
    description: "Equipped with precision argon TIG welding machines, hydraulic shearing, and pipe bending rigs for heavy-gauge SS 304 / SS 316 structural skids.",
    image: "/images/why.jpg",
    facility: "Unit 1 - Vasai East",
  },
  {
    title: "Automatic Bottling Machinery Assembly",
    description: "Clean assembly shop for 3-in-1 rotary bottle rinsing, filling, and capping monoblocks, pneumatic jar packaging machines, and conveyor networks.",
    image: "/images/products/automatic-bottle-filling-line.webp",
    facility: "Unit 2 - Nallasopara Phata",
  },
  {
    title: "High-Pressure Membrane Testing & Hydro-Testing",
    description: "Every RO and DM skid undergoes rigorous 24-hour hydrostatic pressure testing up to 25 kg/cm² to ensure zero seam leaks and verified flow rates.",
    image: "/images/products/fully-stainless-steel-ro-plant.webp",
    facility: "Quality Testing Bay",
  },
  {
    title: "Electrical & PLC Control Panel Integration",
    description: "In-house panel shop wiring industrial motor control centers (MCC), variable frequency drives (VFD), and Siemens/Schneider PLC automation.",
    image: "/images/pro/turnkey-project2.jpg",
    facility: "Electrical Division",
  },
];

export default function ManufacturingShowcase() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 text-aqua-800 text-xs font-bold uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5 text-aqua-600" />
              World-Class Facilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
              Manufacturing & Infrastructure
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Step inside our modern manufacturing bays in Vasai, Mumbai, where precision engineering meets state-of-the-art water purification technology.
            </p>
          </div>

          <Link
            href="/infrastructure"
            className="inline-flex items-center gap-2 text-sm font-bold text-aqua-600 hover:text-aqua-800 transition-colors whitespace-nowrap"
          >
            <span>Explore Full Facility Tour</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Infrastructure Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {infrastructureHighlights.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div
                className={`relative h-64 sm:h-72 w-full overflow-hidden ${
                  isIsolatedProductImage(item.image) ? "bg-white p-3" : "bg-slate-200"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full ${
                    isIsolatedProductImage(item.image) ? "object-contain" : "object-cover"
                  } group-hover:scale-105 transition-transform duration-700`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-navy-900/85 backdrop-blur-xs text-aqua-300 text-xs font-bold px-3 py-1 rounded-full border border-navy-700">
                  {item.facility}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold leading-snug drop-shadow-sm">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dual Plant Locations Info Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6">
            <span className="text-xs font-bold text-aqua-600 uppercase tracking-wider block">
              Facility 1: Head Office & Main Fabrication
            </span>
            <h4 className="text-base font-bold text-navy-900">
              Gala No. 1, Merchant Industrial Estate No. 6, Golani Naka
            </h4>
            <p className="text-xs text-slate-500">
              Vasai East, Palghar - 401208, Maharashtra, India.
            </p>
          </div>

          <div className="space-y-2 md:pl-2">
            <span className="text-xs font-bold text-aqua-600 uppercase tracking-wider block">
              Facility 2: Machinery & Assembly Works
            </span>
            <h4 className="text-base font-bold text-navy-900">
              Gala No. 1, Gharat Compound, Nallasopara Phata
            </h4>
            <p className="text-xs text-slate-500">
              Nallasopara East, Palghar - 401209, Maharashtra, India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
