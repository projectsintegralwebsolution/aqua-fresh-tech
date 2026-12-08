import React from "react";
import PageBanner from "@/components/PageBanner";

export const metadata = {
  title: "Privacy Policy | Aqua Fresh Technology",
  description: "Privacy policy regarding customer inquiries, corporate confidentiality, and data handling.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageBanner
        badge="Legal & Privacy"
        title="Privacy Policy"
        subtitle="How Aqua Fresh Technology handles and protects your commercial project inquiries and personal information."
        breadcrumbs={[{ label: "Privacy Policy" }]}
        theme="dark"
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-slate-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-navy-900">1. Information Collection</h2>
          <p>
            When you submit an engineering enquiry, request plant sizing, or contact our customer support, we collect information including your name, company name, email address, telephone number, target installation location, and technical water parameters.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">2. Use of Information</h2>
          <p>
            The collected information is strictly utilized to prepare technical proposals, conduct hydraulic sizing calculations, provide official commercial quotations, and coordinate site installation and after-sales service. We do not sell, rent, or trade your data to third parties.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">3. Commercial Confidentiality</h2>
          <p>
            Aqua Fresh Technology treats all industrial process data, plant capacities, factory layouts, and custom engineering designs under strict corporate confidentiality.
          </p>

          <h2 className="text-2xl font-bold text-navy-900 pt-4">4. Contact Information</h2>
          <p>
            For any inquiries regarding your data or to request deletion, please contact us at <a href="mailto:aftvasai@gmail.com" className="font-bold text-navy-900 hover:text-aqua-600 transition-colors">aftvasai@gmail.com</a> or write to our head office: Gala No. 1, Merchant Industrial Estate No. 6, Golani Naka, Vasai East, Palghar - 401208, Maharashtra, India.
          </p>
        </div>
      </section>
    </div>
  );
}
