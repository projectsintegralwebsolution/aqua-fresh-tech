"use client";

import React, { useState } from "react";
import PageBanner from "@/components/PageBanner";
import { isIsolatedProductImage } from "@/lib/imageFit";
import { Filter, Eye, Sparkles } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "manufacturing" | "industrial-ro" | "mineral-water" | "bottling" | "installed-projects";
  categoryLabel: string;
  image: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Vasai Works Main Fabrication Shop",
    category: "manufacturing",
    categoryLabel: "Manufacturing",
    image: "/images/why.jpg",
    description: "In-house SS 304 skid fabrication and pipe fitting bay at Merchant Industrial Estate.",
  },
  {
    id: "g2",
    title: "Automatic 3000 LPH All-SS RO Plant",
    category: "industrial-ro",
    categoryLabel: "Industrial RO Plants",
    image: "/images/products/fully-stainless-steel-ro-plant.webp",
    description: "Fully automated stainless steel skid with high-pressure vertical multistage pump.",
  },
  {
    id: "g3",
    title: "Turnkey Mineral Water Bottling Facility",
    category: "installed-projects",
    categoryLabel: "Installed Projects",
    image: "/images/products/industrial-water-treatment-plant.webp",
    description: "Complete concept-to-commissioning packaged drinking water plant in Maharashtra.",
  },
  {
    id: "g4",
    title: "1000 LPH Skid Mounted Industrial RO",
    category: "industrial-ro",
    categoryLabel: "Industrial RO Plants",
    image: "/images/products/automatic-ro-water-treatment-plant.webp",
    description: "Compact 1000 LPH RO system ready for factory delivery.",
  },
  {
    id: "g5",
    title: "Fully Automatic Rotary Bottle RFC Monoblock",
    category: "bottling",
    categoryLabel: "Bottling Machinery",
    image: "/images/products/automatic-bottle-filling-line.webp",
    description: "3-in-1 bottle rinsing, pressure filling, and capping machine.",
  },
  {
    id: "g6",
    title: "20-Litre Jar Washing & Filling Machine",
    category: "bottling",
    categoryLabel: "Bottling Machinery",
    image: "/images/pro/20-liter-jar-filling-machine.png",
    description: "High-capacity automated bubble top 20L jar washing, sanitizing, and filling line.",
  },
  {
    id: "g7",
    title: "Mineral Water Treatment System with Ozone",
    category: "mineral-water",
    categoryLabel: "Mineral Water Plants",
    image: "/images/products/mineral-water-plant.webp",
    description: "Multi-barrier mineral water treatment unit with ozonated water buffer tanks.",
  },
  {
    id: "g8",
    title: "2000 LPH Industrial Reverse Osmosis Unit",
    category: "industrial-ro",
    categoryLabel: "Industrial RO Plants",
    image: "/images/products/commercial-ro-plant-diagram.webp",
    description: "High-recovery 2000 LPH reverse osmosis system with dual-media pre-treatment vessels.",
  },
  {
    id: "g9",
    title: "Mineral Water Bottling Line with Integrated RO",
    category: "bottling",
    categoryLabel: "Bottling Machinery",
    image: "/images/products/automatic-bottle-filling-line.webp",
    description: "Integrated inline packaging setup connecting RO storage directly to the bottling room.",
  },
  {
    id: "g10",
    title: "Industrial Water Softener Plant Installation",
    category: "installed-projects",
    categoryLabel: "Installed Projects",
    image: "/images/products/industrial-water-softener-filtration-plant.webp",
    description: "High-exchange capacity water softening installation for a commercial boiler system.",
  },
  {
    id: "g11",
    title: "Demineralisation (DM) Water Plant",
    category: "installed-projects",
    categoryLabel: "Installed Projects",
    image: "/images/products/dm-demineralization-plant.webp",
    description: "Two-bed Cation-Anion demineralizer delivering zero conductivity boiler feed water.",
  },
  {
    id: "g12",
    title: "Large Scale 25,000 LPH Industrial Plant",
    category: "industrial-ro",
    categoryLabel: "Industrial RO Plants",
    image: "/images/products/industrial-water-treatment-plant.webp",
    description: "Heavy-duty multi-stage reverse osmosis plant engineered for mega chemical processing.",
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const filterButtons = [
    { key: "all", label: "All Works" },
    { key: "manufacturing", label: "Manufacturing & Infrastructure" },
    { key: "industrial-ro", label: "Industrial RO Plants" },
    { key: "mineral-water", label: "Mineral Water Plants" },
    { key: "bottling", label: "Bottling Machinery" },
    { key: "installed-projects", label: "Installed Projects" },
  ];

  return (
    <div>
      <PageBanner
        badge="Visual Portfolio"
        title="Engineering & Project Gallery"
        subtitle="Browse actual photographs of our manufacturing workshops, industrial RO skids, mineral water installations, and automated bottling lines."
        breadcrumbs={[{ label: "Gallery" }]}
        theme="blue"
        stats={[
          { label: "Gallery Assets", value: "Real Works" },
          { label: "Fabrication Bays", value: "Vasai East" },
          { label: "Installations", value: "Pan-India" },
          { label: "Plant Capacities", value: "500 - 25K LPH" },
        ]}
      />

      {/* Gallery Section with Sticky Filter Bar */}
      <section className="relative bg-slate-50">
        {/* Filter Tabs */}
        <div className="sticky top-[64px] z-20 bg-white border-b border-slate-200/90 py-4 sm:py-5 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Filter By:
              </span>
              {filterButtons.map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => setActiveFilter(btn.key)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeFilter === btn.key
                      ? "bg-navy-900 text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
                >
                  <div
                    className={`relative h-64 w-full overflow-hidden ${
                      isIsolatedProductImage(item.image) ? "bg-white p-3" : "bg-slate-200"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full ${
                        isIsolatedProductImage(item.image) ? "object-contain" : "object-cover"
                      } group-hover:scale-105 transition-transform duration-500`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4 bg-navy-900/85 backdrop-blur-xs text-aqua-300 text-[11px] font-bold px-3 py-1 rounded-full border border-navy-700">
                      {item.categoryLabel}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <h3 className="text-lg font-bold text-navy-900 group-hover:text-aqua-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
