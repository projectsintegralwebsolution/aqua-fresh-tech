"use client";

import React from "react";
import Link from "next/link";
import { ProductItem } from "@/data/productsData";
import { isIsolatedProductImage } from "@/lib/imageFit";
import { useQuoteModal } from "@/context/QuoteModalContext";
import { ArrowRight, Gauge, CheckCircle2 } from "lucide-react";

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openQuoteModal } = useQuoteModal();
  return (
    <div className="group rounded-2xl bg-white border border-slate-200/90 hover:border-aqua-400/80 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div>
        {/* Product Image Container */}
        <div
          className={`relative h-56 w-full overflow-hidden border-b border-slate-100 ${
            isIsolatedProductImage(product.image) ? "bg-white p-3" : "bg-slate-100"
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full ${
              isIsolatedProductImage(product.image) ? "object-contain" : "object-cover"
            } group-hover:scale-105 transition-transform duration-500`}
            loading="lazy"
          />
          <div className="absolute top-3 left-3 bg-navy-900/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-navy-700 flex items-center gap-1.5">
            <Gauge className="w-3 h-3 text-aqua-400" />
            <span>{product.capacity}</span>
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-navy-850 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs">
            {product.categoryName}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-lg font-bold text-navy-900 group-hover:text-aqua-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>

          {/* Quick Features List */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            {product.features.slice(0, 2).map((f, i) => (
              <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="line-clamp-1">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action */}
      <div className="p-5 sm:p-6 pt-0">
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <Link
            href={`/products/${product.slug}`}
            className="text-xs font-bold text-navy-850 group-hover:text-aqua-600 flex items-center gap-1.5 transition-colors"
          >
            <span>Technical Specs</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button
            type="button"
            onClick={() => openQuoteModal({ product: product.name, capacity: product.capacity })}
            className="px-3.5 py-1.5 rounded-lg bg-aqua-50 hover:bg-aqua-100 text-aqua-700 font-bold text-xs transition-colors cursor-pointer"
          >
            Get Price
          </button>
        </div>
      </div>
    </div>
  );
}
