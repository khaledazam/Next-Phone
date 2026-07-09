"use client";

import React from "react";
import { BRANDS } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { motion } from "framer-motion";

export function Brands() {
  const { t, isRtl } = useTranslation();
  const brandsList = [...BRANDS, ...BRANDS, ...BRANDS];

  const brandStyles: { [key: string]: { text: string; glow: string } } = {
    Apple: { text: "text-white font-light", glow: "hover:shadow-white/10 hover:border-white/30" },
    Samsung: { text: "text-blue-400 font-bold tracking-wider", glow: "hover:shadow-blue-500/10 hover:border-blue-500/30" },
    Xiaomi: { text: "text-orange-500 font-extrabold", glow: "hover:shadow-orange-500/10 hover:border-orange-500/30" },
    Honor: { text: "text-amber-400 font-semibold tracking-wide", glow: "hover:shadow-amber-500/10 hover:border-amber-500/30" },
    Oppo: { text: "text-emerald-500 font-medium", glow: "hover:shadow-emerald-500/10 hover:border-emerald-500/30" },
    Realme: { text: "text-yellow-400 font-bold", glow: "hover:shadow-yellow-500/10 hover:border-yellow-500/30" },
    Huawei: { text: "text-red-500 font-bold tracking-wide", glow: "hover:shadow-red-500/10 hover:border-red-500/30" },
    Nothing: { text: "text-slate-100 font-mono tracking-widest font-extrabold uppercase", glow: "hover:shadow-slate-400/10 hover:border-slate-400/30" },
    Vivo: { text: "text-sky-500 font-bold italic", glow: "hover:shadow-sky-500/10 hover:border-sky-500/30" },
    Infinix: { text: "text-lime-400 font-light tracking-widest", glow: "hover:shadow-lime-500/10 hover:border-lime-500/30" },
    Tecno: { text: "text-indigo-400 font-semibold tracking-wide", glow: "hover:shadow-indigo-500/10 hover:border-indigo-500/30" },
  };

  return (
    <section className="bg-slate-950 py-10 border-y border-slate-900 overflow-hidden relative" id="brands">
      {/* Side Masks for Smooth Fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-6">
        <p className="text-center text-xs font-semibold tracking-widest text-slate-500 uppercase">
          {t.brandsBadge}
        </p>
      </div>

      {/* Infinite scrolling marquee container */}
      <div className="flex gap-4 overflow-hidden w-full select-none" dir="ltr">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            ease: "linear",
            duration: 35,
            repeat: Infinity,
          }}
          className="flex gap-6 shrink-0 items-center py-2"
        >
          {brandsList.map((brand, index) => {
            const style = brandStyles[brand] || { text: "text-slate-300", glow: "hover:shadow-blue-500/10" };
            return (
              <div
                key={`${brand}-${index}`}
                className={`flex items-center justify-center min-w-[150px] sm:min-w-[180px] h-14 rounded-xl border border-slate-900/60 bg-slate-900/20 backdrop-blur-md px-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/40 hover:border-slate-800 ${style.glow}`}
              >
                <span className={`text-base sm:text-lg font-heading tracking-wide ${style.text}`}>
                  {brand}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
