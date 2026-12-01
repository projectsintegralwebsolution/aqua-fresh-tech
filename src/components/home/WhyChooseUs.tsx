import React from "react";
import {
  Award,
  ShieldCheck,
  Cpu,
  Settings2,
  Wrench,
  HeadphonesIcon,
  BadgePercent,
  Briefcase,
  CheckCircle,
} from "lucide-react";

const reasons = [
  {
    icon: <Award className="w-6 h-6 text-aqua-600" />,
    title: "15+ Years Industry Experience",
    description: "Deep domain knowledge in hydrogeology, membrane chemistry, and industrial filtration since 2010.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-aqua-600" />,
    title: "ISO 9001:2015 Quality Manufacturing",
    description: "Strict quality protocols on high-pressure SS TIG welding, hydrostatic pressure testing, and sanitary standards.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-aqua-600" />,
    title: "Advanced Membrane Technology",
    description: "Utilizing Dow Filmtec / Hydranautics polyamide composite membranes delivering up to 99.2% salt rejection.",
  },
  {
    icon: <Settings2 className="w-6 h-6 text-aqua-600" />,
    title: "Customised Plant Engineering",
    description: "Every plant is sized and engineered around the client's raw water test report and specific process demands.",
  },
  {
    icon: <Wrench className="w-6 h-6 text-aqua-600" />,
    title: "Professional Installation",
    description: "Factory-trained technicians manage on-site mechanical alignment, electrical cabling, and trial commissioning.",
  },
  {
    icon: <HeadphonesIcon className="w-6 h-6 text-aqua-600" />,
    title: "Reliable After-Sales Support",
    description: "Readily stocked inventory of genuine membranes, pumps, multiport valves, and media with quick service response.",
  },
  {
    icon: <BadgePercent className="w-6 h-6 text-aqua-600" />,
    title: "Cost-Effective Solutions",
    description: "Direct factory pricing without intermediary markups, optimized for low power consumption and high recovery.",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-aqua-600" />,
    title: "Complete Turnkey Support",
    description: "End-to-end guidance from civil architectural layout to BIS IS 14543 laboratory testing and license compliance.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-navy-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-industrial-dark-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-aqua-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-950/80 border border-aqua-800 text-aqua-400 text-xs font-bold uppercase tracking-wider">
            <CheckCircle className="w-3.5 h-3.5 text-aqua-400" />
            Engineering Advantages
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Why Choose Aqua Fresh Technology?
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Leading industrial corporations and commercial water packagers across India trust us for proven engineering, long-lasting machinery, and transparent business ethics.
          </p>
        </div>

        {/* 8-Grid of Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl bg-navy-850/80 border border-slate-700/60 hover:border-aqua-400 hover:bg-navy-800 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-aqua-500/10 border border-aqua-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-aqua-500/20 transition-all">
                  {r.icon}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-aqua-300 transition-colors">
                  {r.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {r.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
