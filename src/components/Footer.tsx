"use client";

import React from "react";
import Link from "next/link";
import { companyInfo } from "@/data/companyInfo";
import { useQuoteModal } from "@/context/QuoteModalContext";
import {
  ShieldCheck,
  Settings,
  Headphones,
  Wrench,
  Handshake,
  Layers,
  LayoutGrid,
  MapPin,
  Factory,
  Phone,
  Mail,
  Clock,
  Send,
  Download,
  ChevronRight,
  Award,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <footer
      className="bg-[#030d1a] text-slate-300 relative overflow-hidden border-t border-[#0b213f] bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('/images/footer-bg.jpg')",
        backgroundPosition: "center bottom",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ========================================================================= */}
      {/* 1. TOP CERTIFICATION & FEATURES STRIP (5 Items with Cyan Line Icons)      */}
      {/* ========================================================================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="rounded-xl border border-cyan-500/35 bg-[#05162d]/85 backdrop-blur-md shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-center sm:text-left">
            {/* Feature 1 */}
            <div className="flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-5 sm:py-3.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-white tracking-wide">
                  ISO 9001:2015
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  Certified
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-5 sm:py-3.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                <Settings className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-white tracking-wide">
                  Custom RO &amp;
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  Water Treatment Solutions
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-5 sm:py-3.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                <Headphones className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-white tracking-wide">
                  End-to-End
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  Project Support
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-5 sm:py-3.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                <Wrench className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-white tracking-wide">
                  Installation &amp;
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  Commissioning
                </div>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-5 sm:py-3.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
                <Handshake className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-white tracking-wide">
                  Reliable
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  After-Sales Service
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN FOOTER (Four Columns Layout)                                      */}
      {/* ========================================================================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* --------------------------------------------------------------------- */}
          {/* COLUMN 1: Company Information (lg:col-span-4)                         */}
          {/* --------------------------------------------------------------------- */}
          <div className="lg:col-span-4 space-y-4">
            {/* Logo + Company Name & Tagline */}
            <div className="flex items-center gap-3.5">
              <div className="bg-white p-2 rounded-2xl shadow-md border border-white/20 flex-shrink-0 flex items-center justify-center">
                <img
                  src="/images/aqualogo.png"
                  alt="Aqua Fresh Technology Logo"
                  className="h-[54px] w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-wide leading-tight">
                  Aqua Fresh Technology
                </h3>
                <p className="text-xs font-semibold text-cyan-400 tracking-wide mt-0.5">
                  Pure Water. Engineered Excellence.
                </p>
              </div>
            </div>

            {/* Company Description */}
            <p className="text-xs text-slate-300/90 leading-relaxed font-normal">
              Aqua Fresh Technology is a premier manufacturer and exporter of
              Industrial Reverse Osmosis Plants, Mineral Water Treatment Systems,
              Packaged Drinking Water Plants, and Automatic Bottling Machinery.
              We provide end-to-end turnkey project execution from water testing
              and engineering to installation and BIS/ISI certification support.
            </p>

            {/* Three Trust Highlights (ISO, CE, Quality Assured) */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              {/* Badge 1: ISO 9001:2015 */}
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="leading-tight">
                  <span className="block text-xs font-bold text-white">ISO 9001:2015</span>
                  <span className="block text-[11px] text-slate-400">Certified</span>
                </div>
              </div>

              {/* Badge 2: CE Standards */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold tracking-wider text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800/60">
                  CE
                </span>
                <div className="leading-tight">
                  <span className="block text-xs font-bold text-white">CE</span>
                  <span className="block text-[11px] text-slate-400">CE Standards</span>
                </div>
              </div>

              {/* Badge 3: Quality Assured Products */}
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div className="leading-tight">
                  <span className="block text-xs font-bold text-white">Quality</span>
                  <span className="block text-[11px] text-slate-400">Assured Products</span>
                </div>
              </div>
            </div>

            {/* Business Operating Hours */}
            <div className="flex items-center gap-2 text-xs text-slate-300/90 pt-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              <span>Monday – Saturday: 9:00 AM – 7:30 PM (IST)</span>
            </div>

            {/* Action Buttons: Get a Quote & Download Brochure */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#0080c8] to-[#00a8e8] hover:from-[#0070b0] hover:to-[#0098d8] shadow-md hover:shadow-cyan-500/20 transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Get a Quote</span>
              </button>

              <a
                href="/pdf/1000-lph-ro.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-slate-200 hover:text-white bg-[#071930] hover:bg-[#0b2548] border border-cyan-500/35 hover:border-cyan-400/80 transition-all shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>

          {/* --------------------------------------------------------------------- */}
          {/* COLUMN 2: Equipment & Plants (lg:col-span-3)                          */}
          {/* --------------------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-3.5">
            <div>
              <div className="flex items-center gap-2 pb-1">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Equipment &amp; Plants
                </h4>
              </div>
              <div className="w-full h-px bg-cyan-500/20 mt-1 mb-3" />
            </div>

            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/category/industrial-ro-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Industrial RO Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/mineral-water-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Mineral Water Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/packaged-drinking-water-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Packaged Drinking Water Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/water-treatment-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Water Treatment Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/water-softening-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Water Softening Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/demineralisation-plants"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Demineralisation (DM) Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/commercial-ro-systems"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Commercial &amp; Institutional RO Systems</span>
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>View All Products &amp; Machines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* --------------------------------------------------------------------- */}
          {/* COLUMN 3: Solutions & Links (lg:col-span-2)                           */}
          {/* --------------------------------------------------------------------- */}
          <div className="lg:col-span-2 space-y-3.5">
            <div>
              <div className="flex items-center gap-2 pb-1">
                <LayoutGrid className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Solutions &amp; Links
                </h4>
              </div>
              <div className="w-full h-px bg-cyan-500/20 mt-1 mb-3" />
            </div>

            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/solutions"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Industrial RO Systems</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/category/turnkey-water-projects"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Turnkey Mineral Water Plants</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Industries We Serve</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>About Company</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/infrastructure"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Manufacturing Facilities</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/quality-certifications"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Certificates &amp; Standards</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Project Gallery</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="group flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* --------------------------------------------------------------------- */}
          {/* COLUMN 4: Factory & Offices (lg:col-span-3)                          */}
          {/* --------------------------------------------------------------------- */}
          <div className="lg:col-span-3 space-y-3.5">
            <div>
              <div className="flex items-center gap-2 pb-1">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  Factory &amp; Offices
                </h4>
              </div>
              <div className="w-full h-px bg-cyan-500/20 mt-1 mb-3" />
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              {/* Unit 1 */}
              <div>
                <div className="font-bold text-white flex items-center gap-1.5 mb-1">
                  <Factory className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Head Office &amp; Unit 1:</span>
                </div>
                <p className="pl-5 text-slate-400 text-[11px] sm:text-xs leading-relaxed">
                  Gala No. 1, Merchant Industrial Estate No. 6, Golani Naka,
                  Vasai East, Palghar, Mumbai - 401208, Maharashtra, India.
                </p>
              </div>

              {/* Unit 2 */}
              <div>
                <div className="font-bold text-white flex items-center gap-1.5 mb-1">
                  <Factory className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>Manufacturing Unit 2:</span>
                </div>
                <p className="pl-5 text-slate-400 text-[11px] sm:text-xs leading-relaxed">
                  Gala No. 1, Gharat Compound, Nallasopara Phata, Nallasopara East,
                  Palghar, Mumbai - 401209, Maharashtra, India.
                </p>
              </div>

              {/* Phone & Email Links */}
              <div className="pt-2 space-y-1.5 border-t border-white/10 text-xs">
                <a
                  href="tel:+919892788778"
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>+91 9892788778 / +91 9860286071</span>
                </a>

                <a
                  href="mailto:info@aquafreshtech.com"
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>info@aquafreshtech.com</span>
                </a>

                <a
                  href="mailto:aftvasai@gmail.com"
                  className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>aftvasai@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spacing above bottom bar so water-wave remains visible */}
      <div className="h-10 sm:h-14 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 3. BOTTOM COPYRIGHT & NAVIGATION BAR                                      */}
      {/* ========================================================================= */}
      <div className="bg-[#020914]/85 backdrop-blur-xs border-t border-white/10 py-4 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          {/* Left: Copyright */}
          <div className="text-center sm:text-left text-slate-400 text-xs font-normal">
            © 2026 Aqua Fresh Technology India. All Rights Reserved.
          </div>

          {/* Center: Social Media Icons (Circles) */}
          <div className="flex items-center gap-2">
            {/* WhatsApp */}
            <a
              href="https://wa.me/919892788778"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full bg-[#0a1a33] hover:bg-emerald-600 border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-xs"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={companyInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-[#0a1a33] hover:bg-[#0077b5] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-xs"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* Facebook */}
            <a
              href={companyInfo.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-[#0a1a33] hover:bg-[#1877f2] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-xs"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/aquafreshtech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-[#0a1a33] hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-xs"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* YouTube */}
            <a
              href={companyInfo.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-[#0a1a33] hover:bg-[#ff0000] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-xs"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          {/* Right / Center Navigation */}
          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <Link
              href="/privacy-policy"
              className="hover:text-cyan-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-600">|</span>
            <Link
              href="/terms"
              className="hover:text-cyan-400 transition-colors"
            >
              Terms of Business
            </Link>
            <span className="text-slate-600">|</span>
            <Link
              href="/sitemap.xml"
              className="hover:text-cyan-400 transition-colors"
            >
              Sitemap
            </Link>
          </div>

          {/* Far Right: Developed by Integral Web Solution */}
          <div className="text-slate-400 text-xs font-normal">
            Developed by{" "}
            <a
              href="https://integralwebsolution.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 font-semibold underline underline-offset-2 transition-colors"
            >
              Integral Web Solution
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
