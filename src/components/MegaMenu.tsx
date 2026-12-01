"use client";

import React, { useState } from "react";
import Link from "next/link";
import { productCategories, ProductCategory } from "@/data/categoriesData";
import { productsData, ProductItem } from "@/data/productsData";
import {
  Droplet,
  Droplets,
  Package,
  Filter,
  Waves,
  FlaskConical,
  Building2,
  Factory,
  Cog,
  Briefcase,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Leaf,
  ShieldCheck,
  Wrench,
  Layers,
  Recycle,
} from "lucide-react";

const categoryIconMap: Record<string, React.ReactNode> = {
  "industrial-ro-plants": <Droplet className="w-4 h-4" />,
  "mineral-water-plants": <Droplets className="w-4 h-4" />,
  "packaged-drinking-water-plants": <Package className="w-4 h-4" />,
  "water-treatment-plants": <Filter className="w-4 h-4" />,
  "wastewater-treatment-plants": <Recycle className="w-4 h-4" />,
  "water-softening-plants": <Waves className="w-4 h-4" />,
  "demineralisation-plants": <FlaskConical className="w-4 h-4" />,
  "commercial-ro-systems": <Building2 className="w-4 h-4" />,
  "bottling-plants": <Factory className="w-4 h-4" />,
  "filling-machines": <Cog className="w-4 h-4" />,
  "turnkey-water-projects": <Briefcase className="w-4 h-4" />,
};

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
}

