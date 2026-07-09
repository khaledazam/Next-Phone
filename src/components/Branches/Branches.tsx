"use client";

import React, { useState } from "react";
import { mockBranches, Branch } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { MapPin, Phone, Clock, MessageSquare, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Branches() {
  const { t, isRtl } = useTranslation();
  const [activeBranchId, setActiveBranchId] = useState<string>("cairo-downtown");

  const branches = mockBranches;
  const activeBranch = branches.find((b) => b.id === activeBranchId) || branches[0];

  const activeBranchName = isRtl && activeBranch.nameAr ? activeBranch.nameAr : activeBranch.name;
  const activeBranchAddress = isRtl && activeBranch.addressAr ? activeBranch.addressAr : activeBranch.address;

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="branches">
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.branchBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.branchTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.branchDesc}
          </p>
        </div>

        {/* Layout: Info Panel vs Maps Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Info & Switches */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            <div className="space-y-4">
              {branches.map((b) => {
                const name = isRtl && b.nameAr ? b.nameAr : b.name;
                const city = isRtl && b.cityAr ? b.cityAr : b.city;
                const address = isRtl && b.addressAr ? b.addressAr : b.address;
                const workingHours = isRtl && b.workingHoursAr ? b.workingHoursAr : b.workingHours;

                return (
                  <button
                    key={b.id}
                    onClick={() => setActiveBranchId(b.id)}
                    className={`w-full p-5 rounded-2xl border text-left rtl:text-right transition-all flex flex-col justify-between ${
                      activeBranchId === b.id
                        ? "bg-slate-900/60 border-primary shadow-lg shadow-blue-500/5"
                        : "bg-slate-900/10 border-slate-900 hover:border-slate-800"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2 rtl:flex-row-reverse">
                        <h4 className="font-heading font-bold text-base text-white">{name}</h4>
                        {activeBranchId === b.id && (
                          <span className="text-[10px] bg-primary/20 text-primary font-bold px-2 py-0.5 rounded-md">
                            {t.branchActiveView}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 flex items-start gap-1.5 mb-4 rtl:flex-row-reverse">
                        <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                        <span>{address}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-900/60 text-[11px] text-slate-550 font-medium rtl:flex-row-reverse">
                      <span className="flex items-center gap-1 rtl:flex-row-reverse">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{workingHours}</span>
                      </span>
                      <span className="flex items-center gap-1 rtl:flex-row-reverse">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{b.phone}</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Direct branch communication panel */}
            <div className="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm text-left rtl:text-right">
              <h4 className="font-bold text-white text-base mb-1">{activeBranchName}</h4>
              <p className="text-xs text-slate-400 mb-4">{activeBranchAddress}</p>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(activeBranchAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-xl border-slate-800 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                  )}
                >
                  <span>{t.branchDirections}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/${activeBranch.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs border border-slate-800 flex items-center justify-center gap-2 cursor-pointer"
                  )}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t.branchWhatsApp}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right panel: Maps frame */}
          <div className="lg:col-span-7 min-h-[350px] lg:min-h-full rounded-3xl border border-slate-900 bg-slate-900/40 backdrop-blur-md overflow-hidden relative">
            <iframe
              src={activeBranch.mapEmbedUrl}
              className="w-full h-full min-h-[380px] border-0 opacity-80 hover:opacity-95 transition-opacity"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={activeBranchName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
