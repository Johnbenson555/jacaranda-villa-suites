"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Laptop, MessageCircle } from "lucide-react";
import { SITE_CONFIG, UnitCategory } from "../data/properties";
import { useCurrency } from "./CurrencyContext";
const EASE = [0.22, 1, 0.36, 1] as const;
const FAQS = [
  { q: "How reliable are power and internet for remote work?", a: "Every residence runs on a seamless 24/7 hybrid power architecture paired with high-speed fiber broadband so video calls, workspaces, and air conditioning stay uninterrupted." },
  { q: "What is the difference between The Villas and The Suites?", a: "The Villas are 4 spacious two-story terraced duplexes with a living lounge, modern kitchen, two master bedrooms, workspace, and balcony. The Suites are 10 serene single-level studio apartments in our garden bungalow." },
  { q: "Do you offer privileges for weekly or corporate stays?", a: "Yes. Any direct reservation of 7 nights or longer automatically unlocks a 10% Extended Stay Privilege, with tailored corporate billing available through concierge." },
  { q: "How do pre-opening reservations and airport transfers work?", a: "You can lock in your dates right here via WhatsApp Concierge or request a Transfer Hold invoice. Private Benin Airport pickup (~20 mins away) can be arranged in your reservation notes." }
];
interface Props { selectedUnit: UnitCategory; checkIn: string; checkOut: string; guests: number; nights: number; }
export default function FaqAndReserve({ selectedUnit, checkIn, checkOut, guests, nights }: Props) {
  const { formatMoney } = useCurrency();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showFloating, setShowFloating] = useState(false);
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
  const discountRate = nights >= 7 ? SITE_CONFIG.extendedStayDiscountPercent / 100 : 0;
  const totalNgn = Math.round(selectedUnit.nightlyRateNgn * nights * units * (1 - discountRate));
  const totalUsd = Math.round(selectedUnit.nightlyRateUsd * nights * units * (1 - discountRate));
  const displayTotal = formatMoney(totalNgn, totalUsd);
  const whatsappText = encodeURIComponent(["Hello Jacaranda Villa & Suites Concierge!", "Residence: " + selectedUnit.name + " (" + units + " unit)", "Dates: " + checkIn + " to " + checkOut + " (" + nights + " nights)", "Guests: " + guests, "Estimated Total: " + displayTotal, guestName ? "Name: " + guestName : "", guestContact ? "Contact: " + guestContact : "", notes ? "Note: " + notes : ""].filter(Boolean).join(" | "));
  const whatsappHref = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + whatsappText;
  return (
    <>
      <section id="faq" className="mx-auto max-w-4xl px-6 pt-20 pb-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: EASE }} className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">Guest Essentials</p>
          <h2 className="mt-2 font-serif text-4xl font-medium">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <motion.div key={item.q} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }} className="rounded-2xl border border-bronze/30 bg-surface/45 px-6 py-4">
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
            </motion.div>
          ))}
        </div>
      </section>
      <section id="reserve" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: EASE }} className="lg:col-span-2 flex flex-col justify-between rounded-3xl bg-foreground p-8 text-background shadow-xl">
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
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.12, ease: EASE }} className="lg:col-span-3 rounded-3xl border border-bronze/35 bg-gradient-to-br from-surface/75 to-background p-6 md:p-8">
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
          </motion.div>
        </div>
      </section>
      <AnimatePresence>
        {showFloating && (
          <motion.a initial={{ opacity: 0, y: 18, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.9 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={whatsappHref} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 50 }} className="inline-flex items-center gap-2 rounded-full bg-jacaranda px-5 py-3 text-sm font-medium text-white shadow-xl shadow-jacaranda/30">
            <MessageCircle className="h-4 w-4" /> Concierge
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}