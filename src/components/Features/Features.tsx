"use client";

import React, { useEffect, useState, useRef } from "react";
import { useTranslation } from "@/app/providers";
import { mockStats } from "@/data/mockData";
import { Award, Truck, RefreshCcw, Headset, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
  colorClass: string;
}

function StatCounter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = value;
          const duration = 2; // seconds
          const totalMiliseconds = duration * 1000;
          const incrementTime = Math.abs(Math.floor(totalMiliseconds / end));

          const step = Math.max(1, Math.floor(end / 60));
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              clearInterval(timer);
              setCount(end);
            } else {
              setCount(start);
            }
          }, Math.max(16, incrementTime));

          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900/40 border border-slate-900 rounded-2xl backdrop-blur-md">
      <span className="text-4xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight mb-2 font-mono">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">{label}</span>
    </div>
  );
}

export function Features() {
  const { t, isRtl } = useTranslation();

  const featureList: FeatureCard[] = [
    {
      title: t.feature1Title,
      desc: f.feature1Desc || t.feature1Desc, // fallback
      icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
      colorClass: "hover:border-blue-500/20",
    },
    {
      title: t.feature2Title,
      desc: t.feature2Desc,
      icon: <Award className="w-6 h-6 text-emerald-400" />,
      colorClass: "hover:border-emerald-500/20",
    },
    {
      title: t.feature3Title,
      desc: t.feature3Desc,
      icon: <Truck className="w-6 h-6 text-cyan-400" />,
      colorClass: "hover:border-cyan-500/20",
    },
    {
      title: t.feature4Title,
      desc: t.feature4Desc,
      icon: <RefreshCcw className="w-6 h-6 text-amber-400" />,
      colorClass: "hover:border-amber-500/20",
    },
    {
      title: t.feature5Title,
      desc: t.feature5Desc,
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      colorClass: "hover:border-indigo-500/20",
    },
    {
      title: t.feature6Title,
      desc: t.feature6Desc,
      icon: <Headset className="w-6 h-6 text-rose-400" />,
      colorClass: "hover:border-rose-500/20",
    },
  ];

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="features">
      {/* Ambience */}
      <div className="absolute top-[50%] right-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.featuresBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.featuresTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.featuresDesc}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {featureList.map((f, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={f.title}
              className={`p-6 rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md transition-all duration-300 hover:bg-slate-900/20 premium-glow-card text-left rtl:text-right ${f.colorClass}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 rtl:ml-auto">
                {f.icon}
              </div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Statistics Board */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-slate-900">
          {mockStats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.count}
              suffix={stat.suffix}
              label={isRtl ? stat.labelAr : stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
const f = { feature1Desc: "" };
