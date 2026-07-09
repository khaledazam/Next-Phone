import React from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { Brands } from "@/components/Brands/Brands";
import { FeaturedPhones } from "@/components/FeaturedPhones/FeaturedPhones";
import { Compare } from "@/components/Compare/Compare";
import { Offers } from "@/components/Offers/Offers";
import { Installments } from "@/components/Installments/Installments";
import { AIAssistant } from "@/components/AIAssistant/AIAssistant";
import { Features } from "@/components/Features/Features";
import { Branches } from "@/components/Branches/Branches";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FAQ } from "@/components/FAQ/FAQ";
import { CTA } from "@/components/CTA/CTA";
import { Footer } from "@/components/Footer/Footer";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      {/* Dynamic Header / Navbar */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Brand infinite marquee */}
        <Brands />

        {/* Why Choose Us & Statistics */}
        <Features />

        {/* Featured Products Grid */}
        <FeaturedPhones />

        {/* Interactive Spec Comparison table */}
        <Compare />

        {/* Dynamic Countdown Offers & Promotions */}
        <Offers />

        {/* Installment Estimator Calculator & Form */}
        <Installments />

        {/* AI Recommendations Assistant */}
        <AIAssistant />

        {/* physical Store locations locator & Live Map embeds */}
        <Branches />

        {/* Testimonials customer sliding cards */}
        <Testimonials />

        {/* Accordion Q&A FAQs */}
        <FAQ />

        {/* CTA Premium Banner */}
        <CTA />
      </main>

      {/* Footer & Newsletter trigger */}
      <Footer />

      {/* Floating Scroll to Top button */}
      <ScrollToTop />
    </div>
  );
}
