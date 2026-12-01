"use client";

import React from "react";
import { companyInfo } from "@/data/companyInfo";
import ProductWhatsAppButton from "@/components/ProductWhatsAppButton";
import QuoteButton from "@/components/QuoteButton";
import { Sparkles, Phone } from "lucide-react";

interface ProductEnquiryCtaProps {
  productName: string;
  heading?: string;
  description?: string;
}

export default function ProductEnquiryCta({
  productName,
  heading,
  description,
}: ProductEnquiryCtaProps) {
  const displayHeading = heading || `Need an Engineered ${productName}?`;
  const displayDescription =
    description ||
    "Speak directly with our senior application engineers in Vasai, Mumbai. Share your raw water test parameters or site requirements for custom sizing, P&ID layout, and factory-direct pricing.";

  const rawPhone = companyInfo.phones.primary.replace(/\s+/g, "");

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Column: Badge, Heading, and Description */}
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f0f9ff] text-[#0284C7] border border-[#bae6fd] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Factory Direct Engineering</span>
            </span>

            {/* Main CTA Heading in Dark Navy #0B1930 with Roboto font */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1930] font-sans leading-tight">
              {displayHeading}
            </h3>

            {/* Supporting Paragraph in Dark Slate #475569 */}
            <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
              {displayDescription}
            </p>
          </div>

          {/* Right Column: WhatsApp, Quote, and Call Now Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full lg:w-auto justify-center flex-shrink-0">
            {/* WhatsApp Button with White Text */}
            <ProductWhatsAppButton
              productName={productName}
              className="w-full sm:w-auto shadow-md !text-white"
            />

            {/* Request Custom Proposal Button with White Text */}
            <QuoteButton
              product={productName}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#0284C7] hover:bg-[#0369a1] active:bg-[#075985] shadow-md hover:shadow-lg transition-all active:scale-95 whitespace-nowrap cursor-pointer text-center"
            >
              Request Custom Proposal
            </QuoteButton>

            {/* Call Now with Phone in Dark Navy #0B1930 and Phone Icon in Blue #0284C7 */}
            <a
              href={`tel:${rawPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-[#0B1930] bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all text-center shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#0284C7] flex-shrink-0" />
              <span>Call {companyInfo.phones.primary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
