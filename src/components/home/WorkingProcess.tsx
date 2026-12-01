import React from "react";
import {
  FileSearch,
  TestTube2,
  Compass,
  Factory,
  Wrench,
  Headphones,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Understanding Requirements",
    description: "Detailed evaluation of your target water volume (LPH), daily production shift hours, and purity objectives.",
    icon: <FileSearch className="w-6 h-6 text-aqua-600" />,
  },
  {
    step: "02",
    title: "Water Analysis & Consultation",
    description: "In-depth testing of raw water parameters (TDS, total hardness, silica, iron, pH, turbidity, and microbial count).",
    icon: <TestTube2 className="w-6 h-6 text-aqua-600" />,
  },
  {
    step: "03",
    title: "Plant Design & Engineering",
    description: "Custom hydraulic calculation, membrane projection software sizing, and piping isometric 3D CAD modeling.",
    icon: <Compass className="w-6 h-6 text-aqua-600" />,
  },
  {
    step: "04",
    title: "Manufacturing & Quality Checks",
    description: "Precision in-house SS fabrication, argon TIG welding, component integration, and 24-hr hydrostatic pressure testing.",
    icon: <Factory className="w-6 h-6 text-aqua-600" />,
  },
  {
    step: "05",
    title: "Installation & Commissioning",
    description: "On-site mechanical placement, electrical wiring, hydraulic leak testing, flow rate calibration, and operator training.",
    icon: <Wrench className="w-6 h-6 text-aqua-600" />,
  },
  {
    step: "06",
    title: "After-Sales Support & AMC",
    description: "Dedicated pan-India service engineers, preventative maintenance schedules, and ready spares stocked in our Vasai warehouse.",
    icon: <Headphones className="w-6 h-6 text-aqua-600" />,
  },
];

export default function WorkingProcess() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-50 border border-aqua-200 text-aqua-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-aqua-600" />
            Execution Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 tracking-tight">
            Our 6-Step Working Process
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            A disciplined, engineering-first framework ensuring every water treatment plant and bottling machinery project is delivered on schedule with guaranteed performance.
          </p>
        </div>

        {/* Connected Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {steps.map((st, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-aqua-400 hover:shadow-premium-hover transition-all duration-300 relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center group-hover:bg-aqua-50 group-hover:border-aqua-200 transition-colors">
                    {st.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-200 group-hover:text-aqua-600 transition-colors">
                    {st.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-navy-900 group-hover:text-aqua-700 transition-colors">
                  {st.title}
                </h3>

                <p className="text-slate-600 text-base leading-relaxed">
                  {st.description}
                </p>
              </div>

              {/* Progress Indicator line */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-aqua-600 transition-colors">
                <span>Phase {st.step}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
