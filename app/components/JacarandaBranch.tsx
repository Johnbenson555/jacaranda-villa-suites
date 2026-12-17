"use client";
import React from "react";
import { motion } from "motion/react";
export default function JacarandaBranch() {
  return (
    <motion.div aria-hidden="true" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }} className="pointer-events-none select-none">
      <motion.svg viewBox="0 0 420 340" className="w-full h-auto" fill="none" animate={{ rotate: [-1, 1, -1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
        <path d="M390 30 C320 65, 275 110, 210 155 C165 185, 110 215, 48 258" stroke="#5C6854" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M270 112 C245 78, 220 55, 182 38" stroke="#5C6854" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round" />
        <path d="M205 158 C222 195, 245 224, 286 248" stroke="#5C6854" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round" />
        <path d="M132 204 C105 178, 80 162, 46 156" stroke="#5C6854" strokeWidth="1.4" strokeOpacity="0.35" strokeLinecap="round" />
        <ellipse cx="292" cy="74" rx="18" ry="7" transform="rotate(-24 292 74)" fill="#5C6854" fillOpacity="0.16" />
        <ellipse cx="162" cy="150" rx="16" ry="6" transform="rotate(18 162 150)" fill="#5C6854" fillOpacity="0.16" />
        <ellipse cx="244" cy="214" rx="17" ry="6" transform="rotate(-32 244 214)" fill="#5C6854" fillOpacity="0.16" />
        <circle cx="182" cy="42" r="22" fill="#735D82" fillOpacity="0.18" />
        <circle cx="164" cy="58" r="14" fill="#735D82" fillOpacity="0.24" />
        <circle cx="202" cy="58" r="13" fill="#B89B72" fillOpacity="0.18" />
        <circle cx="328" cy="68" r="26" fill="#735D82" fillOpacity="0.16" />
        <circle cx="352" cy="86" r="15" fill="#735D82" fillOpacity="0.24" />
        <circle cx="282" cy="244" r="22" fill="#735D82" fillOpacity="0.18" />
        <circle cx="302" cy="258" r="13" fill="#735D82" fillOpacity="0.25" />
        <circle cx="56" cy="160" r="18" fill="#735D82" fillOpacity="0.2" />
        <circle cx="74" cy="146" r="11" fill="#735D82" fillOpacity="0.26" />
        <circle cx="52" cy="255" r="20" fill="#735D82" fillOpacity="0.2" />
        <circle cx="74" cy="268" r="12" fill="#B89B72" fillOpacity="0.22" />
        <circle cx="125" cy="295" r="6" fill="#735D82" fillOpacity="0.28" />
        <circle cx="225" cy="290" r="5" fill="#735D82" fillOpacity="0.24" />
        <circle cx="145" cy="102" r="5" fill="#735D82" fillOpacity="0.26" />
      </motion.svg>
    </motion.div>
  );
}