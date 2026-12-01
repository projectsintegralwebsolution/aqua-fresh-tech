"use client";

import React, { useState, useEffect, useRef } from "react";
import { useQuoteModal } from "@/context/QuoteModalContext";
import {
  X,
  Send,
  CheckCircle2,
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
  Sparkles,
} from "lucide-react";

const productOptions = [
  "Industrial RO Plant",
  "Mineral Water Plant",
  "Packaged Drinking Water Plant",
  "Water Treatment Plant",
  "Water Softening Plant",
  "DM Water Plant",
  "Commercial RO System",
  "Bottling Plant & Machinery",
  "Other",
];

const capacityOptions = [
  "500 LPH (0.5 m³/hr)",
  "750 LPH (0.75 m³/hr)",
  "1,000 LPH (1.0 m³/hr)",
  "2,000 LPH (2.0 m³/hr)",
  "3,000 LPH (3.0 m³/hr)",
  "5,000 LPH (5.0 m³/hr)",
  "10,000+ LPH (Mega Industrial)",
  "20-Litre Jar Bottling Line (100 - 600 JPH)",
  "Automatic Bottle Filling Line (24 - 120 BPM)",
  "Complete Turnkey Mineral Water Setup",
  "Custom Sizing / Not Sure",
];

export default function QuoteModal() {
  const { isOpen, options, closeQuoteModal } = useQuoteModal();
  const modalRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "India",
    productRequired: productOptions[0],
    capacityRequired: "1,000 LPH (1.0 m³/hr)",
    projectLocation: "",
    message: "",
    websiteTrap: "", // Honeypot field
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [inquiryId, setInquiryId] = useState("");

  // Sync initial product / capacity if passed via context
  useEffect(() => {
    if (isOpen) {
      if (options.product) {
        // Find matching or best product option
        const matched = productOptions.find(
          (p) =>
            p.toLowerCase().includes(options.product!.toLowerCase()) ||
            options.product!.toLowerCase().includes(p.toLowerCase())
        );
        setFormData((prev) => ({
          ...prev,
          productRequired: matched || options.product || productOptions[0],
          capacityRequired: options.capacity || prev.capacityRequired,
        }));
      }
    }
  }, [isOpen, options]);

  // Lock body scroll when modal is open and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeQuoteModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeQuoteModal]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Business Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Contact Number is required.";
    } else {
      const cleanPhone = formData.phone.replace(/[\s\-\(\)\+]/g, "");
      if (cleanPhone.length < 8) {
        newErrors.phone = "Please enter a valid contact number (at least 8 digits).";
      }
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required.";
    }

    if (!formData.productRequired) {
      newErrors.productRequired = "Please select a product or solution.";
    }

    if (!formData.projectLocation.trim()) {
      newErrors.projectLocation = "Project Location is required.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe your project requirements.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot detection
    if (formData.websiteTrap) {
      setStatus("success");
      setInquiryId(`AFT-${Date.now().toString().slice(-6)}`);
      return;
    }

    if (!validate()) {
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          companyName: formData.companyName,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          productRequired: formData.productRequired,
          capacityRequired: formData.capacityRequired,
          projectLocation: formData.projectLocation,
          message: formData.message,
          websiteTrap: formData.websiteTrap,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setInquiryId(data.enquiryId || `AFT-${Date.now().toString().slice(-6)}`);
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "Failed to submit enquiry. Please try again or call us directly."
        );
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network connection error. Please contact us directly at +91 9892788778.");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setFormData({
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "India",
      productRequired: productOptions[0],
      capacityRequired: capacityOptions[2],
      projectLocation: "",
      message: "",
      websiteTrap: "",
    });
    setErrors({});
    setErrorMessage("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-headline"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Backdrop overlay */}
      <div
        onClick={closeQuoteModal}
        className="fixed inset-0 bg-navy-950/75 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      ></div>

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl my-auto bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
      >
        {/* Top Aqua-Navy Gradient Accent Line */}
        <div className="h-2 w-full bg-gradient-to-r from-aqua-500 via-primary-light to-navy-800 flex-shrink-0"></div>

        {/* Modal Header */}
        <div className="relative px-6 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5 border-b border-slate-100 flex-shrink-0 bg-white">
          {/* Close (X) Button */}
          <button
            onClick={closeQuoteModal}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-navy-900 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-aqua-500"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-aqua-50 border border-aqua-100 text-aqua-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-aqua-600" />
            Direct Factory Consultation
          </div>

          <h2
            id="modal-headline"
            className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight"
          >
            Request a Free Consultation
          </h2>

          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
            Tell us about your water treatment requirements. Our technical team will get in touch with you to discuss the right solution.
          </p>
        </div>

        {/* Modal Body (Scrollable if screen is small) */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {status === "success" ? (
            /* Success State */
            <div className="py-10 px-4 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/25">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-2xl font-black text-emerald-950">
                Enquiry Successfully Received!
              </h3>

              <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                Reference ID: {inquiryId}
              </div>

              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-navy-900">{formData.fullName}</strong>. Our chief applications engineering team at our Vasai manufacturing works will review your specifications and contact you via phone and email within 24 hours.
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left text-xs text-slate-600 space-y-1">
                <div><strong>Product Requested:</strong> {formData.productRequired}</div>
                <div><strong>Plant Capacity:</strong> {formData.capacityRequired}</div>
                <div><strong>Location:</strong> {formData.projectLocation}, {formData.country}</div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                >
                  Submit Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={closeQuoteModal}
                  className="px-6 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* Enquiry Form */
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
              {/* Spam Honeypot Trap */}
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

              {/* Row 1: Full Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: "" });
                      }}
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden ${
                        errors.fullName
                          ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                          : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Business Email Address & Contact Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden ${
                        errors.email
                          ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                          : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Contact Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden ${
                        errors.phone
                          ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                          : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Row 3: Country & Product / Solution Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Country <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => {
                        setFormData({ ...formData, country: e.target.value });
                        if (errors.country) setErrors({ ...errors, country: "" });
                      }}
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden ${
                        errors.country
                          ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                          : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                      }`}
                    />
                  </div>
                  {errors.country && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Product / Solution Required <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={formData.productRequired}
                      onChange={(e) => {
                        setFormData({ ...formData, productRequired: e.target.value });
                        if (errors.productRequired) setErrors({ ...errors, productRequired: "" });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                    >
                      {productOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.productRequired && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.productRequired}</p>
                  )}
                </div>
              </div>

              {/* Row 4: Required Plant Capacity & Project Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Required Plant Capacity
                  </label>
                  <div className="relative">
                    <Gauge className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <select
                      value={formData.capacityRequired}
                      onChange={(e) =>
                        setFormData({ ...formData, capacityRequired: e.target.value })
                      }
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 outline-hidden transition-all"
                    >
                      {capacityOptions.map((cap, i) => (
                        <option key={i} value={cap}>
                          {cap}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Project Location <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.projectLocation}
                      onChange={(e) => {
                        setFormData({ ...formData, projectLocation: e.target.value });
                        if (errors.projectLocation) setErrors({ ...errors, projectLocation: "" });
                      }}
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden ${
                        errors.projectLocation
                          ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                          : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                      }`}
                    />
                  </div>
                  {errors.projectLocation && (
                    <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.projectLocation}</p>
                  )}
                </div>
              </div>

              {/* Message / Project Requirements */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Message / Project Requirements <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 transition-all outline-hidden resize-none ${
                      errors.message
                        ? "border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-400/20"
                        : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20"
                    }`}
                  ></textarea>
                </div>
                {errors.message && (
                  <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.message}</p>
                )}
              </div>

              {/* Error Notice */}
              {status === "error" && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full group flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-aqua-600 via-primary-DEFAULT to-navy-900 hover:from-aqua-500 hover:to-navy-850 shadow-md hover:shadow-lg transition-all active:scale-98 disabled:opacity-70 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Enquiry →</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Strict commercial confidentiality guaranteed. Direct factory response.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
