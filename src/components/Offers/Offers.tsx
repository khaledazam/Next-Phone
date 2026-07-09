"use client";

import React, { useState, useEffect } from "react";
import { mockOffers, Offer } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { Timer, Gift, Landmark, RefreshCw, BadgePercent, ArrowRight, ClipboardCheck } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className="text-rose-500 font-extrabold text-sm border border-rose-500/20 bg-rose-500/5 px-4 py-2 rounded-xl">
        {t.offersTimerExpired}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 select-none font-mono">
      {/* Days */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center font-bold text-white text-sm">
          {timeLeft.days}
        </div>
        <span className="text-[10px] text-slate-550 font-bold uppercase mt-1">{t.offersTimerDays}</span>
      </div>
      <span className="text-slate-700 font-bold">:</span>

      {/* Hours */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center font-bold text-white text-sm">
          {timeLeft.hours}
        </div>
        <span className="text-[10px] text-slate-550 font-bold uppercase mt-1">{t.offersTimerHours}</span>
      </div>
      <span className="text-slate-700 font-bold">:</span>

      {/* Mins */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center font-bold text-white text-sm">
          {timeLeft.minutes}
        </div>
        <span className="text-[10px] text-slate-550 font-bold uppercase mt-1">{t.offersTimerMins}</span>
      </div>
      <span className="text-slate-700 font-bold">:</span>

      {/* Secs */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center font-bold text-white text-sm">
          {timeLeft.seconds}
        </div>
        <span className="text-[10px] text-slate-550 font-bold uppercase mt-1">{t.offersTimerSecs}</span>
      </div>
    </div>
  );
}

export function Offers() {
  const { t, isRtl } = useTranslation();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getOfferIcon = (type: string) => {
    switch (type) {
      case "gift":
        return <Gift className="w-5 h-5 text-rose-400" />;
      case "installment":
        return <Landmark className="w-5 h-5 text-blue-400" />;
      case "trade-in":
        return <RefreshCw className="w-5 h-5 text-amber-400" />;
      default:
        return <BadgePercent className="w-5 h-5 text-emerald-400" />;
    }
  };

  const offerList = mockOffers;

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="offers">
      <div className="absolute top-[40%] right-[12%] w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <BadgePercent className="w-3.5 h-3.5" />
            <span>{t.offersBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.offersTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.offersDesc}
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offerList.map((offer, idx) => {
            const title = isRtl && offer.titleAr ? offer.titleAr : offer.title;
            const desc = isRtl && offer.descriptionAr ? offer.descriptionAr : offer.description;
            const badge = isRtl && offer.badgeAr ? offer.badgeAr : offer.badge;
            const discountLabel = isRtl && offer.discountLabelAr ? offer.discountLabelAr : offer.discountLabel;
            const termsList = isRtl && offer.termsAr ? offer.termsAr : offer.terms;

            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={offer.id}
                className="p-6 sm:p-8 rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md flex flex-col justify-between hover:border-blue-500/10 premium-glow-card text-left rtl:text-right"
              >
                <div>
                  {/* Top Header Card */}
                  <div className="flex justify-between items-start gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                        {getOfferIcon(offer.type)}
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold">
                        {badge}
                      </span>
                    </div>

                    <div className="text-lg sm:text-xl font-extrabold text-secondary-color font-mono">
                      {discountLabel}
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-heading font-bold text-xl text-white mb-2">{title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">{desc}</p>

                  {/* Terms check */}
                  <div className="mb-6 pt-4 border-t border-slate-900 text-left rtl:text-right">
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-2">
                      {t.offersTermsLabel}
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-400">
                      {termsList.map((term, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Offer Bottom Actions */}
                <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* If timer, show countdown */}
                  {offer.countdownDate ? (
                    <div className="flex flex-col text-left rtl:text-right">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                        {t.offersTimerLabel}
                      </span>
                      <CountdownTimer targetDate={offer.countdownDate} />
                    </div>
                  ) : (
                    <div className="flex flex-col text-left rtl:text-right">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5">
                        {t.offersPromoLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1 rounded-md border border-slate-800 w-fit">
                        CYAN{offer.type.toUpperCase()}{offer.id.slice(-2).toUpperCase()}
                      </span>
                    </div>
                  )}

                  {/* Trigger buttons */}
                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <Button
                      onClick={() =>
                        handleCopyCode(
                          offer.id,
                          `CYAN${offer.type.toUpperCase()}${offer.id.slice(-2).toUpperCase()}`
                        )
                      }
                      size="sm"
                      variant="outline"
                      className="rounded-xl border-slate-800 text-xs font-bold"
                    >
                      {copiedId === offer.id ? (
                        <>
                          <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{t.offersCopiedBtn}</span>
                        </>
                      ) : (
                        <span>{t.offersCopyBtn}</span>
                      )}
                    </Button>
                    <a
                      href="#products"
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs border border-slate-800 flex items-center justify-center cursor-pointer"
                      )}
                    >
                      {t.offersClaimBtn}
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
