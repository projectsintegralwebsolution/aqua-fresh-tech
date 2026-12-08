import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { companyInfo } from "@/data/companyInfo";
import { isIsolatedProductImage } from "@/lib/imageFit";
import {
  Factory,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  MapPin,
  ArrowRight,
  Hammer,
  Gauge,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Manufacturing Facilities & Infrastructure in Vasai, Mumbai",
  description:
    "Tour the state-of-the-art manufacturing infrastructure of Aqua Fresh Technology in Vasai and Nallasopara, Mumbai. In-house SS fabrication, hydro-testing, and automated assembly bays.",
};

export default function InfrastructurePage() {
  const capabilities = [
    {
      title: "Precision SS Argon TIG Welding & Fabrication",
      desc: "Our workshop features heavy-duty sheet shearing, argon gas purged orbital and manual TIG welding rigs, producing sanitary stainless steel SS 304 / SS 316 skids with zero corrosion risk.",
      img: "/images/why.jpg",
    },
    {
      title: "Monoblock Bottle & Jar Machinery Assembly",
      desc: "Cleanroom assembly line dedicated to high-speed 3-in-1 rotary bottle rinsing, filling, and capping monoblocks as well as 20-litre bubble top jar packaging systems.",
      img: "/images/products/automatic-bottle-filling-line.webp",
    },
    {
      title: "Hydrostatic Pressure Testing & Flow Calibration Bay",
      desc: "Every high-pressure reverse osmosis and demineralisation skid is tested continuously for 24 hours under hydrostatic pressures up to 25 Bar before dispatch.",
      img: "/images/products/fully-stainless-steel-ro-plant.webp",
    },
    {
      title: "Electrical Panel Shop & PLC Automation",
      desc: "In-house electrical engineering division assembling motor control centers, VFDs, conductivity telemetry, and Siemens / Schneider touchscreen PLC panels.",
      img: "/images/pro/turnkey-project2.jpg",
    },
  ];

  return (
    <div>
      <PageBanner
        badge="Manufacturing Powerhouse"
        title="Manufacturing Facilities & Infrastructure"
        subtitle="Explore our advanced fabrication workshops, machinery assembly halls, and rigorous quality testing bays located in Vasai East and Nallasopara, Mumbai."
        breadcrumbs={[{ label: "Infrastructure" }]}
        theme="dark"
        stats={[
          { label: "Manufacturing Bays", value: "2 Units" },
          { label: "Hydrostatic Testing", value: "Up to 25 Bar" },
          { label: "SS Fabrication", value: "SS 304 / 316" },
          { label: "Quality Standard", value: "ISO 9001:2015" },
        ]}
      />

      {/* Facilities Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
              <Factory className="w-3.5 h-3.5 text-aqua-600" />
              Heavy Industrial Infrastructure
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
              In-House Capabilities from Raw Steel to Commissioned Plant
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Unlike traders or aggregators, Aqua Fresh Technology controls 100% of the manufacturing and testing workflow in our own Vasai facilities. This ensures unmatched structural integrity, precision pipe fitting, and strict quality control.
            </p>
          </div>

          {/* 4 Infrastructure Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div
                  className={`h-64 sm:h-72 w-full overflow-hidden ${
                    isIsolatedProductImage(cap.img) ? "bg-white p-3" : "bg-slate-200"
                  }`}
                >
                  <img
                    src={cap.img}
                    alt={cap.title}
                    className={`w-full h-full ${
                      isIsolatedProductImage(cap.img) ? "object-contain" : "object-cover"
                    } hover:scale-105 transition-transform duration-500`}
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-2">
                  <h3 className="text-xl font-bold text-navy-900">{cap.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Addresses & Physical Units */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-black text-navy-900">
              Our Physical Production Locations
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              We welcome prospective plant operators and industrial clients to visit our works for live demonstrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Unit 1 */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-aqua-50 text-aqua-600 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy-900">
                    Unit 1: Head Office & Main Fabrication
                  </h4>
                  <span className="text-xs text-slate-500">
                    Merchant Industrial Estate, Vasai East
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-base leading-relaxed pl-15">
                {companyInfo.addresses.headOffice.line1}, {companyInfo.addresses.headOffice.line2}, {companyInfo.addresses.headOffice.city} - {companyInfo.addresses.headOffice.pincode}, {companyInfo.addresses.headOffice.state}, India.
              </p>
              <div className="pt-2 pl-15">
                <a
                  href={companyInfo.addresses.headOffice.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-aqua-600 hover:text-aqua-800"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>

            {/* Unit 2 */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy-900">
                    Unit 2: Machinery & Assembly Works
                  </h4>
                  <span className="text-xs text-slate-500">
                    Nallasopara Phata, Nallasopara East
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-base leading-relaxed pl-15">
                {companyInfo.addresses.manufacturingUnit2.line1}, {companyInfo.addresses.manufacturingUnit2.line2}, {companyInfo.addresses.manufacturingUnit2.city} - {companyInfo.addresses.manufacturingUnit2.pincode}, {companyInfo.addresses.manufacturingUnit2.state}, India.
              </p>
              <div className="pt-2 pl-15">
                <a
                  href={companyInfo.addresses.manufacturingUnit2.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-800"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
