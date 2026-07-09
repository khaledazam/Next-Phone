"use client";

import React from "react";
import { mockFAQs } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const { t, isRtl } = useTranslation();
  const faqList = mockFAQs;

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="faq">
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faqBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.faqTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.faqDesc}
          </p>
        </div>

        {/* Accordion Frame */}
        <div className="p-6 sm:p-8 rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-955/40 backdrop-blur-md">
          <Accordion className="w-full text-left rtl:text-right space-y-4">
            {faqList.map((faq) => {
              const question = isRtl && faq.questionAr ? faq.questionAr : faq.question;
              const answer = isRtl && faq.answerAr ? faq.answerAr : faq.answer;

              return (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-slate-900 last:border-0 pb-2"
                >
                  <AccordionTrigger className="font-heading font-bold text-white text-base py-4 hover:text-primary transition-colors text-left rtl:text-right">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 text-sm leading-relaxed pb-4 pt-1 text-left rtl:text-right">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
