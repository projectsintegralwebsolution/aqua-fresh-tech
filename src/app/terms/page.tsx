import React from "react";
import PageBanner from "@/components/PageBanner";

export const metadata = {
  title: "Terms of Business | Aqua Fresh Technology",
  description: "Terms and conditions of plant manufacturing, supply, and warranty.",
};

export default function TermsPage() {
  return (
    <div>
      <PageBanner
        badge="Legal & Contracts"
        title="Terms of Business & Supply"
        subtitle="Standard engineering terms, warranty protocols, and commissioning guidelines for Aqua Fresh Technology equipment."
        breadcrumbs={[{ label: "Terms of Business" }]}
        theme="dark"
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-slate-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-navy-900">1. Quotations & Engineering Scope</h2>
          <p>
            All quotations issued by Aqua Fresh Technology are based on the client's provided raw water test analysis and specified operational hours. Changes in feed water TDS or hardness parameters may require adjustments to pre-treatment equipment sizing.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">2. Warranty & Spares</h2>
          <p>
            All new plants are accompanied by a standard 12-month manufacturer warranty against manufacturing defects in pumps, pressure vessels, and control panels. Consumables (such as cartridge filters, chemical antiscalants, and media) are subject to normal operational replacement.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">3. Site Readiness & Commissioning</h2>
          <p>
            The client is responsible for civil foundation preparation, raw water supply piping to plant boundary, 3-phase electrical power cable connection, and drainage outlets prior to the arrival of our installation engineers.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">4. Governing Jurisdiction</h2>
          <p>
            All commercial transactions and agreements are subject to the exclusive jurisdiction of the competent courts in Vasai / Palghar / Mumbai, Maharashtra, India.
          </p>
        </div>
      </section>
    </div>
  );
}
