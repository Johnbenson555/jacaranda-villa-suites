"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BedDouble, Building2, Calendar, Car, Check, ChevronDown, Clock, Compass, Laptop, Layers, MapPin, MessageCircle, ShieldCheck, Sparkles, Sun, Users, Wifi, Zap } from "lucide-react";
import { ACCOMMODATIONS, AMENITIES, SITE_CONFIG } from "../data/properties";
import AccommodationVisual from "./AccommodationVisual";
import JacarandaBranch from "./JacarandaBranch";
const NAIRA = String.fromCharCode(8358);
const DOLLAR = String.fromCharCode(36);
const FAQS = [
  { q: "How reliable are power and internet for remote work?", a: "Every residence runs on a seamless 24/7 hybrid power architecture paired with high-speed fiber broadband so video calls, workspaces, and air conditioning stay uninterrupted." },
  { q: "What is the difference between The Villas and The Suites?", a: "The Villas are 4 spacious two-story terraced duplexes with a living lounge, modern kitchen, two master bedrooms, workspace, and balcony. The Suites are 10 serene single-level studio apartments in our garden bungalow." },
  { q: "Do you offer privileges for weekly or corporate stays?", a: "Yes. Any direct reservation of 7 nights or longer automatically unlocks a 10% Extended Stay Privilege, with tailored corporate billing available through concierge." },
  { q: "How do pre-opening reservations and airport transfers work?", a: "You can lock in your dates right here via WhatsApp Concierge or request a Transfer Hold invoice. Private Benin Airport pickup (~20 mins away) can be arranged in your reservation notes." }
];
function formatMoney(amountNgn: number, amountUsd: number, currency: "NGN" | "USD") {
  return currency === "NGN" ? NAIRA + amountNgn.toLocaleString() : DOLLAR + amountUsd.toLocaleString();
}
function AmenityIcon({ type }: { type: string }) {
  if (type === "zap") return <Zap className="h-5 w-5 text-jacaranda" />;
  if (type === "wifi") return <Wifi className="h-5 w-5 text-jacaranda" />;
  if (type === "shield") return <ShieldCheck className="h-5 w-5 text-jacaranda" />;
  if (type === "car") return <Car className="h-5 w-5 text-jacaranda" />;
  if (type === "sun") return <Sun className="h-5 w-5 text-jacaranda" />;
  return <Sparkles className="h-5 w-5 text-jacaranda" />;
}
export default function JacarandaHome() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [selectedSlug, setSelectedSlug] = useState<"villas" | "suites">("villas");
  const [villaFloor, setVillaFloor] = useState<"ground" | "upper">("ground");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showFloating, setShowFloating] = useState(false);
  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [guests, setGuests] = useState(2);
  const [units, setUnits] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 340);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const selectedUnit = ACCOMMODATIONS.find((u) => u.slug === selectedSlug) || ACCOMMODATIONS[0];
  const diffMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  const nights = Number.isFinite(diffMs) && diffMs > 0 ? Math.max(1, Math.round(diffMs / 86400000)) : 1;
  const discountRate = nights >= 7 ? SITE_CONFIG.extendedStayDiscountPercent / 100 : 0;
  const totalNgn = Math.round(selectedUnit.nightlyRateNgn * nights * units * (1 - discountRate));
  const totalUsd = Math.round(selectedUnit.nightlyRateUsd * nights * units * (1 - discountRate));
  const displayTotal = formatMoney(totalNgn, totalUsd, currency);
  const whatsappText = encodeURIComponent(["Hello Jacaranda Villa & Suites Concierge!", "Residence: " + selectedUnit.name + " (" + units + " unit)", "Dates: " + checkIn + " to " + checkOut + " (" + nights + " nights)", "Guests: " + guests, "Estimated Total: " + displayTotal, guestName ? "Name: " + guestName : "", guestContact ? "Contact: " + guestContact : "", notes ? "Note: " + notes : ""].filter(Boolean).join(" | "));
  const whatsappHref = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + whatsappText;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-bronze/25 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-foreground">JACARANDA</span>
            <span className="text-xs uppercase tracking-[0.22em] text-jacaranda">Villa & Suites • Benin City</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-[15px] text-foreground/80">
            <a href="#residences" className="hover:text-jacaranda transition">The Villas</a>
            <a href="#residences" className="hover:text-jacaranda transition">The Suites</a>
            <a href="#amenities" className="hover:text-jacaranda transition">Amenities</a>
            <a href="#faq" className="hover:text-jacaranda transition">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="relative flex rounded-full border border-bronze/35 bg-surface p-1 text-xs font-medium">
              {(["NGN", "USD"] as const).map((code) => (
                <button key={code} type="button" onClick={() => setCurrency(code)} className={["relative z-10 rounded-full px-3.5 py-1 transition-colors", currency === code ? "text-background" : "text-foreground/70"].join(" ")}>
                  {currency === code && <motion.span layoutId="currencyPill" transition={{ type: "spring", stiffness: 360, damping: 28 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
                  {code}
                </button>
              ))}
            </div>
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} href="#reserve" className="rounded-full bg-jacaranda px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white shadow-sm hover:shadow-md transition">Reserve</motion.a>
          </div>
        </div>
      </header>
      <section className="relative overflow-hidden border-b border-bronze/25 bg-gradient-to-br from-jacaranda-soft/75 via-background to-surface/80 px-6 pt-16 pb-20 md:pt-24 md:pb-24">
        <div className="pointer-events-none absolute -top-6 right-0 w-[340px] opacity-85 md:w-[460px]"><JacarandaBranch /></div>
        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-3xl">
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
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mt-12 rounded-3xl border border-bronze/35 bg-background/95 p-5 shadow-xl shadow-jacaranda/10 backdrop-blur-sm md:p-6">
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
                <span>{nights} {nights === 1 ? "Night" : "Nights"} • {displayTotal}</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="location" className="bg-foreground text-background px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div className="flex items-start gap-4 border-b border-background/15 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
            <Compass className="mt-1 h-5 w-5 shrink-0 text-bronze" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-bronze">Quiet Enclave</div>
              <div className="mt-1 font-serif text-xl">Off Auchi Road, Benin City</div>
              <p className="mt-1 text-sm text-background/70">Tranquil gated compound framed by live flowering Jacaranda trees.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-background/15 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-bronze" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-bronze">Swift Arrival</div>
              <div className="mt-1 font-serif text-xl">~20 Mins to Benin Airport</div>
              <p className="mt-1 text-sm text-background/70">Private executive airport pickup arranged directly with our concierge.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Zap className="mt-1 h-5 w-5 shrink-0 text-bronze" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-bronze">Always On</div>
              <div className="mt-1 font-serif text-xl">24/7 Hybrid Power & Fiber</div>
              <p className="mt-1 text-sm text-background/70">Seamless climate control and high-speed Wi-Fi across all 14 units.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="residences" className="bg-gradient-to-b from-background via-surface/40 to-background px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">Curated Accommodations</p>
              <h2 className="mt-2 font-serif text-4xl font-medium md:text-5xl">Two Distinct Ways to Stay</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-foreground/75">Fourteen private accommodations arranged across two peaceful buildings surrounding live flowering Jacaranda trees.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {ACCOMMODATIONS.map((unit) => (
              <motion.div key={unit.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className={["flex flex-col justify-between rounded-3xl border p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-jacaranda/10 transition-colors", selectedSlug === unit.slug ? "border-jacaranda bg-surface/80" : "border-bronze/30 bg-background"].join(" ")}>
                <div>
                  <AccommodationVisual variant={unit.slug === "villas" ? "villa" : "suite"} />
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-[0.18em] text-olive">{unit.architectureLabel}</span>
                      <h3 className="mt-1 font-serif text-3xl font-medium">{unit.name}</h3>
                      <p className="text-base text-jacaranda">{unit.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-3xl font-semibold">{formatMoney(unit.nightlyRateNgn, unit.nightlyRateUsd, currency)}</div>
                      <div className="text-xs uppercase tracking-wider text-foreground/60">per night</div>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-foreground/80">{unit.summary}</p>
                  {unit.slug === "villas" ? (
                    <div className="mt-6 rounded-2xl border border-bronze/25 bg-background/90 p-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-foreground/65"><Layers className="h-3.5 w-3.5 text-jacaranda" /> Interactive Floor Explorer</span>
                        <div className="flex rounded-full bg-surface p-0.5 text-xs">
                          <button type="button" onClick={() => setVillaFloor("ground")} className={["rounded-full px-3 py-1 transition", villaFloor === "ground" ? "bg-jacaranda text-white" : "text-foreground/70"].join(" ")}>Ground Floor</button>
                          <button type="button" onClick={() => setVillaFloor("upper")} className={["rounded-full px-3 py-1 transition", villaFloor === "upper" ? "bg-jacaranda text-white" : "text-foreground/70"].join(" ")}>Upper Floor</button>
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
                <div className="mt-8 flex items-center justify-between border-t border-bronze/20 pt-5">
                  <span className="flex items-center gap-2 text-sm text-foreground/70">{unit.slug === "villas" ? <Building2 className="h-4 w-4 text-jacaranda" /> : <BedDouble className="h-4 w-4 text-jacaranda" />} Up to {unit.maxGuests} Guests</span>
                  <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} href="#reserve" onClick={() => setSelectedSlug(unit.slug)} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-background hover:bg-jacaranda transition">
                    <span>Select {unit.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="amenities" className="border-y border-bronze/25 bg-gradient-to-br from-surface via-background to-jacaranda-soft/45 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">The Jacaranda Standard</p>
            <h2 className="mt-2 font-serif text-4xl font-medium md:text-5xl">Uninterrupted Comfort, Thoughtfully Engineered</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((item) => (
              <motion.div key={item.title} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="rounded-2xl border border-bronze/30 bg-background/95 p-6 shadow-sm hover:shadow-lg hover:shadow-jacaranda/10 transition-colors">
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
      <section id="faq" className="mx-auto max-w-4xl px-6 pt-20 pb-8">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">Guest Essentials</p>
          <h2 className="mt-2 font-serif text-4xl font-medium">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div key={item.q} className="rounded-2xl border border-bronze/30 bg-surface/45 px-6 py-4">
              <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="flex w-full items-center justify-between gap-4 text-left font-serif text-xl font-medium">
                <span>{item.q}</span>
                <ChevronDown className={["h-5 w-5 shrink-0 text-jacaranda transition-transform duration-300", openFaq === idx ? "rotate-180" : ""].join(" ")} />
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="pt-3 text-base leading-relaxed text-foreground/75">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
      <section id="reserve" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 flex flex-col justify-between rounded-3xl bg-foreground p-8 text-background shadow-xl">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-bronze">Concierge Estimate</span>
              <h2 className="mt-2 font-serif text-4xl font-medium">Reserve Your Stay</h2>
              <p className="mt-3 text-base leading-relaxed text-background/80">Pre-opening direct reservations include priority suite allocation and 10% savings on stays of 7 nights or longer.</p>
              <div className="mt-8 space-y-3 border-t border-background/15 pt-6 text-base">
                <div className="flex justify-between"><span className="text-background/70">Selected</span><span className="font-medium">{selectedUnit.name}</span></div>
                <div className="flex justify-between"><span className="text-background/70">Dates</span><span>{checkIn} to {checkOut}</span></div>
                <div className="flex justify-between"><span className="text-background/70">Duration</span><span>{nights} {nights === 1 ? "Night" : "Nights"} • {units} {units === 1 ? "Unit" : "Units"}</span></div>
                {discountRate > 0 && <div className="flex justify-between text-bronze"><span>Extended Stay Privilege</span><span>-10% Applied</span></div>}
              </div>
            </div>
            <div className="mt-8 border-t border-background/15 pt-6">
              <div className="text-xs uppercase tracking-[0.2em] text-background/65">Estimated Total</div>
              <div className="mt-1 font-serif text-4xl font-semibold text-bronze">{displayTotal}</div>
            </div>
          </div>
          <div className="lg:col-span-3 rounded-3xl border border-bronze/35 bg-gradient-to-br from-surface/75 to-background p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/70">Your Full Name</label>
                <input type="text" placeholder="e.g. Osaze Omoregie" value={guestName} onChange={(e) => setGuestName(e.target.value)} className="w-full rounded-xl border border-bronze/30 bg-background px-4 py-3 text-base outline-none focus:border-jacaranda transition" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/70">Phone or Email</label>
                <input type="text" placeholder="+234 ... or email" value={guestContact} onChange={(e) => setGuestContact(e.target.value)} className="w-full rounded-xl border border-bronze/30 bg-background px-4 py-3 text-base outline-none focus:border-jacaranda transition" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/70">Number of Units</label>
                <select value={units} onChange={(e) => setUnits(Number(e.target.value))} className="w-full rounded-xl border border-bronze/30 bg-background px-4 py-3 text-base outline-none focus:border-jacaranda transition">
                  {[1, 2, 3, 4].map((u) => <option key={u} value={u}>{u} {u === 1 ? "Unit" : "Units"}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/70">Airport Transfer / Notes</label>
                <input type="text" placeholder="Optional pickup or late arrival" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl border border-bronze/30 bg-background px-4 py-3 text-base outline-none focus:border-jacaranda transition" />
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-jacaranda px-5 py-3.5 text-[15px] font-medium text-white shadow-md hover:opacity-95 transition">
                <MessageCircle className="h-4 w-4 shrink-0" /> Confirm via WhatsApp
              </motion.a>
              <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="button" onClick={() => setSubmitted(true)} className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-foreground bg-background px-5 py-3.5 text-[15px] font-medium text-foreground hover:bg-foreground hover:text-background transition">
                <Laptop className="h-4 w-4 shrink-0" /> Request Transfer Hold
              </motion.button>
            </div>
            {submitted && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl border border-olive/35 bg-background p-4 text-base text-foreground/85">
                <span className="font-semibold text-olive">Reservation Hold Recorded:</span> Thank you{guestName ? ", " + guestName : ""}! Our Benin City concierge team is preparing your {selectedUnit.name} summary ({displayTotal}). Instant online Paystack checkout goes live in Phase 2.
              </motion.div>
            )}
          </div>
        </div>
      </section>
      <footer className="border-t border-bronze/25 bg-surface px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-3xl font-semibold tracking-[0.12em]">JACARANDA VILLA & SUITES</div>
            <p className="mt-2 text-base text-foreground/75">{SITE_CONFIG.location}</p>
            <p className="mt-1 text-base text-jacaranda">{SITE_CONFIG.email}</p>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-foreground/60">Quiet Luxury • Serviced Living • Edo State</div>
        </div>
      </footer>
      <AnimatePresence>
        {showFloating && (
          <motion.a initial={{ opacity: 0, y: 18, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.9 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={whatsappHref} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-jacaranda px-5 py-3 text-sm font-medium text-white shadow-xl shadow-jacaranda/30">
            <MessageCircle className="h-4 w-4" /> Concierge
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}