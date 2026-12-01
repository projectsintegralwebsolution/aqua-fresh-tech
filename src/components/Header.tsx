"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { companyInfo } from "@/data/companyInfo";
import { productCategories } from "@/data/categoriesData";
import { useQuoteModal } from "@/context/QuoteModalContext";
import MegaMenu from "@/components/MegaMenu";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
} from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products", hasMegaMenu: true },
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Quality", href: "/quality-certifications" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="w-full relative z-40 bg-white">
      {/* Top Utility Bar */}
      <div className="bg-navy-900 text-slate-300 text-xs py-2 px-4 border-b border-navy-800">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a
              href={`tel:${companyInfo.phones.primary.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-aqua-400" />
              <span>{companyInfo.phones.primary}</span>
            </a>
            <span className="text-slate-700 hidden md:inline">|</span>
            <a
              href={`mailto:${companyInfo.emails.primary}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors hidden sm:flex"
            >
              <Mail className="w-3.5 h-3.5 text-aqua-400" />
              <span>{companyInfo.emails.primary}</span>
            </a>
            <span className="text-slate-700 hidden md:inline">|</span>
            <span className="flex items-center gap-1 text-slate-300 hidden lg:flex">
              <MapPin className="w-3.5 h-3.5 text-aqua-400" />
              <span>Vasai, Mumbai, Maharashtra, India</span>
            </span>
          </div>

          {/* Right: Accreditations & Hours */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-aqua-300 bg-aqua-950/60 px-2 py-0.5 rounded text-[11px] font-medium border border-aqua-800/50">
              <ShieldCheck className="w-3 h-3 text-aqua-400" />
              {companyInfo.isoCertified}
            </span>
            <span className="text-slate-400 hidden xl:inline">
              Turnkey Mineral Water & RO Plants
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-md py-1.5"
            : "relative bg-white py-2 border-b border-slate-100"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 xl:gap-4">
            {/* Company Logo */}
            <Link href="/" className="flex items-center gap-3 xl:gap-3.5 group flex-shrink-0">
              <div className="relative h-[62px] sm:h-[66px] w-auto flex items-center justify-center flex-shrink-0">
                <img
                  src="/images/aqualogo.png"
                  alt="Aqua Fresh Technology Logo"
                  className="h-[62px] sm:h-[66px] w-auto max-w-[115px] object-contain transition-transform group-hover:scale-102"
                />
              </div>
              <div className="hidden sm:block border-l border-slate-200 pl-3 xl:pl-3.5">
                <span className="block text-xs font-bold uppercase tracking-wider text-navy-850 whitespace-nowrap">
                  Aqua Fresh Technology
                </span>
                <span className="block text-[11px] text-slate-500 font-medium whitespace-nowrap hidden xl:block">
                  Industrial Water Treatment Plants
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() => setMegaMenuOpen(true)}
                    >
                      <button
                        onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-[13.5px] xl:text-[14.5px] transition-all duration-200 whitespace-nowrap cursor-pointer ${
                          isActive || megaMenuOpen
                            ? "text-aqua-700 bg-aqua-50 font-semibold"
                            : "text-navy-900/90 hover:text-aqua-600 hover:bg-slate-50 font-medium"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform duration-200 ${
                            megaMenuOpen ? "rotate-180 text-aqua-600" : "text-slate-400"
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onMouseEnter={() => setMegaMenuOpen(false)}
                    className={`inline-flex items-center px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-[13.5px] xl:text-[14.5px] transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-aqua-700 bg-aqua-50 font-semibold"
                        : "text-navy-900/90 hover:text-aqua-600 hover:bg-slate-50 font-medium"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Right Action: Get a Quote CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="group hidden sm:inline-flex items-center justify-center gap-2 h-10 px-4 xl:px-5 rounded-full font-bold text-xs sm:text-[13.5px] xl:text-[14px] text-white bg-gradient-to-r from-aqua-600 via-[#0369a1] to-navy-900 hover:from-aqua-500 hover:via-[#0284c7] hover:to-navy-800 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
          onMouseEnter={() => setMegaMenuOpen(true)}
        />
      </nav>

      {/* Spacer to prevent layout shift when nav is fixed */}
      {isScrolled && <div className="h-[73px]" aria-hidden="true" />}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex flex-col justify-start transition-all ${
            isScrolled ? "top-[64px]" : "top-[102px]"
          }`}
        >
          <div className="bg-white w-full max-h-[85vh] overflow-y-auto border-b border-slate-200 shadow-2xl p-5 space-y-4">
            {/* Mobile Nav Brand Header with Logo */}
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="relative h-[60px] w-auto flex items-center justify-center">
                <img
                  src="/images/aqualogo.png"
                  alt="Aqua Fresh Technology Logo"
                  className="h-[60px] w-auto object-contain"
                />
              </div>
              <div className="border-l border-slate-200 pl-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-navy-850">
                  Aqua Fresh Technology
                </span>
                <span className="block text-[11px] text-slate-500 font-medium">
                  Industrial Water Treatment Plants
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <Link
                href="/"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Home
              </Link>

              {/* Expandable Products in Mobile Drawer */}
              <div>
                <button
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <span>Products & Plants</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      mobileProductsOpen ? "rotate-180 text-aqua-600" : "text-slate-400"
                    }`}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl mt-1 border border-slate-100">
                    <Link
                      href="/products"
                      className="block px-3 py-2 rounded-lg text-sm font-bold text-aqua-700 hover:bg-aqua-50"
                    >
                      All Equipment Overview →
                    </Link>
                    {productCategories.map((c) => (
                      <Link
                        key={c.id}
                        href={`/category/${c.slug}`}
                        className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:text-aqua-600 hover:bg-white"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/solutions"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/solutions" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Solutions
              </Link>
              <Link
                href="/industries"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/industries" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Industries We Serve
              </Link>
              <Link
                href="/about"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/about" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                About
              </Link>
              <Link
                href="/infrastructure"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/infrastructure" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Manufacturing Infrastructure
              </Link>
              <Link
                href="/quality-certifications"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/quality-certifications" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Quality & Certifications
              </Link>
              <Link
                href="/gallery"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/gallery" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Plant & Project Gallery
              </Link>
              <Link
                href="/contact"
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === "/contact" ? "bg-aqua-50 text-aqua-700" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-aqua-600 hover:bg-aqua-700 shadow-md text-sm cursor-pointer"
              >
                Request Custom Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${companyInfo.phones.primary.replace(/\s+/g, "")}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 text-sm"
              >
                <Phone className="w-4 h-4 text-aqua-600" />
                Call: {companyInfo.phones.primary}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