export default function MegaMenu({ isOpen, onClose, onMouseEnter }: MegaMenuProps) {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>(
    productCategories[0]?.slug || "industrial-ro-plants"
  );

  if (!isOpen) return null;

  const activeCategory: ProductCategory =
    productCategories.find((c) => c.slug === activeCategorySlug) ||
    productCategories[0];

  const categoryProducts: ProductItem[] = productsData.filter(
    (p) => p.categorySlug === activeCategorySlug
  );

  // Take up to 4 popular models for display in the 2x2 grid
  const popularModels = categoryProducts.slice(0, 4);

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onClose}
      className="absolute top-full left-0 right-0 w-full pt-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden grid grid-cols-12 min-h-[510px]">
          {/* ========================================================= */}
          {/* AREA 1: Product Category Navigation (Left Navy Column)   */}
          {/* ========================================================= */}
          <div className="col-span-12 lg:col-span-3 bg-[#07172e] text-white p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              {/* Header: Our Product Range */}
              <div className="flex items-center gap-2.5 text-sm font-bold tracking-wide text-white border-b border-white/10 pb-3 mb-3">
                <Layers className="w-4 h-4 text-aqua-400" />
                <span>Our Product Range</span>
              </div>

              {/* Category List */}
              <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1 custom-scroll">
                {productCategories.map((cat) => {
                  const isActive = cat.slug === activeCategorySlug;
                  const icon = categoryIconMap[cat.slug] || <Droplets className="w-4 h-4" />;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onMouseEnter={() => setActiveCategorySlug(cat.slug)}
                      onClick={() => setActiveCategorySlug(cat.slug)}
                      className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all duration-150 ${
                        isActive
                          ? "bg-[#00a8e8] text-white shadow-md shadow-sky-900/30 font-bold"
                          : "text-slate-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-1">
                        <span
                          className={`flex-shrink-0 ${
                            isActive ? "text-white" : "text-aqua-400 group-hover:text-aqua-300"
                          }`}
                        >
                          {icon}
                        </span>
                        <span className="truncate">{cat.name}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 flex-shrink-0 transition-transform ${
                          isActive
                            ? "text-white translate-x-0.5"
                            : "text-slate-400 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle Aqua Glow / Wave graphic at bottom of left column */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden opacity-35 z-0">
              <svg viewBox="0 0 300 90" fill="none" className="w-full h-auto text-aqua-400">
                <path
                  d="M0,60 C75,95 150,20 225,50 C265,65 290,40 300,35 L300,90 L0,90 Z"
                  fill="currentColor"
                />
                <path
                  d="M0,75 C90,40 180,85 270,55 C285,50 295,45 300,42 L300,90 L0,90 Z"
                  fill="#00a8e8"
                  opacity="0.6"
                />
              </svg>
            </div>
          </div>

          {/* ========================================================= */}
          {/* AREA 2: Featured Category Showcase (Middle Column)        */}
          {/* ========================================================= */}
          <div className="col-span-12 lg:col-span-4 bg-gradient-to-b from-white via-white to-sky-50/40 p-5 sm:p-6 flex flex-col justify-between border-r border-slate-100 relative overflow-hidden">
            <div className="relative z-10">
              {/* Category Subtitle Tag */}
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-slate-400 mb-2.5 block">
                Featured Category
              </span>

              {/* Category Title & Icon & Count Badge */}
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shadow-xs flex-shrink-0">
                  {categoryIconMap[activeCategory.slug] || <Droplets className="w-5 h-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-navy-950 tracking-tight leading-snug">
                    {activeCategory.name}
                  </h3>
                  <div className="mt-1">
                    <span className="inline-block bg-sky-50 text-sky-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-sky-100/80">
                      {activeCategory.productCount || `${categoryProducts.length} Models Available`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Short Category Description */}
              <p className="text-xs text-slate-500 leading-relaxed mt-2.5 line-clamp-2">
                {activeCategory.shortDescription}
              </p>

              {/* Large Equipment Cutout Image */}
              <div className="relative h-44 w-full flex items-center justify-center my-3 group">
                <div className="absolute inset-0 bg-radial from-sky-100/60 via-transparent to-transparent opacity-70 rounded-full blur-xl pointer-events-none" />
                <img
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  className="max-h-40 w-auto max-w-[92%] object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* 4 Feature Micro Badges in a Row */}
              <div className="grid grid-cols-4 gap-2 mb-3">
                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/80 border border-slate-100 shadow-xs">
                  <Sparkles className="w-4 h-4 text-sky-500 mb-1" />
                  <span className="text-[10px] font-bold text-navy-900 leading-tight">
                    High Performance
                  </span>
                </div>

                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/80 border border-slate-100 shadow-xs">
                  <Leaf className="w-4 h-4 text-emerald-500 mb-1" />
                  <span className="text-[10px] font-bold text-navy-900 leading-tight">
                    Energy Efficient
                  </span>
                </div>

                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/80 border border-slate-100 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-sky-500 mb-1" />
                  <span className="text-[10px] font-bold text-navy-900 leading-tight">
                    Reliable Operation
                  </span>
                </div>

                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/80 border border-slate-100 shadow-xs">
                  <Wrench className="w-4 h-4 text-sky-500 mb-1" />
                  <span className="text-[10px] font-bold text-navy-900 leading-tight">
                    Low Maintenance
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom View All Button */}
            <div className="relative z-10 pt-1">
              <Link
                href={`/category/${activeCategory.slug}`}
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-gradient-to-r from-[#0080c8] to-[#00a8e8] hover:from-[#0070b0] hover:to-[#0098d8] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
              >
                <span>View All {activeCategory.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Subtle soft water wave in center column */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-20 z-0">
              <svg viewBox="0 0 400 80" fill="none" className="w-full h-auto text-sky-400">
                <path
                  d="M0,45 C120,75 220,15 320,40 C360,50 380,45 400,42 L400,80 L0,80 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          {/* ========================================================= */}
          {/* AREA 3: Product Model Cards (Right Column 2x2 Grid)       */}
          {/* ========================================================= */}
          <div className="col-span-12 lg:col-span-5 bg-[#fbfcfe] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              {/* Header row: Popular Models & View All Link */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <h4 className="text-base font-extrabold text-navy-950">Popular Models</h4>
                <Link
                  href={`/category/${activeCategory.slug}`}
                  onClick={onClose}
                  className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
                >
                  <span>View All Models</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* 2x2 Grid of Product Cards */}
              {popularModels.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {popularModels.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/products/${prod.slug}`}
                      onClick={onClose}
                      className="group bg-white rounded-2xl p-3 border border-slate-200/90 hover:border-sky-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top: Thumbnail & Title/Capacity */}
                        <div className="flex items-start gap-2.5">
                          <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 flex-shrink-0 flex items-center justify-center overflow-hidden p-1">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h5 className="text-xs font-bold text-navy-950 group-hover:text-sky-600 transition-colors line-clamp-2 leading-tight">
                              {prod.name}
                            </h5>
                            <span className="inline-block bg-sky-50 text-sky-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-sky-100/80 mt-1 truncate max-w-full">
                              {prod.capacity}
                            </span>
                          </div>
                        </div>

                        {/* Short Description */}
                        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mt-2">
                          {prod.shortDescription}
                        </p>
                      </div>

                      {/* Bottom Link: Explore Product */}
                      <div className="text-[11px] font-bold text-sky-600 group-hover:text-sky-700 flex items-center gap-1 mt-2.5 pt-2 border-t border-slate-100">
                        <span>Explore Product</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-slate-200 my-4">
                  <p className="text-xs font-medium text-slate-500">
                    Custom engineered equipment models and capacities available upon request.
                  </p>
                  <Link
                    href={`/category/${activeCategory.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 mt-3"
                  >
                    View Category Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Bottom Accent / Wave SVG in right column */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-20 z-0">
              <svg viewBox="0 0 500 80" fill="none" className="w-full h-auto text-sky-400">
                <path
                  d="M0,50 C150,20 300,70 450,35 C480,28 495,30 500,32 L500,80 L0,80 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
