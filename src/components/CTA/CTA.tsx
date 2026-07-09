"use client";

import React from "react";
import { useTranslation } from "@/app/providers";
import { MessageSquare, PhoneCall, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTA() {
  const { t, isRtl } = useTranslation();

  return (
    <section className="bg-slate-950 py-24 text-slate-100 relative overflow-hidden" id="cta">
      {/* Glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-gradient-to-tr from-blue-600/10 to-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Frame Box */}
        <div className="p-8 sm:p-12 rounded-[36px] border border-slate-900 bg-slate-900/10 dark:bg-slate-950/20 backdrop-blur-md text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "3s" }} />
            <span>{t.ctaBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight max-w-2xl mx-auto mb-4 leading-tight">
            {t.ctaTitle}
          </h2>

          <p className="text-slate-450 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
            {t.ctaDesc}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/201000000001"
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-blue-500/20 text-white font-bold flex items-center justify-center gap-2 px-8 cursor-pointer text-sm"
              )}
            >
              <MessageSquare className="w-5 h-5 text-emerald-500 animate-pulse" />
              <span>{t.ctaBtnWhatsApp}</span>
            </a>

            <a
              href="tel:+20223920000"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-white flex items-center justify-center gap-2 px-8 cursor-pointer font-bold text-sm"
              )}
            >
              <PhoneCall className="w-4.5 h-4.5 text-blue-400" />
              <span>{t.ctaBtnCall}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
