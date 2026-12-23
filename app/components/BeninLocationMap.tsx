"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { SITE_CONFIG } from "../data/properties";
const EASE = [0.22, 1, 0.36, 1] as const;
const LANDMARKS = [
  { name: "Jacaranda Villa & Suites", tag: "Your Stay", time: "Off Auchi Road", detail: "Peaceful gated compound framed by flowering Jacaranda trees (GPS: 6.4168119, 5.7658914).", x: 52, y: 46 },
  { name: "Benin Airport (BNI)", tag: "Airport", time: "~20 Mins Drive", detail: "Direct chauffeur pickup and executive drop-off available upon arrival.", x: 22, y: 74 },
  { name: "GRA & Business Hub", tag: "City Center", time: "~12–18 Mins", detail: "Convenient access to fine dining, corporate offices, and major city routes.", x: 78, y: 26 }
];
export default function BeninLocationMap() {
  const [activePin, setActivePin] = useState(0);
  return (
    <section id="location" className="mx-auto max-w-6xl px-6 pt-20 pb-8">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: EASE }} className="grid gap-8 rounded-3xl border border-bronze/30 bg-surface/55 p-6 md:p-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.25em] text-jacaranda">Benin City Neighborhood</p>
          <h2 className="mt-2 font-serif text-3xl font-medium md:text-4xl">Off Auchi Road, Connected to Everything</h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">Tap any pin on our interactive Benin City landmark map to explore arrival times and open our exact gate location.</p>
          <div className="mt-6 rounded-2xl border border-bronze/25 bg-background p-5">
            <div className="text-xs uppercase tracking-wider text-olive">{LANDMARKS[activePin].tag} • {LANDMARKS[activePin].time}</div>
            <div className="mt-1 font-serif text-2xl font-medium">{LANDMARKS[activePin].name}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{LANDMARKS[activePin].detail}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-4">
            <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-jacaranda hover:underline">
              Open Exact Pin in Google Maps <ExternalLink className="h-4 w-4" />
            </a>
            <a href={SITE_CONFIG.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-olive hover:underline">
              Get Directions <Navigation className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-bronze/30 bg-gradient-to-br from-background via-surface to-jacaranda-soft/55">
          <svg viewBox="0 0 600 360" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M40 310 Q 220 220, 312 165 T 560 70" stroke="#B89B72" strokeWidth="2" strokeDasharray="6 6" strokeOpacity="0.6" />
            <path d="M60 120 Q 260 160, 520 240" stroke="#5C6854" strokeWidth="1.2" strokeOpacity="0.28" />
            <circle cx="312" cy="165" r="58" stroke="#735D82" strokeOpacity="0.2" strokeWidth="1.5" />
          </svg>
          {LANDMARKS.map((lm, i) => (
            <button key={lm.name} type="button" onClick={() => setActivePin(i)} style={{ left: lm.x + "%", top: lm.y + "%", transform: "translate(-50%, -50%)" }} className={["absolute flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium shadow-md transition", activePin === i ? "border-jacaranda bg-jacaranda text-white scale-105" : "border-bronze/40 bg-background/95 text-foreground hover:border-jacaranda"].join(" ")}>
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">{lm.name}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}