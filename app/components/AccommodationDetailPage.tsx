"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, BedDouble, Building2, Calendar, Camera, Check, Layers, MessageCircle, Wifi, Zap } from "lucide-react";
import { ACCOMMODATIONS, SITE_CONFIG } from "../data/properties";
import { useCurrency } from "./CurrencyContext";
import AccommodationVisual from "./AccommodationVisual";
const VILLA_GALLERY = [
  { title: "Expansive Living Lounge", floor: "Ground Floor", note: "Warm minimalist seating, dining zone & ambient lighting" },
  { title: "Modern Full Kitchen", floor: "Ground Floor", note: "Sleek cabinetry, cookware & extended-stay appliances" },
  { title: "Dual Master Suites", floor: "Upper Floor", note: "Two air-conditioned king bedrooms with modern en-suite baths" },
  { title: "Workspace & Private Balcony", floor: "Upper Floor", note: "Dedicated desk overlooking the flowering Jacaranda grounds" }
];
const SUITE_GALLERY = [
  { title: "Plush King Sanctuary", floor: "Garden Level", note: "Tailored bedding, calm stone palette & climate control" },
  { title: "Modern En-Suite Bath", floor: "Garden Level", note: "Walk-in rain shower & curated botanical bath essentials" },
  { title: "Executive Work Nook", floor: "Garden Level", note: "Quiet desk paired with high-speed fiber broadband" },
  { title: "Jacaranda Courtyard Access", floor: "Bungalow Wing", note: "Step straight outside into cool, shaded botanical walkways" }
];
export default function AccommodationDetailPage({ slug }: { slug: "villas" | "suites" }) {
  const unit = ACCOMMODATIONS.find((u) => u.slug === slug) || ACCOMMODATIONS[0];
  const sister = ACCOMMODATIONS.find((u) => u.slug !== slug) || ACCOMMODATIONS[1];
  const isVilla = unit.slug === "villas";
  const gallery = isVilla ? VILLA_GALLERY : SUITE_GALLERY;
  const { formatMoney } = useCurrency();
  const [villaFloor, setVillaFloor] = useState<"ground" | "upper">("ground");
  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [units, setUnits] = useState(1);
  const diffMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  const nights = Number.isFinite(diffMs) && diffMs > 0 ? Math.max(1, Math.round(diffMs / 86400000)) : 1;
  const discountRate = nights >= 7 ? SITE_CONFIG.extendedStayDiscountPercent / 100 : 0;
  const totalNgn = Math.round(unit.nightlyRateNgn * nights * units * (1 - discountRate));
  const totalUsd = Math.round(unit.nightlyRateUsd * nights * units * (1 - discountRate));
  const displayTotal = formatMoney(totalNgn, totalUsd);
  const whatsappHref = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(["Hello Jacaranda Concierge!", "Inquiry for: " + unit.name + " (" + units + " unit)", "Dates: " + checkIn + " to " + checkOut + " (" + nights + " nights)", "Estimate: " + displayTotal].join(" | "));
  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-bronze/25 bg-gradient-to-br from-jacaranda-soft/65 via-background to-surface/75 px-6 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-jacaranda transition"><ArrowLeft className="h-4 w-4" /> Back to Jacaranda Home</Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="text-xs uppercase tracking-[0.22em] text-olive">{unit.architectureLabel}</span>
              <h1 className="mt-2 font-serif text-5xl font-medium tracking-tight md:text-6xl">{unit.name}</h1>
              <p className="mt-2 text-lg text-jacaranda">{unit.subtitle}</p>
              <p className="mt-5 text-base leading-relaxed text-foreground/80">{unit.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-bronze/25 py-4">
                <div><div className="text-xs uppercase tracking-wider text-foreground/60">Nightly Rate</div><div className="font-serif text-3xl font-semibold">{formatMoney(unit.nightlyRateNgn, unit.nightlyRateUsd)}</div></div>
                <div className="flex items-center gap-2 text-sm text-foreground/75">{isVilla ? <Building2 className="h-4 w-4 text-jacaranda" /> : <BedDouble className="h-4 w-4 text-jacaranda" />} Up to {unit.maxGuests} Guests</div>
                <div className="flex items-center gap-2 text-sm text-foreground/75"><Zap className="h-4 w-4 text-jacaranda" /> 24/7 Power</div>
                <div className="flex items-center gap-2 text-sm text-foreground/75"><Wifi className="h-4 w-4 text-jacaranda" /> Fiber Wi-Fi</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}><AccommodationVisual variant={isVilla ? "villa" : "suite"} /></motion.div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div><p className="text-xs uppercase tracking-[0.22em] text-jacaranda">Architectural Spaces</p><h2 className="mt-2 font-serif text-4xl font-medium">Inside {unit.name}</h2></div>
          <p className="text-sm text-foreground/65">Pre-opening architectural slots—ready for live photography upon completion.</p>
        </div>
        {isVilla && (
          <div className="mb-8 rounded-2xl border border-bronze/30 bg-surface/60 p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-foreground/70"><Layers className="h-4 w-4 text-jacaranda" /> Two-Story Floor Plan Explorer</span>
              <div className="flex rounded-full bg-background p-1 text-xs">
                <button type="button" onClick={() => setVillaFloor("ground")} className={["rounded-full px-4 py-1.5 transition", villaFloor === "ground" ? "bg-jacaranda text-white" : "text-foreground/75"].join(" ")}>Ground Floor</button>
                <button type="button" onClick={() => setVillaFloor("upper")} className={["rounded-full px-4 py-1.5 transition", villaFloor === "upper" ? "bg-jacaranda text-white" : "text-foreground/75"].join(" ")}>Upper Floor</button>
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={villaFloor} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="text-base leading-relaxed text-foreground/85">
                {villaFloor === "ground" ? "Ground Floor: Spacious exquisitely furnished living room, modern kitchen fitted for full home cooking, guest restroom, and split air conditioning." : "Upper Floor: Two air-conditioned master bedrooms with private modern bathrooms, dedicated executive workspace, and breezy private balcony."}
              </motion.p>
            </AnimatePresence>
          </div>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((room, idx) => (
            <motion.div key={room.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: idx * 0.08 }} whileHover={{ y: -5 }} className="rounded-2xl border border-bronze/30 bg-surface/45 p-5 flex flex-col justify-between">
              <div className="mb-5 flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-jacaranda/35 bg-background/80 p-4 text-center">
                <Camera className="mb-2 h-6 w-6 text-jacaranda/65" />
                <span className="text-[11px] uppercase tracking-widest text-foreground/55">Photo Coming Soon</span>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-olive">{room.floor}</div>
                <h3 className="mt-1 font-serif text-xl font-medium">{room.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{room.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-bronze/30 bg-background p-7">
            <h3 className="font-serif text-2xl font-medium">Included Features</h3>
            <div className="mt-4 space-y-3">
              {unit.spaces.map((sp) => (
                <div key={sp} className="flex items-start gap-2.5 text-base text-foreground/80"><Check className="mt-1 h-4 w-4 shrink-0 text-jacaranda" /><span>{sp}</span></div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-foreground p-7 text-background">
            <div className="text-xs uppercase tracking-[0.2em] text-bronze">Instant Estimator</div>
            <h3 className="mt-1 font-serif text-3xl font-medium">Check {unit.name} Stay</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div><label className="mb-1 block text-xs text-background/70"><Calendar className="inline h-3 w-3 mr-1"/>Check-In</label><input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full rounded-xl bg-background/10 px-3 py-2 text-sm text-background outline-none" /></div>
              <div><label className="mb-1 block text-xs text-background/70"><Calendar className="inline h-3 w-3 mr-1"/>Check-Out</label><input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full rounded-xl bg-background/10 px-3 py-2 text-sm text-background outline-none" /></div>
              <div><label className="mb-1 block text-xs text-background/70">Units</label><select value={units} onChange={(e) => setUnits(Number(e.target.value))} className="w-full rounded-xl bg-background/10 px-3 py-2 text-sm text-background outline-none">{[1, 2, 3, 4].map((n) => <option key={n} value={n} className="text-foreground">{n} {n === 1 ? "Unit" : "Units"}</option>)}</select></div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-background/15 pt-5">
              <div><div className="text-xs text-background/65">{nights} {nights === 1 ? "Night" : "Nights"} {discountRate > 0 ? "• 10% Extended Stay" : ""}</div><div className="font-serif text-3xl font-semibold text-bronze">{displayTotal}</div></div>
              <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-jacaranda px-6 py-3 text-sm font-medium text-white"><MessageCircle className="h-4 w-4" /> Reserve via WhatsApp</motion.a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between rounded-2xl border border-bronze/25 bg-surface/50 px-6 py-5">
          <div><div className="text-xs uppercase tracking-wider text-foreground/60">Explore Sister Collection</div><div className="font-serif text-2xl">{sister.name} — {sister.subtitle}</div></div>
          <Link href={sister.slug === "villas" ? "/villas" : "/suites"} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs uppercase tracking-wider text-background hover:bg-jacaranda transition">View {sister.name} <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </section>
    </div>
  );
}