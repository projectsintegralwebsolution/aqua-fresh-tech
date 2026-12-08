export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  keyRequirements: string[];
  recommendedSolutions: string[];
  caseStudyHighlight: string;
}

export const industriesData: IndustryItem[] = [
  {
    id: "pharmaceutical",
    slug: "pharmaceutical",
    name: "Pharmaceutical & Healthcare",
    shortDescription: "Ultra-pure purified water (PW) and water for injection (WFI) pretreatment complying with IP, BP, and USP pharmacopeia standards.",
    fullDescription: "Pharmaceutical drug formulation, bulk drug synthesis, and clinical healthcare require water with near-zero conductivity, zero bioburden, and no endotoxins. Aqua Fresh Technology manufactures sanitary RO, EDI, and DM water systems built with orbital welded SS 316L piping, sanitary tri-clover connections, and validated clean-in-place (CIP) loops.",
    iconName: "Pill",
    image: "/images/products/dm-demineralization-plant.webp",
    keyRequirements: ["Conductivity < 1.3 µS/cm at 25°C", "TOC < 500 ppb", "Total microbial count < 10 CFU/100ml", "Sanitary SS 316L electropolished contact parts"],
    recommendedSolutions: ["Demineralisation (DM) Plants", "Two-Pass Sanitary RO Systems", "UV Sterilization & 0.2µm Filtration"],
    caseStudyHighlight: "Commissioned a 2,000 LPH two-pass RO system for a leading formulations manufacturer in Tarapur MIDC, maintaining continuous conductivity below 0.8 µS/cm.",
  },
  {
    id: "food-beverage",
    slug: "food-beverage",
    name: "Food & Beverage Processing",
    shortDescription: "Pristine process water free from chlorine, pathogens, and off-flavors, maintaining recipe consistency and extended product shelf-life.",
    fullDescription: "Water is both a primary ingredient and a critical utility in the food and beverage industry. Aqua Fresh Technology provides tailored water treatment solutions for dairies, breweries, bakeries, juice processors, and sauce manufacturers to guarantee safety, clarity, and consistency.",
    iconName: "Utensils",
    image: "/images/products/mineral-water-plant.webp",
    keyRequirements: ["Zero residual chlorine and organic odors", "Strict microbiological compliance (FSSAI)", "Balanced mineral content for recipe consistency", "High-volume wash water softening"],
    recommendedSolutions: ["Industrial RO Plants (1000 to 5000 LPH)", "Water Softening Systems", "Activated Carbon Dechlorination"],
    caseStudyHighlight: "Supplied a 3,000 LPH SS 304 RO plant for an industrial bakery and beverage maker near Mumbai, preventing boiler scaling and improving product texture.",
  },
  {
    id: "packaged-drinking-water",
    slug: "packaged-drinking-water",
    name: "Packaged Drinking Water Businesses",
    shortDescription: "Comprehensive turnkey plants for 200ml-2L bottled water and 20-litre bubble top jars meeting BIS IS 14543 standards.",
    fullDescription: "From raw borehole extraction to sterilized bottled water ready for store shelves, Aqua Fresh Technology has equipped over 350+ commercial water packaging plants across Maharashtra, Gujarat, and pan-India with turnkey purification, remineralization, and bottling lines.",
    iconName: "Droplets",
    image: "/images/products/automatic-bottle-filling-line.webp",
    keyRequirements: ["BIS IS 14543 certification compliance", "High speed 24-120 BPM automatic bottle filling", "Sub-micron filtration and ozone stabilization", "Certified testing laboratory setup"],
    recommendedSolutions: ["Turnkey Mineral Water Plants", "Automatic Bottle & Jar Filling Machines", "Blow Moulding Machinery"],
    caseStudyHighlight: "Over 350 turnkey packaged drinking water plants successfully commissioned with full BIS inspection approvals.",
  },
  {
    id: "hospitality",
    slug: "hospitality",
    name: "Hotels, Resorts & Hospitality",
    shortDescription: "Reliable water softening, drinking water purification, and kitchen process water ensuring guest comfort and asset protection.",
    fullDescription: "Luxury hotels, holiday resorts, and large commercial clubs rely on water for swimming pools, guest showers, laundry operations, kitchens, and central air conditioning chillers. Our water softeners and commercial RO systems protect plumbing fixtures from unsightly scale and deliver soft water.",
    iconName: "Hotel",
    image: "/images/products/industrial-water-softener-filtration-plant.webp",
    keyRequirements: ["Zero-hardness soft water for laundry and showers", "Spot-free dishwashing in commercial kitchens", "High-clarity swimming pool and HVAC water", "Clean drinking water for dining halls"],
    recommendedSolutions: ["Duplex Water Softening Plants", "Commercial RO Systems (500–2000 LPH)", "Multi-Grade Sand Filters"],
    caseStudyHighlight: "Installed a 10,000 LPH duplex water softener and 1,000 LPH RO drinking plant for a 150-room business hotel in Mumbai suburbs.",
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    name: "Industrial Manufacturing & Engineering",
    shortDescription: "Process water treatment for automotive plants, boiler feed, surface electroplating, and metal finishing facilities.",
    fullDescription: "Manufacturing operations depend on water for cooling towers, boiler steam, parts rinsing, electroplating baths, and paint booths. Mineral contaminants create scale deposits that waste fuel and ruin surface finishes. Aqua Fresh Technology engineers systems that protect heavy machinery and optimize thermal efficiency.",
    iconName: "Factory",
    image: "/images/products/automatic-ro-water-treatment-plant.webp",
    keyRequirements: ["Zero hardness for boiler feed water", "Deionized water for electroplating rinse tanks", "Corrosion prevention in cooling towers", "Heavy-duty 24/7 continuous duty skids"],
    recommendedSolutions: ["Industrial RO Plants (3000 to 25000 LPH)", "Demineralisation (DM) Units", "Industrial Softeners"],
    caseStudyHighlight: "Engineered a 5,000 LPH RO + DM combination plant for an automobile component coating facility in Pune.",
  },
  {
    id: "commercial-establishments",
    slug: "commercial-establishments",
    name: "Commercial Establishments & Institutions",
    shortDescription: "Centralized drinking water and utility softening for IT parks, educational campuses, hospitals, and corporate towers.",
    fullDescription: "Large corporate towers, university complexes, and healthcare campuses require thousands of litres of pure drinking water every day. Aqua Fresh Technology provides low-noise, compact commercial RO and water softening systems that integrate seamlessly into building basements and utility rooms.",
    iconName: "Building",
    image: "/images/products/commercial-ro-plant-diagram.webp",
    keyRequirements: ["Compact space footprint", "Low operational noise and vibration", "Low power consumption", "Automated operation with minimal human monitoring"],
    recommendedSolutions: ["Commercial RO Systems (250–1000 LPH)", "Central Softening Systems", "UV Disinfection Units"],
    caseStudyHighlight: "Supplied centralized water purification plants for multiple higher educational institutions and commercial corporate parks in MMR region.",
  },
  {
    id: "textiles-chemicals",
    slug: "textiles-chemicals",
    name: "Textile, Dyeing & Chemical Processing",
    shortDescription: "Consistent low-TDS, zero-hardness water ensuring brilliant dye uptake, zero spotting, and stable chemical reactions.",
    fullDescription: "In textile dyeing and chemical synthesis, water hardness ions react with dyestuffs and active chemicals, causing precipitation, uneven shade variations, and fabric stiffness. Aqua Fresh Technology water softening and RO systems ensure crystal clear, zero-hardness process water.",
    iconName: "FlaskConical",
    image: "/images/products/industrial-water-softener-filtration-plant.webp",
    keyRequirements: ["Strict zero hardness (< 5 ppm)", "Neutral pH and low heavy metal content", "High volume continuous flow delivery", "Water recovery loops for conservation"],
    recommendedSolutions: ["High Flow Water Softeners", "Industrial RO Systems", "Filtration Batteries"],
    caseStudyHighlight: "Equipped a major textile dyeing facility in Surat with high-capacity automatic water softeners delivering 25 m³/hr.",
  },
];
