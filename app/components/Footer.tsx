import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "../data/properties";
export default function Footer() {
  return (
    <footer className="border-t border-bronze/25 bg-surface px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <div className="font-serif text-3xl font-semibold tracking-[0.12em]">JACARANDA VILLA & SUITES</div>
          <p className="mt-2 text-base text-foreground/75">{SITE_CONFIG.location}</p>
          <p className="mt-1 text-base text-jacaranda">{SITE_CONFIG.email}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap gap-6 text-sm text-foreground/75">
            <Link href="/" className="hover:text-jacaranda transition">Home</Link>
            <Link href="/villas" className="hover:text-jacaranda transition">The Villas</Link>
            <Link href="/suites" className="hover:text-jacaranda transition">The Suites</Link>
            <Link href="/#reserve" className="hover:text-jacaranda transition">Reserve</Link>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-foreground/60">Quiet Luxury • Serviced Living • Edo State</div>
        </div>
      </div>
    </footer>
  );
}