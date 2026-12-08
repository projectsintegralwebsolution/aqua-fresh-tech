export interface SolutionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  processSteps: { title: string; desc: string }[];
  benefits: string[];
  typicalCapacities: string;
}

export const solutionsData: SolutionItem[] = [
  {
    id: "industrial-ro-solutions",
    slug: "industrial-ro-solutions",
    title: "Industrial RO Systems",
    subtitle: "High-Recovery Reverse Osmosis for Critical Manufacturing & Process Water",
    shortDescription: "Custom-engineered reverse osmosis solutions that strip total dissolved solids, hardness, silica, and heavy metals from industrial process water.",
    fullDescription: "Aqua Fresh Technology delivers engineered Industrial Reverse Osmosis (RO) systems tailored for severe industrial water conditions. Whether managing high-salinity borewell water or high-TDS municipal supply, our industrial RO systems deliver high permeate recovery rates of up to 75% while safeguarding membranes with automated chemical antiscalant dosing and automatic flush cycles.",
    image: "/images/products/automatic-ro-water-treatment-plant.webp",
    features: [
      "Custom membrane configuration (4040 and 8040 spiral wound)",
      "High-pressure vertical stainless-steel pumps with variable frequency control",
      "Automatic fail-safe high/low pressure cut-outs",
      "Continuous online conductivity and ORP tracking",
      "Robust SS 304 skid and pipework",
    ],
    processSteps: [
      { title: "Raw Water Analysis", desc: "Comprehensive chemical and biological profiling of feed water." },
      { title: "Pre-Treatment Engineering", desc: "Dual media sand and carbon filtration with antiscalant dosing." },
      { title: "Membrane Filtration", desc: "Crossflow reverse osmosis separation under high hydrostatic pressure." },
      { title: "Permeate Storage & Monitoring", desc: "Online TDS verification before feeding to production utilities." },
    ],
    benefits: [
      "Prevents costly equipment downtime caused by mineral scaling",
      "Cuts chemical descaling expenses by up to 80%",
      "Consistent high-purity water regardless of raw seasonal water fluctuations",
    ],
    typicalCapacities: "500 LPH to 50,000+ LPH",
  },
  {
    id: "mineral-water-production-plants",
    slug: "mineral-water-production-plants",
    title: "Mineral Water Production Plants",
    subtitle: "Turnkey Mineral Water Processing with Mineral Balancing & Disinfection",
    shortDescription: "Complete automated mineral water plants that purify, fortify, and sterilize natural water to meet international drinking water standards.",
    fullDescription: "From raw source water to crystal-clear mineral water, our production plants balance essential minerals like calcium, magnesium, and potassium through precision dosing skids, followed by sub-micron sterile filtration and dual UV and ozone sterilization for an exceptional, refreshing taste.",
    image: "/images/products/mineral-water-plant.webp",
    features: [
      "Full compliance with BIS IS 14543 and WHO standards",
      "Sanitary SS 316L liquid-contact piping with tri-clover clamps",
      "High-efficiency corona discharge ozone generators",
      "Sub-micron 0.2 micron absolute cartridge polishing",
    ],
    processSteps: [
      { title: "Clarification & Pre-treatment", desc: "Turbidity and organics removal using multi-media beds." },
      { title: "Demineralization via RO", desc: "Elimination of raw impurities, bacteria, and toxic chemicals." },
      { title: "Controlled Mineral Fortification", desc: "Injecting food-grade mineral electrolytes for taste and health." },
      { title: "Ozone Saturation & Bottling Buffer", desc: "Ensuring 12+ months microbiological stability in sealed bottles." },
    ],
    benefits: [
      "Exceptional taste and crispness that drives consumer loyalty",
      "Long shelf-life without chemical preservatives",
      "Fast compliance approval during BIS audit checks",
    ],
    typicalCapacities: "1000 LPH to 20,000 LPH",
  },
  {
    id: "packaged-drinking-water-plants",
    slug: "packaged-drinking-water-plants",
    title: "Packaged Drinking Water Plants",
    subtitle: "Complete Commercial Bottled Water Plants for Entrepreneurs & Brands",
    shortDescription: "End-to-end commercial solutions for water packaging businesses, including plant engineering, civil layout, and BIS laboratory setup.",
    fullDescription: "Aqua Fresh Technology is a specialized contractor for packaged drinking water plants in India. We assist new business owners with plant sizing, site layout planning, machine fabrication, water piping, electrical control boards, and in-house laboratory setup for testing chemical and bacteriological parameters.",
    image: "/images/products/fully-stainless-steel-ro-plant.webp",
    features: [
      "Complete concept-to-commercialization project execution",
      "High recovery RO membranes reducing waste water generation",
      "Integrated bottle rinsing, filling, and capping machinery",
      "Complete ISI testing lab equipment included",
    ],
    processSteps: [
      { title: "Site & Source Assessment", desc: "Feasibility study and water chemistry analysis." },
      { title: "Plant Design & Fabrication", desc: "Equipment manufacturing in our Vasai industrial facilities." },
      { title: "Installation & Commissioning", desc: "On-site piping, cabling, and trial production runs." },
      { title: "BIS Certification Support", desc: "Assistance with documentation, lab protocols, and audits." },
    ],
    benefits: [
      "Turnkey single-point responsibility eliminates vendor confusion",
      "Optimized operational costs per litre produced",
      "Reliable factory after-sales support with ready spare parts",
    ],
    typicalCapacities: "1,000 LPH to 15,000 LPH",
  },
  {
    id: "water-treatment-systems",
    slug: "water-treatment-systems",
    title: "Water Treatment Systems",
    subtitle: "Clarification, Media Filtration & Chemical Dosing for Raw Surface & Well Water",
    shortDescription: "Robust industrial water treatment systems that remove turbidity, suspended solids, iron, and manganese from challenging feed sources.",
    fullDescription: "Our custom water treatment systems utilize lamella plate clarifiers, chemical coagulant dosing, multi-grade sand filters, activated carbon beds, and iron removal filters to convert murky borewell or river water into pristine feed water suitable for industrial processes and boilers.",
    image: "/images/products/industrial-water-treatment-plant.webp",
    features: [
      "Heavy-duty FRP or Epoxy-coated mild steel vessels",
      "Multi-port valve or butterfly valve battery automation",
      "High-surface-area quartz sand, anthracite, and manganese dioxide media",
      "Proportional chemical dosing pumps for flocculants and chlorine",
    ],
    processSteps: [
      { title: "Coagulation & Flocculation", desc: "Destabilizing colloidal particles to form settleable flocs." },
      { title: "Clarification", desc: "Gravity separation via lamella plates." },
      { title: "Depth Filtration", desc: "Trapping microscopic suspended particles down to 10 microns." },
      { title: "Disinfection", desc: "Chlorine or ozone dosing to prevent biological growth." },
    ],
    benefits: [
      "Protects expensive downstream equipment from abrasive particulate damage",
      "Handles heavy seasonal turbidity spikes without choking",
      "Low operating power and simple valve operation",
    ],
    typicalCapacities: "2,000 LPH to 100,000+ LPH",
  },
  {
    id: "demineralisation-solutions",
    slug: "demineralisation-solutions",
    title: "Demineralisation (DM) Plants",
    subtitle: "Zero-Conductivity Ultra-Pure Water for Boilers, Power & Laboratories",
    shortDescription: "Ion exchange SAC/SBA plants delivering mineral-free water with conductivity under 0.5 µS/cm and zero silica for high-pressure boilers.",
    fullDescription: "Demineralisation is vital for industries where even trace dissolved ions cause scale deposition, corrosion, or contamination. Aqua Fresh Technology manufactures Two-Bed and Mixed-Bed DM plants using high-capacity ion exchange resins in corrosion-resistant rubber-lined steel or FRP columns.",
    image: "/images/products/dm-demineralization-plant.webp",
    features: [
      "Conductivity below 0.5 µS/cm and silica below 0.02 ppm",
      "Rubber lined steel (MSRL) or heavy-duty composite FRP columns",
      "Complete acid and caustic hydraulic regeneration ejectors",
      "Online digital conductivity and silica monitoring",
    ],
    processSteps: [
      { title: "Cation Exchange", desc: "Ca, Mg, and Na ions exchanged for H+ ions." },
      { title: "Degassification", desc: "Air stripping of free CO2 to reduce anion resin load." },
      { title: "Anion Exchange", desc: "Sulfates, chlorides, and silicates exchanged for OH- ions." },
      { title: "Mixed Bed Polishing", desc: "Fine polishing achieving ultra-pure deionized water." },
    ],
    benefits: [
      "Completely prevents boiler tube overheating and scaling",
      "Ensures zero ionic interference in chemical synthesis and plating",
      "Longer operating cycles between chemical regenerations",
    ],
    typicalCapacities: "500 LPH to 25,000 LPH",
  },
  {
    id: "water-softening-solutions",
    slug: "water-softening-solutions",
    title: "Water Softening Solutions",
    subtitle: "Zero-Hardness Water for Steam Boilers, Cooling Towers & Laundries",
    shortDescription: "Industrial ion exchange softeners that completely eliminate calcium and magnesium hardness to protect heating systems.",
    fullDescription: "Aqua Fresh Technology water softeners exchange hardness-causing calcium and magnesium ions with sodium ions. Engineered with high-capacity cation resins, multiport automatic valves, and corrosion-proof brine tanks, our softeners protect equipment against scale buildup.",
    image: "/images/products/industrial-water-softener-filtration-plant.webp",
    features: [
      "Reduces hardness to commercial zero (< 5 ppm as CaCO3)",
      "Automatic timer or volume-based regeneration multiport valves",
      "High grade cross-linked polystyrene cation exchange resin",
      "Heavy duty PE brine tanks with salt grid and safety valve",
    ],
    processSteps: [
      { title: "Service Flow", desc: "Hard water passes through sodium-form cation resin bed." },
      { title: "Ion Exchange", desc: "Ca2+ and Mg2+ ions adhere to resin; Na+ ions are released." },
      { title: "Backwash Cycle", desc: "Upflow water cleans and re-stratifies the resin bed." },
      { title: "Brine Regeneration", desc: "Concentrated NaCl draws out hardness to drain." },
    ],
    benefits: [
      "Lowers fuel consumption in steam boilers by up to 20%",
      "Cuts chemical descaling shutdowns to zero",
      "Extends life of industrial cooling towers and heat exchangers",
    ],
    typicalCapacities: "1,000 LPH to 60,000 LPH",
  },
];
