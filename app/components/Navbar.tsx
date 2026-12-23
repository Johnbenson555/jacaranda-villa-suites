"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useCurrency } from "./CurrencyContext";
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/villas", label: "The Villas" },
  { href: "/suites", label: "The Suites" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#location", label: "Location" }
];
export default function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-bronze/25 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col">
          <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-foreground">JACARANDA</span>
          <span className="text-xs uppercase tracking-[0.22em] text-jacaranda">Villa & Suites • Benin City</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-[15px]">
          {LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={["transition hover:text-jacaranda", active ? "font-medium text-jacaranda" : "text-foreground/80"].join(" ")}>{item.label}</Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <div className="relative flex rounded-full border border-bronze/40 bg-surface p-1 text-xs font-semibold">
            {(["NGN", "USD"] as const).map((code) => (
              <button key={code} type="button" onClick={() => setCurrency(code)} className={["relative rounded-full px-3 py-1.5 transition-colors", currency === code ? "text-[#F8F6F2]" : "text-[#1F1D24]"].join(" ")}>
                {currency === code && <motion.span layoutId="currencyPill" transition={{ type: "spring", stiffness: 360, damping: 28 }} className="absolute inset-0 rounded-full bg-[#1F1D24]" />}
                <span className="relative z-10">{code}</span>
              </button>
            ))}
          </div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="hidden sm:block">
            <Link href="/#reserve" className="rounded-full bg-jacaranda px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white shadow-sm hover:shadow-md transition">Reserve</Link>
          </motion.div>
          <button type="button" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden rounded-lg border border-bronze/35 p-2 text-foreground">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="md:hidden overflow-hidden border-t border-bronze/20 bg-background px-6">
            <div className="flex flex-col gap-3 py-4 text-base">
              {LINKS.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="py-1 text-foreground/85 hover:text-jacaranda">{item.label}</Link>
              ))}
              <Link href="/#reserve" onClick={() => setMobileOpen(false)} className="mt-2 inline-flex justify-center rounded-full bg-jacaranda px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white">Reserve Your Stay</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}