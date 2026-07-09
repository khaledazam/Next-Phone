"use client";

import React from "react";
import { mockReviews } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { Star, MessageSquare } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export function Testimonials() {
  const { t, isRtl } = useTranslation();
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);

  const reviews = mockReviews;

  return (
    <section className="bg-slate-955/10 py-24 text-slate-100 border-b border-border/20 relative" id="testimonials">
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.testBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.testTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.testDesc}
          </p>
        </div>

        {/* Carousel Frame */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef} dir="ltr">
          <div className="flex gap-6">
            {reviews.map((rev) => {
              const name = isRtl && rev.nameAr ? rev.nameAr : rev.name;
              const comment = isRtl && rev.commentAr ? rev.commentAr : rev.comment;
              const deviceBought = isRtl && rev.deviceBoughtAr ? rev.deviceBoughtAr : rev.deviceBought;
              const date = isRtl && rev.dateAr ? rev.dateAr : rev.date;

              return (
                <div
                  key={rev.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] p-6 rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md flex flex-col justify-between hover:border-blue-500/10 transition-all select-none text-left rtl:text-right"
                  dir={isRtl ? "rtl" : "ltr"}
                >
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-4 rtl:flex-row-reverse rtl:justify-end">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < rev.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Review comment */}
                    <p className="text-xs sm:text-sm text-slate-350 leading-relaxed mb-6 italic">
                      "{comment}"
                    </p>
                  </div>

                  {/* Customer Info Card */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-900/60 rtl:flex-row-reverse">
                    <img
                      src={rev.avatar}
                      alt={name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-800"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-xs text-white truncate">{name}</h4>
                      <p className="text-[10px] text-slate-500 truncate mt-0.5">
                        {t.testBoughtLabel} <span className="text-secondary-color font-semibold">{deviceBought}</span>
                      </p>
                    </div>
                    <span className="text-[10px] text-slate-550 shrink-0 font-medium">{date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
