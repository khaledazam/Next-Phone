"use client";

import React, { useState } from "react";
import { mockBranches } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { crmApi } from "@/services/api";
import { Smartphone, Mail, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const { t, isRtl } = useTranslation();
  const [emailVal, setEmailVal] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVal.trim() || loading) return;
    setLoading(true);
    try {
      const res = await crmApi.submitNewsletter(emailVal);
      if (res.success) {
        setSubscribed(true);
        setEmailVal("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const branches = mockBranches;

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-20 pb-10 text-left rtl:text-right">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
        
        {/* About brand */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <a href="#" className="flex items-center gap-2 group w-fit rtl:flex-row-reverse">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white">
              <Smartphone className="w-4.5 h-4.5" />
            </div>
            <span className="font-heading font-bold text-lg tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              CYAN<span className="text-secondary-color">MOBILE</span>
            </span>
          </a>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
            {t.footerAbout}
          </p>

          {/* Newsletter Form */}
          <div className="mt-4 text-left rtl:text-right">
            <span className="text-xs text-white font-bold block mb-3 uppercase tracking-wider">{t.footerStayUpgraded}</span>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold border border-emerald-500/25 bg-emerald-500/5 px-4 py-2.5 rounded-xl w-fit rtl:flex-row-reverse">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.footerSuccessSub}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <Input
                  type="email"
                  required
                  value={emailVal}
                  onChange={(e) => setEmailVal(e.target.value)}
                  placeholder={t.footerEmailPl}
                  className="rounded-xl bg-slate-900 border-slate-850 text-white placeholder-slate-600 focus:border-blue-500/40 text-xs py-4.5"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-slate-900 border border-slate-850 hover:bg-slate-850 text-white transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Directory Links */}
        <div className="lg:col-span-2 text-left rtl:text-right">
          <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-6">
            {t.footerExploreTitle}
          </h4>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                {t.footerExploreLink1}
              </a>
            </li>
            <li>
              <a href="#offers" className="hover:text-white transition-colors">
                {t.footerExploreLink2}
              </a>
            </li>
            <li>
              <a href="#compare" className="hover:text-white transition-colors">
                {t.footerExploreLink3}
              </a>
            </li>
            <li>
              <a href="#installments" className="hover:text-white transition-colors">
                {t.footerExploreLink4}
              </a>
            </li>
          </ul>
        </div>

        {/* Branches list */}
        <div className="lg:col-span-3 text-left rtl:text-right">
          <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-6">
            {t.footerBranchesTitle}
          </h4>
          <ul className="space-y-4 text-xs">
            {branches.map((b) => {
              const name = isRtl && b.nameAr ? b.nameAr : b.name;
              const city = isRtl && b.cityAr ? b.cityAr : b.city;
              return (
                <li key={b.id} className="flex flex-col gap-0.5">
                  <a href="#branches" className="hover:text-white font-semibold text-slate-350 transition-colors">
                    {name}
                  </a>
                  <span className="text-[10px] text-slate-600">{b.phone}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Legal columns */}
        <div className="lg:col-span-3 text-left rtl:text-right">
          <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-6">
            {t.footerLegalTitle}
          </h4>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                {t.footerLegalLink1}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                {t.footerLegalLink2}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                {t.footerLegalLink3}
              </a>
            </li>
            <li>
              <a href="/sitemap.xml" target="_blank" className="hover:text-white transition-colors flex items-center gap-1 rtl:flex-row-reverse w-fit">
                <span>{t.footerLegalLink4}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright border */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-slate-900/60 flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-xs font-medium text-slate-600 rtl:flex-row-reverse">
        <p>&copy; {new Date().getFullYear()} {t.footerCopyright}</p>
        <div className="flex gap-6 rtl:flex-row-reverse">
          <span className="hover:text-slate-450 cursor-pointer">Cairo, Egypt</span>
          <span className="hover:text-slate-450 cursor-pointer">info@cyan-mobile.com</span>
        </div>
      </div>
    </footer>
  );
}
