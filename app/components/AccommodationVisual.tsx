import React from "react";
export default function AccommodationVisual({ variant }: { variant: "villa" | "suite" }) {
  const isVilla = variant === "villa";
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-bronze/25 bg-gradient-to-br from-surface via-background to-jacaranda-soft/70 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-foreground/60">
        <span>{isVilla ? "Two-Story Elevation" : "Garden Pavilion"}</span>
        <span className="rounded-full border border-jacaranda/30 bg-background/80 px-3 py-1 text-[10px] text-jacaranda">Pre-Opening Preview</span>
      </div>
      <div className="my-auto flex items-center justify-center py-2">
        {isVilla ? (
          <svg viewBox="0 0 360 160" className="w-full max-w-[320px] text-foreground/80" fill="none">
            <line x1="20" y1="140" x2="340" y2="140" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" />
            <rect x="65" y="32" width="230" height="108" stroke="currentColor" strokeWidth="1.5" />
            <line x1="65" y1="86" x2="295" y2="86" stroke="currentColor" strokeWidth="1.2" />
            <rect x="85" y="46" width="52" height="28" stroke="#735D82" strokeWidth="1.4" />
            <rect x="223" y="46" width="52" height="28" stroke="#735D82" strokeWidth="1.4" />
            <rect x="148" y="52" width="64" height="34" stroke="#B89B72" strokeWidth="1.3" strokeDasharray="3 3" />
            <rect x="85" y="98" width="74" height="42" stroke="currentColor" strokeWidth="1.3" />
            <rect x="200" y="98" width="74" height="42" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="42" cy="106" r="14" fill="#735D82" fillOpacity="0.22" />
            <circle cx="318" cy="102" r="16" fill="#5C6854" fillOpacity="0.22" />
            <circle cx="312" cy="92" r="9" fill="#735D82" fillOpacity="0.28" />
          </svg>
        ) : (
          <svg viewBox="0 0 360 160" className="w-full max-w-[320px] text-foreground/80" fill="none">
            <line x1="20" y1="136" x2="340" y2="136" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" />
            <path d="M52 78 L180 50 L308 78" stroke="currentColor" strokeWidth="1.5" />
            <rect x="68" y="78" width="224" height="58" stroke="currentColor" strokeWidth="1.5" />
            <rect x="90" y="92" width="56" height="44" stroke="#735D82" strokeWidth="1.4" />
            <rect x="164" y="92" width="106" height="30" stroke="#B89B72" strokeWidth="1.3" />
            <circle cx="44" cy="108" r="15" fill="#5C6854" fillOpacity="0.24" />
            <circle cx="320" cy="104" r="15" fill="#735D82" fillOpacity="0.28" />
          </svg>
        )}
      </div>
      <div className="flex items-center justify-between text-xs text-foreground/60">
        <span>{isVilla ? "Living Lounge, Kitchen, 2 Master Suites & Balcony" : "Bungalow Garden Access, King Bed & Work Nook"}</span>
        <span className="font-serif italic text-jacaranda">Photography Soon</span>
      </div>
    </div>
  );
}