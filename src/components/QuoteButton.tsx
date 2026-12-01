"use client";

import React, { ReactNode } from "react";
import { useQuoteModal } from "@/context/QuoteModalContext";

interface QuoteButtonProps {
  children: ReactNode;
  className?: string;
  product?: string;
  capacity?: string;
}

export default function QuoteButton({
  children,
  className = "",
  product,
  capacity,
}: QuoteButtonProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <button
      type="button"
      onClick={() => openQuoteModal({ product, capacity })}
      className={className}
    >
      {children}
    </button>
  );
}
