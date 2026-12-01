import React from "react";
import Link from "next/link";
import { ChevronRight, Droplets, ShieldCheck, Sparkles, Building, Layers, CheckCircle2 } from "lucide-react";

interface PageBannerProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
  backgroundImage?: string;
  stats?: { label: string; value: string }[];
  theme?: "blue" | "navy" | "dark" | "cyan";
}

export default function PageBanner({
  badge,
  title,
  subtitle,
  breadcrumbs,
  backgroundImage,
  stats,
  theme = "navy",
}: PageBannerProps) {
  return (
    <div
      className="relative w-full overflow-hidden bg-navy-950 text-white py-6 sm:py-[30px] border-b border-navy-800"
    >
      {/* Exact Uploaded Inner Page Banner Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/images/inner-banner-bg.jpg')",
        }}
      >
        {/* Subtle dark navy gradient wash for enhanced text readability & contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/75 via-navy-900/65 to-navy-950/80"></div>
      </div>

      {/* Industrial Grid and Glow Accents */}
      <div className="absolute inset-0 bg-industrial-dark-grid opacity-25 pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-aqua-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-2.5 sm:mb-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
            <li>
              <Link href="/" className="hover:text-aqua-300 transition-colors flex items-center gap-1">
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-aqua-300 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-aqua-400 font-medium truncate max-w-xs sm:max-w-md">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Banner Content */}
        <div className="max-w-4xl space-y-2 sm:space-y-2.5">
          {badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-aqua-500/20 border border-aqua-400/30 text-aqua-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-aqua-400" />
              <span>{badge}</span>
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        </div>

        {/* Optional Stats Highlight Bar inside banner */}
        {stats && stats.length > 0 && (
          <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-700/60 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
            {stats.map((s, idx) => (
              <div key={idx} className="bg-navy-850/60 backdrop-blur-xs rounded-xl p-2.5 sm:px-3 sm:py-2 border border-slate-700/40">
                <div className="text-lg sm:text-xl font-black text-aqua-400">
                  {s.value}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-medium mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
