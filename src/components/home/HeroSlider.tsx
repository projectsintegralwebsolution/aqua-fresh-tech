"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import { useQuoteModal } from "@/context/QuoteModalContext";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Award,
  PhoneCall,
  Sparkles,
  Droplets,
  CheckCircle2,
} from "lucide-react";

const slides = [
  {
    id: 1,
    badge: "Industrial Water Purification Systems",
    headline: "Advanced Water Treatment Solutions for a Better Tomorrow",
    description:
      "Engineered water purification systems designed to deliver reliable performance, efficient treatment and consistent water quality for industrial manufacturing, boilers, and process plants.",
    primaryCtaText: "Explore Our Solutions",
    primaryCtaLink: "/solutions",
    secondaryCtaText: "Request Sizing & Quote",
    secondaryCtaLink: "#quote-modal",
    image: "/images/hero/hero-slide-1.webp",
    fallbackImage: "/images/hero/hero-slide-1.jpg",
    objectPosition: "object-[80%_center] sm:object-center",
    stats: [
      { label: "TDS Reduction", value: "98.5%" },
      { label: "Installed Plants", value: "500+" },
      { label: "ISO Certified", value: "9001:2015" },
    ],
    accentGradient: "from-navy-950/85 via-navy-950/50 to-transparent",
    themeColor: "aqua",
  },
  {
    id: 2,
    badge: "Turnkey Bottled Water Production",
    headline: "Complete Mineral Water Plant Solutions",
    description:
      "Comprehensive plant design, manufacturing, installation and turnkey solutions for packaged drinking water businesses, with automated bottle filling lines and BIS IS 14543 laboratory support.",
    primaryCtaText: "Discover Our Plants",
    primaryCtaLink: "/category/mineral-water-plants",
    secondaryCtaText: "Turnkey Project Guide",
    secondaryCtaLink: "/products/turnkey-water-project",
    image: "/images/hero/hero-slide-2.webp",
    fallbackImage: "/images/hero/hero-slide-2.jpg",
    objectPosition: "object-[85%_center] sm:object-center",
    stats: [
      { label: "Bottling Lines", value: "24-120 BPM" },
      { label: "ISI Lab Setup", value: "Complete" },
      { label: "Turnkey Support", value: "End-to-End" },
    ],
    accentGradient: "from-navy-950/85 via-navy-950/50 to-transparent",
    themeColor: "teal",
  },
  {
    id: 3,
    badge: "Precision Reverse Osmosis Engineering",
    headline: "Engineering Pure Water. Delivering Excellence.",
    description:
      "Advanced RO, DM, and water softening systems engineered in Vasai, Mumbai for pharmaceuticals, food & beverage, hospitality, and heavy manufacturing utilities.",
    primaryCtaText: "Get a Consultation",
    primaryCtaLink: "#quote-modal",
    secondaryCtaText: "View Equipment Catalog",
    secondaryCtaLink: "/products",
    image: "/images/hero/hero-slide-3.webp",
    fallbackImage: "/images/hero/hero-slide-3.jpg",
    objectPosition: "object-[85%_center] sm:object-center",
    stats: [
      { label: "Capacity Range", value: "500 - 25,000 LPH" },
      { label: "Export Markets", value: "12+ Countries" },
      { label: "Engineering Heritage", value: "20+ Years" },
    ],
    accentGradient: "from-navy-950/85 via-navy-950/50 to-transparent",
    themeColor: "blue",
  },
];

export default function HeroSlider() {
  const { openQuoteModal } = useQuoteModal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[620px] lg:min-h-[700px] flex items-center bg-navy-950 overflow-hidden text-white"
    >
      {/* Slides Container */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with Crisp Lighting & Subtle Parallax Effect */}
            <div className="absolute inset-0">
              <picture>
                <source srcSet={slide.image} type="image/webp" />
                <img
                  src={slide.fallbackImage}
                  alt={slide.headline}
                  className={`w-full h-full object-cover ${slide.objectPosition} transform scale-102 transition-transform duration-7000 ease-out`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </picture>
              {/* Exactly 30% Overlay for All Hero Slider Banners */}
              <div className="absolute inset-0 bg-navy-950/30 pointer-events-none"></div>
            </div>

            {/* Slide Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center py-20 lg:py-24">
              <div className="max-w-3xl space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-aqua-300 text-xs sm:text-sm font-bold uppercase tracking-wider animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <Sparkles className="w-4 h-4 text-aqua-400" />
                  <span>{slide.badge}</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_3px_12px_rgba(7,18,36,0.95)] animate-in fade-in slide-in-from-bottom-4 duration-700">
                  {slide.headline}
                </h1>

                {/* Supporting Description */}
                <p className="text-white text-base sm:text-xl font-medium leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(7,18,36,0.9)] animate-in fade-in slide-in-from-bottom-6 duration-900">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                  {slide.primaryCtaLink === "#quote-modal" ? (
                    <button
                      type="button"
                      onClick={() => openQuoteModal()}
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-sm sm:text-base text-navy-950 bg-aqua-400 hover:bg-aqua-300 shadow-xl hover:shadow-aqua-400/20 hover:scale-102 active:scale-98 transition-all cursor-pointer"
                    >
                      <span>{slide.primaryCtaText}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <Link
                      href={slide.primaryCtaLink}
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-sm sm:text-base text-navy-950 bg-aqua-400 hover:bg-aqua-300 shadow-xl hover:shadow-aqua-400/20 hover:scale-102 active:scale-98 transition-all"
                    >
                      <span>{slide.primaryCtaText}</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  )}

                  {slide.secondaryCtaLink === "#quote-modal" ? (
                    <button
                      type="button"
                      onClick={() => openQuoteModal()}
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-102 active:scale-98 cursor-pointer"
                    >
                      <span>{slide.secondaryCtaText}</span>
                    </button>
                  ) : (
                    <Link
                      href={slide.secondaryCtaLink}
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-102 active:scale-98"
                    >
                      <span>{slide.secondaryCtaText}</span>
                    </Link>
                  )}
                </div>

                {/* Slide Metrics Strip */}
                <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/15 max-w-xl">
                  {slide.stats.map((st, i) => (
                    <div key={i}>
                      <div className="text-2xl sm:text-3xl font-extrabold text-white">
                        {st.value}
                      </div>
                      <div className="text-xs text-slate-300 font-medium mt-0.5">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <div className="absolute z-30 bottom-8 right-6 sm:right-12 flex items-center gap-3">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-navy-900/80 hover:bg-aqua-600 text-white border border-white/20 flex items-center justify-center transition-colors active:scale-95 backdrop-blur-sm"
          aria-label="Previous Hero Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-navy-900/80 hover:bg-aqua-600 text-white border border-white/20 flex items-center justify-center transition-colors active:scale-95 backdrop-blur-sm"
          aria-label="Next Hero Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute z-30 bottom-10 left-6 sm:left-12 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full h-2 ${
              i === currentSlide
                ? "w-10 bg-aqua-400"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
