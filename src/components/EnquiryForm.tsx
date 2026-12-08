"use client";

import React, { useState } from "react";
import { productCategories } from "@/data/categoriesData";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  Gauge,
  MapPin,
  MessageSquare,
} from "lucide-react";

interface EnquiryFormProps {
  initialProduct?: string;
  formTitle?: string;
  formSubtitle?: string;
}

export default function EnquiryForm({
  initialProduct = "",
  formTitle = "Request Engineering Consultation & Quote",
  formSubtitle = "Receive technical plant sizing, P&ID schema guidance, and factory-direct pricing within 24 hours.",
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "India",
    productRequired: initialProduct || "Industrial RO Plants",
    capacityRequired: "1000 LPH",
    projectLocation: "",
    message: "",
    // Honeypot for spam
    websiteTrap: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const capacities = [
    "500 LPH (0.5 m³/hr)",
    "750 LPH (0.75 m³/hr)",
    "1,000 LPH (1.0 m³/hr)",
    "2,000 LPH (2.0 m³/hr)",
    "3,000 LPH (3.0 m³/hr)",
    "5,000 LPH (5.0 m³/hr)",
    "10,000 LPH (10 m³/hr)",
    "25,000+ LPH (Mega Industrial)",
    "20-Litre Jar Bottling Line (100 - 600 JPH)",
    "Automatic Bottle RFC Line (24 - 120 BPM)",
    "Complete Turnkey Plant Setup",
    "Other / Custom Specification",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.websiteTrap) {
      setStatus("success");
      return;
    }

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields (Name, Email, and Phone).");
      return;
    }

    // Basic phone validation
    const cleanPhone = formData.phone.replace(/[\s\-\(\)\+]/g, "");
    if (cleanPhone.length < 8) {
      setStatus("error");
      setErrorMessage("Please enter a valid phone number with area / country code.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit enquiry. Please try again or call directly.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network error occurred. Please contact us directly at aftvasai@gmail.com.");
    }
  };

  return (
    <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden p-6 sm:p-10">
      {/* Decorative Industrial Top Bar Gradient */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-aqua-500 via-primary-light to-navy-800"></div>

      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-100 text-aqua-700 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-aqua-600" />
          Direct Factory Quote
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
          {formTitle}
        </h3>
        <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
          {formSubtitle}
        </p>
      </div>

      {status === "success" ? (
        <div className="py-12 px-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h4 className="text-xl font-bold text-emerald-900">
            Enquiry Successfully Submitted!
          </h4>
          <p className="text-emerald-700 text-sm max-w-md mx-auto leading-relaxed">
            Thank you, <span className="font-semibold">{formData.fullName}</span>. Our senior water treatment engineering team in Vasai will review your requirements and reach out within 24 hours with technical specifications and an official quotation.
          </p>
          <div className="pt-2 text-xs text-emerald-600">
            Need urgent assistance? Call us directly at <a href="tel:7738157541" className="font-bold hover:underline">7738157541</a>.
          </div>
          <button
            onClick={() => {
              setStatus("idle");
              setFormData({
                fullName: "",
                companyName: "",
                email: "",
                phone: "",
                country: "India",
                productRequired: "Industrial RO Plants",
                capacityRequired: "1000 LPH",
                projectLocation: "",
                message: "",
                websiteTrap: "",
              });
            }}
            className="mt-4 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors"
          >
            Submit Another Technical Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot field (hidden from real users) */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="websiteTrap"
              value={formData.websiteTrap}
              onChange={(e) => setFormData({ ...formData, websiteTrap: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Grid 1: Personal / Company Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Company / Enterprise Name
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>
          </div>

          {/* Grid 2: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Contact Number (WhatsApp Enabled) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>
          </div>

          {/* Grid 3: Product Required & Plant Capacity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Equipment / Product Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Equipment / Solution Required
              </label>
              <div className="relative">
                <select
                  value={formData.productRequired}
                  onChange={(e) => setFormData({ ...formData, productRequired: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                >
                  {productCategories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Mineral Water Bottling Plant with RFC">
                    Mineral Water Bottling Line (RFC Monoblock)
                  </option>
                  <option value="20-Liter Jar Washing & Filling Machine">
                    20-Litre Jar Filling Machine
                  </option>
                  <option value="Complete Turnkey Mineral Water Project">
                    Turnkey Project (Plant + Lab + BIS Setup)
                  </option>
                </select>
              </div>
            </div>

            {/* Capacity */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Estimated Plant Capacity
              </label>
              <div className="relative">
                <Gauge className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <select
                  value={formData.capacityRequired}
                  onChange={(e) => setFormData({ ...formData, capacityRequired: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                >
                  {capacities.map((cap, i) => (
                    <option key={i} value={cap}>
                      {cap}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Grid 4: Project Location & Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Project Location */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Project Installation City / State
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={formData.projectLocation}
                  onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Country
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                />
              </div>
            </div>
          </div>

          {/* Technical Specifications / Message */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Specific Water Quality / Technical Requirements (Optional)
            </label>
            <div className="relative">
              <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all resize-none"
              ></textarea>
            </div>
          </div>

          {/* Error notice */}
          {status === "error" && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full group flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-aqua-600 via-primary-DEFAULT to-navy-850 hover:from-aqua-500 hover:to-navy-800 shadow-lg hover:shadow-xl transition-all active:scale-98 disabled:opacity-70 cursor-pointer"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing Engineering Request...</span>
              </>
            ) : (
              <>
                <span>Submit Technical Enquiry & Get Quotation</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          <p className="text-center text-[11px] text-slate-600">
            🔒 Your data is protected by strict corporate confidentiality. We do not spam.
          </p>
        </form>
      )}
    </div>
  );
}
