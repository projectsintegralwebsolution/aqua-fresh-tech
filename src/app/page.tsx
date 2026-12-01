import React from "react";
import HeroSlider from "@/components/home/HeroSlider";
import CompanyIntro from "@/components/home/CompanyIntro";
import ProductCategoriesGrid from "@/components/home/ProductCategoriesGrid";
import CoreSolutions from "@/components/home/CoreSolutions";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import IndustriesSection from "@/components/home/IndustriesSection";
import ManufacturingShowcase from "@/components/home/ManufacturingShowcase";
import WorkingProcess from "@/components/home/WorkingProcess";
import QualityCertificationsSection from "@/components/home/QualityCertificationsSection";
import ClientsShowcase from "@/components/home/ClientsShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Best Industrial RO Plant Manufacturer & Exporter in Vasai, Mumbai, India",
  description:
    "Aqua Fresh Technology is the premier ISO 9001:2015 certified manufacturer and exporter of Industrial Reverse Osmosis Plants, Mineral Water Plants, DM Plants, Softeners, and Turnkey Bottling Machinery in Vasai, Mumbai, Maharashtra.",
};

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero Slider with EXACTLY 3 slides */}
      <HeroSlider />

      {/* Section 2: Company Introduction Split-Layout */}
      <CompanyIntro />

      {/* Section 3: Product Categories */}
      <ProductCategoriesGrid />

      {/* Section 4: Our Core Solutions */}
      <CoreSolutions />

      {/* Section 5: Why Choose Aqua Fresh Technology? */}
      <WhyChooseUs />

      {/* Section 6: Industries We Serve */}
      <IndustriesSection />

      {/* Section 7: Manufacturing & Infrastructure Showcase */}
      <ManufacturingShowcase />

      {/* Section 8: Our 6-Step Working Process */}
      <WorkingProcess />

      {/* Section 9: Quality & Certifications */}
      <QualityCertificationsSection />

      {/* Section 10: Our Valuable Clients */}
      <ClientsShowcase />

      {/* Section 11: Testimonials */}
      <TestimonialsSection />

      {/* Section 12: Final Enquiry CTA */}
      <FinalCta />
    </>
  );
}
