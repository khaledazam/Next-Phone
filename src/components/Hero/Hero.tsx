"use client";

import React, { useEffect, useState, useRef } from "react";
import { useTranslation } from "@/app/providers";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = value;
          if (start === end) return;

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
  }, [value, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}</span>;
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { t, isRtl } = useTranslation();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 150]);

  // GSAP animation for text reveal on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-title-word",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power4.out" }
      );
      
      gsap.fromTo(
        ".hero-fade-in",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: "power3.out" }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-slate-950 text-white"
      id="hero"
    >
      {/* Premium Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Floating Animated Ambient Glow Blobs */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[100px] animate-pulse pointer-events-none" style={{ animationDuration: "8s" }} />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-cyan-500/15 blur-[120px] animate-pulse pointer-events-none" style={{ animationDuration: "12s" }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left rtl:text-right lg:pr-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide w-fit mb-6 hero-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.15] mb-6 overflow-hidden">
            <span className="inline-block hero-title-word mr-1.5 ml-1.5">{t.heroTitle1}</span>{" "}
            <span className="inline-block hero-title-word bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent mr-1.5 ml-1.5">
              {t.heroTitleGradient}
            </span>{" "}
            <span className="inline-block hero-title-word mr-1.5 ml-1.5">{t.heroTitle2}</span> <br className="hidden sm:inline" />
            <span className="inline-block hero-title-word mr-1.5 ml-1.5">{t.heroTitle3}</span>{" "}
            <span className="inline-block hero-title-word bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mr-1.5 ml-1.5">
              {t.heroTitleGradient2}
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed hero-fade-in">
            {t.heroDesc}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 mb-12 hero-fade-in">
            <a
              href="#products"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-blue-500/25 px-8 text-white font-semibold flex items-center justify-center gap-2 group transition-all duration-300 cursor-pointer"
              )}
            >
              <span>{t.heroBtnProducts}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </a>

            <a
              href="https://wa.me/201000000001"
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center gap-2 px-8 cursor-pointer font-semibold"
              )}
            >
              <MessageSquare className="w-5 h-5 text-emerald-500 animate-bounce" />
              <span>{t.heroBtnWhatsApp}</span>
            </a>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-900 hero-fade-in">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 font-mono">
                <AnimatedCounter value={85000} />+
              </h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{t.heroStatsClients}</p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 font-mono">
                <AnimatedCounter value={120000} />+
              </h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{t.heroStatsDevices}</p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 font-mono">
                <AnimatedCounter value={3} />
              </h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{t.heroStatsBranches}</p>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-1 font-mono">
                <AnimatedCounter value={12} />+
              </h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{t.heroStatsYears}</p>
            </div>
          </div>
        </div>

        {/* Right Side Visuals (Floating phones) */}
        <div className="lg:col-span-5 flex items-center justify-center relative min-h-[400px] sm:min-h-[500px]">
          {/* Parallax Container */}
          <motion.div
            style={{ y: yParallax }}
            className="w-full h-full flex items-center justify-center relative"
          >
            {/* Ambient Back Glow */}
            <div className="absolute w-[280px] h-[400px] rounded-[40px] bg-gradient-to-tr from-blue-600 to-cyan-500 opacity-20 blur-[60px] pointer-events-none rotate-12" />

            {/* Behind Phone: Silver iPhone */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: 15 }}
              animate={{ opacity: 1, x: 20, rotate: 20 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="absolute w-[220px] sm:w-[260px] aspect-[9/19] rounded-[36px] overflow-hidden border-[6px] border-slate-700 shadow-2xl z-10 translate-x-[20%] pointer-events-none hover:scale-[1.02] transition-transform duration-500"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1695048133031-6927956cf575?q=80&w=600&auto=format&fit=crop')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </motion.div>

            {/* Front Phone: Black Titanium iPhone */}
            <motion.div
              initial={{ opacity: 0, x: -40, rotate: -5 }}
              animate={{ opacity: 1, x: -20, rotate: -8 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute w-[220px] sm:w-[260px] aspect-[9/19] rounded-[36px] overflow-hidden border-[6px] border-slate-800 shadow-2xl z-20 translate-x-[-20%] pointer-events-none hover:scale-[1.02] transition-transform duration-500"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </motion.div>

            {/* Front Label Glass card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 z-30 glassmorphism px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/10"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/25 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-left rtl:text-right">
                <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">{t.heroCertBadge}</p>
                <p className="text-xs text-white font-bold">{t.heroCertText}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
