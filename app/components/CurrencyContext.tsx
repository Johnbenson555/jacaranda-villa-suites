"use client";
import React, { createContext, useContext, useState } from "react";
export type Currency = "NGN" | "USD";
interface CurrencyContextType { currency: Currency; setCurrency: (c: Currency) => void; formatMoney: (ngn: number, usd: number) => string; }
const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);
const NAIRA = String.fromCharCode(8358);
const DOLLAR = String.fromCharCode(36);
export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("NGN");
  const formatMoney = (ngn: number, usd: number) => currency === "NGN" ? NAIRA + ngn.toLocaleString() : DOLLAR + usd.toLocaleString();
  return <CurrencyContext.Provider value={{ currency, setCurrency, formatMoney }}>{children}</CurrencyContext.Provider>;
}
export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}