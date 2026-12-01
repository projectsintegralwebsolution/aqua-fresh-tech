"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface QuoteModalOptions {
  product?: string;
  capacity?: string;
}

interface QuoteModalContextType {
  isOpen: boolean;
  options: QuoteModalOptions;
  openQuoteModal: (options?: QuoteModalOptions) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextType | undefined>(undefined);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<QuoteModalOptions>({});

  const openQuoteModal = useCallback((newOptions: QuoteModalOptions = {}) => {
    setOptions(newOptions);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
    setOptions({});
  }, []);

  return (
    <QuoteModalContext.Provider
      value={{
        isOpen,
        options,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const context = useContext(QuoteModalContext);
  if (!context) {
    throw new Error("useQuoteModal must be used within a QuoteModalProvider");
  }
  return context;
}
