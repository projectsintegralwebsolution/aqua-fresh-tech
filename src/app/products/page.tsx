import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ProductCard from "@/components/ProductCard";
import QuoteButton from "@/components/QuoteButton";
import { productsData } from "@/data/productsData";
import { productCategories } from "@/data/categoriesData";
import { ShieldCheck, Filter, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Industrial RO Plants & Water Machinery Products Catalog",
  description:
    "Explore our complete range of Industrial Reverse Osmosis Plants, Mineral Water Processing Systems, DM Plants, Softeners, and Automatic Bottle Filling Machines.",
};

export default function ProductsPage() {
  return (
    <div>
      {/* Banner */}
      <PageBanner
        badge="Equipment & Machinery Catalog"
        title="Industrial Water Treatment Plants & Machinery"
        subtitle="Manufactured to ISO 9001:2015 standards in Vasai, Mumbai. Discover our proven range of industrial reverse osmosis systems, commercial water softeners, and automated bottling lines."
        breadcrumbs={[{ label: "Products" }]}
        theme="blue"
        stats={[
          { label: "Standard Models", value: "15+" },
          { label: "Capacities", value: "100 - 25K LPH" },
          { label: "TDS Rejection", value: "Up to 99%" },
          { label: "Warranty", value: "12 Months" },
        ]}
      />

      {/* Products Showcase with Sticky Filter Strip */}
      <section className="relative bg-slate-50">
        {/* Product Categories Quick Filter Strip */}
        <div className="sticky top-[64px] z-20 bg-white border-b border-slate-200/90 py-4 sm:py-5 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Categories:
              </span>
              <Link
                href="/products"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-navy-900 text-white whitespace-nowrap shadow-xs"
              >
                All Equipment ({productsData.length})
              </Link>
              {productCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-aqua-50 text-slate-700 hover:text-aqua-700 whitespace-nowrap border border-slate-200 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main Products Grid */}
        <div className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productsData.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Turnkey Assistance Box */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-850 to-primary-dark text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold text-aqua-400 uppercase tracking-wider block">
                Custom Engineering Services
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Need a Custom Water Treatment Skid or High-TDS Design?
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                Send us your raw water laboratory test report. Our chemical and mechanical engineers will run computerized membrane projections and design a tailored purification skid.
              </p>
            </div>
            <QuoteButton
              className="px-8 py-4 rounded-xl font-bold text-sm text-navy-950 bg-aqua-400 hover:bg-aqua-300 transition-all shadow-lg active:scale-95 whitespace-nowrap cursor-pointer"
            >
              Submit Raw Water Report
            </QuoteButton>
          </div>
        </div>
      </section>
    </div>
  );
}
