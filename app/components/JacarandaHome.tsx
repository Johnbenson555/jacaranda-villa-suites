"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BedDouble, Building2, Calendar, Car, Check, Clock, Compass, Layers, MapPin, ShieldCheck, Sparkles, Sun, Users, Wifi, Zap } from "lucide-react";
import { ACCOMMODATIONS, AMENITIES, SITE_CONFIG } from "../data/properties";
import { useCurrency } from "./CurrencyContext";
import AccommodationVisual from "./AccommodationVisual";
import JacarandaBranch from "./JacarandaBranch";
import BeninLocationMap from "./BeninLocationMap";
import FaqAndReserve from "./FaqAndReserve";
const EASE = [0.22, 1, 0.36, 1] as const;
function AmenityIcon({ type }: { type: string }) {
  if (type === "zap") return <Zap className="h-5 w-5 text-jacaranda" />;
  if (type === "wifi") return <Wifi className="h-5 w-5 text-jacaranda" />;
  if (type === "shield") return <ShieldCheck className="h-5 w-5 text-jacaranda" />;
  if (type === "car") return <Car className="h-5 w-5 text-jacaranda" />;
  if (type === "sun") return <Sun className="h-5 w-5 text-jacaranda" />;
  return <Sparkles className="h-5 w-5 text-jacaranda" />;
}
export default function JacarandaHome() {
  const { formatMoney } = useCurrency();
  const [selectedSlug, setSelectedSlug] = useState<"villas" | "suites">("villas");
  const [villaFloor, setVillaFloor] = useState<"ground" | "upper">("ground");
  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [guests, setGuests] = useState(2);
  const selectedUnit = ACCOMMODATIONS.find((u) => u.slug === selectedSlug) || ACCOMMODATIONS[0];
  const diffMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  const nights = Number.isFinite(diffMs) && diffMs > 0 ? Math.max(1, Math.round(diffMs / 86400000)) : 1;
  const discountRate = nights >= 7 ? SITE_CONFIG.extendedStayDiscountPercent / 100 : 0;
  const heroTotal = formatMoney(Math.round(selectedUnit.nightlyRateNgn * nights * (1 - discountRate)), Math.round(selectedUnit.nightlyRateUsd * nights * (1 - discountRate)));
  return (
    <div className="bg-background text-foreground">
      <section id="top" style={{ position: "relative", overflow: "hidden" }} className="relative overflow-hidden border-b border-bronze/25 bg-gradient-to-br from-jacaranda-soft/80 via-background to-surface/85 px-6 pt-14 pb-20 md:pt-20 md:pb-24">
        <div style={{ position: "absolute", top: 0, right: 0, width: "620px", height: "420px", pointerEvents: "none", zIndex: 0 }} className="opacity-90"><JacarandaBranch /></div>
        <div style={{ position: "relative", zIndex: 10 }} className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-jacaranda/30 bg-background/90 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-jacaranda">
              <MapPin className="h-3.5 w-3.5" /> Off Auchi Road • Benin City, Edo State
            </div>
            <h1 className="font-serif text-5xl leading-[1.06] font-medium tracking-tight text-foreground sm:text-6xl md:text-7xl">
              Where Quiet Luxury Blooms Beneath the <span className="italic text-jacaranda">Jacarandas.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              An intimate compound of four two-bedroom terraced Villas and ten serene garden studio Suites—crafted for unhurried stays, executive calm, and home-away-from-home elegance in Benin City.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.15, ease: EASE }} className="mt-12 rounded-3xl border border-bronze/35 bg-background/95 p-5 shadow-xl shadow-jacaranda/10 backdrop-blur-sm md:p-6">
            <div className="grid gap-4 md:grid-cols-12 items-end">
              <div className="md:col-span-3">
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-foreground/65">Collection</label>
                <select value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value as "villas" | "suites")} className="w-full rounded-xl border border-bronze/30 bg-surface px-3.5 py-2.5 text-[15px] outline-none focus:border-jacaranda transition">
                  <option value="villas">The Villas (2-Bed)</option>
                  <option value="suites">The Suites (Studio)</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-foreground/65"><Calendar className="h-3.5 w-3.5" /> Check-In</label>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full rounded-xl border border-bronze/30 bg-surface px-3 py-2.5 text-[15px] outline-none focus:border-jacaranda transition" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-foreground/65"><Calendar className="h-3.5 w-3.5" /> Check-Out</label>
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full rounded-xl border border-bronze/30 bg-surface px-3 py-2.5 text-[15px] outline-none focus:border-jacaranda transition" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-foreground/65"><Users className="h-3.5 w-3.5" /> Guests</label>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full rounded-xl border border-bronze/30 bg-surface px-3.5 py-2.5 text-[15px] outline-none focus:border-jacaranda transition">
                  {[1, 2, 3, 4].map((g) => <option key={g} value={g}>{g} {g === 1 ? "Guest" : "Guests"}</option>)}
                </select>
              </div>
              <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href="#reserve" className="md:col-span-3 flex items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-[15px] font-medium text-background shadow-md hover:bg-jacaranda transition">
                <span>{nights} {nights === 1 ? "Night" : "Nights"} • {heroTotal}</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-foreground text-background px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[{ icon: "compass", label: "Quiet Enclave", title: "Off Auchi Road, Benin City", desc: "Tranquil gated compound framed by live flowering Jacaranda trees." }, { icon: "clock", label: "Swift Arrival", title: "~20 Mins to Benin Airport", desc: "Private executive airport pickup arranged directly with our concierge." }, { icon: "zap", label: "Always On", title: "24/7 Hybrid Power & Fiber", desc: "Seamless climate control and high-speed Wi-Fi across all 14 units." }].map((item, idx) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: idx * 0.12, ease: EASE }} className={["flex items-start gap-4", idx < 2 ? "border-b border-background/15 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6" : ""].join(" ")}>
              {item.icon === "compass" && <Compass className="mt-1 h-5 w-5 shrink-0 text-bronze" />}
              {item.icon === "clock" && <Clock className="mt-1 h-5 w-5 shrink-0 text-bronze" />}
              {item.icon === "zap" && <Zap className="mt-1 h-5 w-5 shrink-0 text-bronze" />}
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-bronze">{item.label}</div>
                <div className="mt-1 font-serif text-xl">{item.title}</div>
                <p className="mt-1 text-[15px] text-background/75">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <section id="residences" className="bg-gradient-to-b from-background via-surface/45 to-background px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: EASE }} className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">Curated Accommodations</p>
              <h2 className="mt-2 font-serif text-4xl font-medium md:text-5xl">Two Distinct Ways to Stay</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-foreground/75">Fourteen private accommodations arranged across two peaceful buildings surrounding live flowering Jacaranda trees.</p>
          </motion.div>
          <div className="grid gap-8 lg:grid-cols-2">
            {ACCOMMODATIONS.map((unit, idx) => (
              <motion.div key={unit.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} whileHover={{ y: -6 }} transition={{ duration: 0.7, delay: idx * 0.12, ease: EASE }} className={["flex flex-col justify-between rounded-3xl border p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-jacaranda/10 transition-colors", selectedSlug === unit.slug ? "border-jacaranda bg-surface/80" : "border-bronze/30 bg-background"].join(" ")}>
                <div>
                  <AccommodationVisual variant={unit.slug === "villas" ? "villa" : "suite"} />
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-[0.18em] text-olive">{unit.architectureLabel}</span>
                      <h3 className="mt-1 font-serif text-3xl font-medium">{unit.name}</h3>
                      <p className="text-base text-jacaranda">{unit.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-3xl font-semibold">{formatMoney(unit.nightlyRateNgn, unit.nightlyRateUsd)}</div>
                      <div className="text-xs uppercase tracking-wider text-foreground/60">per night</div>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-foreground/80">{unit.summary}</p>
                  {unit.slug === "villas" ? (
                    <div className="mt-6 rounded-2xl border border-bronze/25 bg-background/90 p-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-foreground/65"><Layers className="h-3.5 w-3.5 text-jacaranda" /> Interactive Floor Explorer</span>
                        <div className="flex rounded-full bg-surface p-0.5 text-xs">
                          <button type="button" onClick={() => setVillaFloor("ground")} className={["rounded-full px-3 py-1 transition", villaFloor === "ground" ? "bg-jacaranda text-white" : "text-foreground/75"].join(" ")}>Ground Floor</button>
                          <button type="button" onClick={() => setVillaFloor("upper")} className={["rounded-full px-3 py-1 transition", villaFloor === "upper" ? "bg-jacaranda text-white" : "text-foreground/75"].join(" ")}>Upper Floor</button>
                        </div>
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.p key={villaFloor} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="text-base leading-relaxed text-foreground/85">
                          {villaFloor === "ground" ? "Ground Floor: Exquisitely furnished expansive living room, sleek modern full kitchen, guest restroom, and full air conditioning." : "Upper Floor: Two air-conditioned master bedrooms with modern en-suite baths, dedicated executive workspace, and breezy private balcony."}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-2.5 border-t border-bronze/20 pt-5">
                      {unit.spaces.map((space) => (
                        <div key={space} className="flex items-start gap-2.5 text-base text-foreground/80">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-jacaranda" />
                          <span>{space}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {unit.highlights.map((tag) => (
                      <span key={tag} className="rounded-full border border-bronze/35 bg-background px-3.5 py-1 text-xs text-foreground/80">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/20 pt-5">
                  <span className="flex items-center gap-2 text-sm text-foreground/70">{unit.slug === "villas" ? <Building2 className="h-4 w-4 text-jacaranda" /> : <BedDouble className="h-4 w-4 text-jacaranda" />} Up to {unit.maxGuests} Guests</span>
                  <div className="flex items-center gap-2">
                    <Link href={unit.slug === "villas" ? "/villas" : "/suites"} className="rounded-full border border-bronze/40 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-foreground hover:border-jacaranda hover:text-jacaranda transition">Explore</Link>
                    <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} href="#reserve" onClick={() => setSelectedSlug(unit.slug)} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-background hover:bg-jacaranda transition">
                      <span>Select</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="amenities" className="border-y border-bronze/25 bg-gradient-to-br from-surface via-background to-jacaranda-soft/50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: EASE }} className="mb-12 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">The Jacaranda Standard</p>
            <h2 className="mt-2 font-serif text-4xl font-medium md:text-5xl">Uninterrupted Comfort, Thoughtfully Engineered</h2>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((item, idx) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} whileHover={{ y: -5 }} transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }} className="rounded-2xl border border-bronze/30 bg-background/95 p-6 shadow-sm hover:shadow-lg hover:shadow-jacaranda/10 transition-colors">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-jacaranda-soft">
                  <AmenityIcon type={item.icon} />
                </div>
                <h3 className="font-serif text-2xl font-medium">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-foreground/75">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <BeninLocationMap />
      <FaqAndReserve selectedUnit={selectedUnit} checkIn={checkIn} checkOut={checkOut} guests={guests} nights={nights} />
    </div>
  );
}