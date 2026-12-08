import React from "react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import { companyInfo } from "@/data/companyInfo";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Building,
  Factory,
  ShieldCheck,
  Send,
  ExternalLink,
} from "lucide-react";

export const metadata = {
  title: "Contact Aqua Fresh Technology | Vasai, Mumbai Factory & Office",
  description:
    "Contact Aqua Fresh Technology for industrial RO plants, water softening, and mineral water bottling systems. Call 7738157541 or visit our works in Vasai East, Mumbai.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.number}?text=${encodeURIComponent(
    companyInfo.whatsapp.defaultMessage
  )}`;

  return (
    <div>
      <PageBanner
        badge="Get In Touch"
        title="Contact Our Factory & Technical Sales Team"
        subtitle="Speak directly with our senior water treatment engineers in Vasai, Mumbai, or schedule an in-person plant demonstration."
        breadcrumbs={[{ label: "Contact Us" }]}
        theme="navy"
        stats={[
          { label: "Phone Support", value: "24/7 Available" },
          { label: "WhatsApp Desk", value: "Instant Reply" },
          { label: "Factory Tours", value: "Mon - Sat" },
          { label: "Location", value: "Vasai, Mumbai" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Contact Coordinates & Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold text-aqua-600 uppercase tracking-wider block mb-1">
                  Direct Communication
                </span>
                <h2 className="text-3xl font-black text-navy-900 tracking-tight">
                  We're Here to Engineer Your Pure Water Solution
                </h2>
                <p className="text-slate-600 text-base mt-2 leading-relaxed">
                  Have questions about raw water TDS reduction, plant sizing, power requirements, or BIS licensing? Our engineering team is ready to assist.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Phone Call */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-aqua-100 text-aqua-700 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                      Phone & Technical Call Lines
                    </h4>
                    <div className="mt-1 space-y-0.5 text-sm font-semibold text-slate-800">
                      <div>
                        <a href={`tel:${companyInfo.phones.primary.replace(/\s+/g, "")}`} className="hover:text-aqua-600 transition-colors">
                          {companyInfo.phones.primary}
                        </a>
                      </div>
                      {companyInfo.phones.sales && companyInfo.phones.sales !== companyInfo.phones.primary && (
                        <div>
                          <a href={`tel:${companyInfo.phones.sales.replace(/\s+/g, "")}`} className="hover:text-aqua-600 transition-colors">
                            {companyInfo.phones.sales} (Sales & Sizing)
                          </a>
                        </div>
                      )}
                      {companyInfo.phones.support && companyInfo.phones.support !== companyInfo.phones.primary && (
                        <div className="text-xs text-slate-500 font-normal">
                          Support Hotline: {companyInfo.phones.support}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                      Email Addresses
                    </h4>
                    <div className="mt-1 space-y-0.5 text-sm font-semibold text-slate-800">
                      <div>
                        <a href={`mailto:${companyInfo.emails.primary}`} className="hover:text-emerald-600 transition-colors">
                          {companyInfo.emails.primary}
                        </a>
                      </div>
                      {companyInfo.emails.support && companyInfo.emails.support !== companyInfo.emails.primary && (
                        <div>
                          <a href={`mailto:${companyInfo.emails.support}`} className="hover:text-emerald-600 transition-colors text-xs text-slate-500">
                            {companyInfo.emails.support}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* WhatsApp Direct Chat Box */}
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-md">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-emerald-950">
                        Chat on WhatsApp
                      </h4>
                      <p className="text-xs text-emerald-700">
                        Instant quotes & machinery photos
                      </p>
                    </div>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                  >
                    <span>Message Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Physical Locations */}
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 text-xs text-slate-600">
                  <div>
                    <span className="font-bold text-navy-900 flex items-center gap-1.5 mb-1 text-sm">
                      <MapPin className="w-4 h-4 text-aqua-600" />
                      Head Office & Works Unit 1:
                    </span>
                    <p className="pl-5 leading-relaxed">
                      {companyInfo.addresses.headOffice.line1}, {companyInfo.addresses.headOffice.line2}, {companyInfo.addresses.headOffice.city} - {companyInfo.addresses.headOffice.pincode}, {companyInfo.addresses.headOffice.state}, India.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60">
                    <span className="font-bold text-navy-900 flex items-center gap-1.5 mb-1 text-sm">
                      <Factory className="w-4 h-4 text-emerald-600" />
                      Manufacturing Unit 2:
                    </span>
                    <p className="pl-5 leading-relaxed">
                      {companyInfo.addresses.manufacturingUnit2.line1}, {companyInfo.addresses.manufacturingUnit2.line2}, {companyInfo.addresses.manufacturingUnit2.city} - {companyInfo.addresses.manufacturingUnit2.pincode}, {companyInfo.addresses.manufacturingUnit2.state}, India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Unique Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                formTitle="Send Us a Message / Technical Inquiry"
                formSubtitle="Receive technical sizing, budget estimates, and P&ID engineering schematics from our Vasai engineering team."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black text-navy-900">
                Factory Location Map (Vasai East, Mumbai)
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Merchant Industrial Estate No. 6, Golani Naka, Vasai East, Palghar, Maharashtra.
              </p>
            </div>
            <a
              href={companyInfo.addresses.headOffice.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-navy-900 text-xs font-bold hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>Open in Google Maps App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-96 bg-slate-200">
            <iframe
              title="Aqua Fresh Technology Factory Location"
              src="https://maps.google.com/maps?q=Merchant+Industrial+Estate+No.+6+Golani+Naka+Vasai+East+401208&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
