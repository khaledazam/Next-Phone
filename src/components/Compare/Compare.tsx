"use client";

import React, { useState } from "react";
import { mockProducts, Product } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GitCompare, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Map specialized AI features for mock products in both languages
const getAIFeatures = (productId: string, isRtl: boolean): string => {
  const aiMapEn: { [key: string]: string } = {
    "iphone-15-pro-max": "Apple Intelligence, Siri Actions, AI Writing Tools, Clean Up in Photos",
    "samsung-s24-ultra": "Galaxy AI, Circle to Search, Live Call Translate, Note Assist, Generative Photo Edit",
    "nothing-phone-2": "Nothing OS glyph composer, AI-generated custom wallpapers, glyph notifications",
    "xiaomi-14-ultra": "Xiaomi AISP computation photography, AI Portrait Enhancer, Leica Custom Styles",
    "honor-magic-6-pro": "MagicLM On-device AI, Magic Portal intent-recognition, AI Motion Sensing shutter",
    "oppo-find-x7-ultra": "AndesGPT integration, AI Eraser tool, AI Portrait Studio",
    "realme-gt-5-pro": "AI Smart Gesture control, AI super resolution charging, AI screen read",
  };

  const aiMapAr: { [key: string]: string } = {
    "iphone-15-pro-max": "ذكاء أبل الاصطناعي، مساعد سيري التفاعلي، أدوات الكتابة الذكية، ميزة مسح العناصر في الصور",
    "samsung-s24-ultra": "ذكاء جالاكسي (Galaxy AI)، البحث بدائرة، ترجمة المكالمات الفورية، توليد وتعديل الصور التوليدي",
    "nothing-phone-2": "مؤلف نغمات جليف للواجهة الخلفية، خلفيات مولدة بالذكاء الاصطناعي، إشعارات جليف الذكية",
    "xiaomi-14-ultra": "معالجة التصوير الحاسوبي Xiaomi AISP، محسن الصور الشخصية من لايكا، أنماط لايكا الفنية",
    "honor-magic-6-pro": "نموذج الذكاء الاصطناعي MagicLM، ميزة النقل الذكي Magic Portal، مصور الحركة التلقائي بالذكاء الاصطناعي",
    "oppo-find-x7-ultra": "دمج محرك AndesGPT، أداة ممحاة العناصر بالذكاء الاصطناعي، استوديو البورتريه الذكي",
    "realme-gt-5-pro": "التحكم بالإيماءات الذكية، شحن محسن بالذكاء الاصطناعي، القراءة والتعرف الذكي على محتويات الشاشة",
  };

  if (isRtl) {
    return aiMapAr[productId] || "تحسينات النظام القياسية بالذكاء الاصطناعي";
  }
  return aiMapEn[productId] || "Standard OS Optimization AI";
};

export function Compare() {
  const { t, isRtl } = useTranslation();
  const [phoneAId, setPhoneAId] = useState<string>("iphone-15-pro-max");
  const [phoneBId, setPhoneBId] = useState<string>("samsung-s24-ultra");
  const [phoneCId, setPhoneCId] = useState<string>("nothing-phone-2");

  const phoneA = mockProducts.find((p) => p.id === phoneAId) || mockProducts[0];
  const phoneB = mockProducts.find((p) => p.id === phoneBId) || mockProducts[1];
  const phoneC = mockProducts.find((p) => p.id === phoneCId) || mockProducts[2];

  const phoneNameA = isRtl && phoneA.nameAr ? phoneA.nameAr : phoneA.name;
  const phoneNameB = isRtl && phoneB.nameAr ? phoneB.nameAr : phoneB.name;
  const phoneNameC = isRtl && phoneC.nameAr ? phoneC.nameAr : phoneC.name;

  const compareRows = [
    { label: t.compRowBrand, getValue: (p: Product) => p.brand },
    { label: t.compRowPrice, getValue: (p: Product) => `$${p.price}` },
    {
      label: t.compRowProcessor,
      getValue: (p: Product) => (isRtl && p.processorAr ? p.processorAr : p.processor),
    },
    {
      label: t.compRowDisplay,
      getValue: (p: Product) => (isRtl && p.displayAr ? p.displayAr : p.display),
    },
    {
      label: t.compRowRefresh,
      getValue: (p: Product) => (isRtl && p.refreshRateAr ? p.refreshRateAr : p.refreshRate),
    },
    { label: t.compRowRam, getValue: (p: Product) => p.ram.join(" / ") },
    { label: t.compRowStorage, getValue: (p: Product) => p.storage.join(" / ") },
    {
      label: t.compRowCamera,
      getValue: (p: Product) => (isRtl && p.cameraAr ? p.cameraAr : p.camera),
    },
    {
      label: t.compRowBattery,
      getValue: (p: Product) => (isRtl && p.batteryAr ? p.batteryAr : p.battery),
    },
    { label: t.compRowAI, getValue: (p: Product) => getAIFeatures(p.id, isRtl) },
  ];

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="compare">
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <GitCompare className="w-3.5 h-3.5" />
            <span>{t.compBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.compTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.compDesc}
          </p>
        </div>

        {/* Dynamic Selectors grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Picker A */}
          <div className="flex flex-col text-left rtl:text-right">
            <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.compDevice1}</label>
            <Select value={phoneAId} onValueChange={(val) => val && setPhoneAId(val)}>
              <SelectTrigger className="rounded-xl bg-slate-900 border-slate-800 text-white py-6">
                <SelectValue placeholder={t.compSelectPl} />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-white">
                {mockProducts.map((p) => {
                  const label = isRtl && p.nameAr ? p.nameAr : p.name;
                  return (
                    <SelectItem key={p.id} value={p.id} disabled={p.id === phoneBId || p.id === phoneCId}>
                      {label}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Picker B */}
          <div className="flex flex-col text-left rtl:text-right">
            <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.compDevice2}</label>
            <Select value={phoneBId} onValueChange={(val) => val && setPhoneBId(val)}>
              <SelectTrigger className="rounded-xl bg-slate-900 border-slate-800 text-white py-6">
                <SelectValue placeholder={t.compSelectPl} />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-white">
                {mockProducts.map((p) => {
                  const label = isRtl && p.nameAr ? p.nameAr : p.name;
                  return (
                    <SelectItem key={p.id} value={p.id} disabled={p.id === phoneAId || p.id === phoneCId}>
                      {label}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Picker C */}
          <div className="flex flex-col text-left rtl:text-right">
            <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.compDevice3}</label>
            <Select value={phoneCId} onValueChange={(val) => val && setPhoneCId(val)}>
              <SelectTrigger className="rounded-xl bg-slate-900 border-slate-800 text-white py-6">
                <SelectValue placeholder={t.compSelectPl} />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-white">
                {mockProducts.map((p) => {
                  const label = isRtl && p.nameAr ? p.nameAr : p.name;
                  return (
                    <SelectItem key={p.id} value={p.id} disabled={p.id === phoneAId || p.id === phoneBId}>
                      {label}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/20 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-900/40">
              <TableRow className="border-b border-slate-900 hover:bg-transparent">
                <TableHead className="w-[180px] font-semibold text-slate-400 py-6 pl-6 pr-6 text-left rtl:text-right">
                  {t.compHeaderSpec}
                </TableHead>
                <TableHead className="font-heading font-extrabold text-foreground py-6 text-left rtl:text-right">{phoneNameA}</TableHead>
                <TableHead className="font-heading font-extrabold text-foreground py-6 text-left rtl:text-right">{phoneNameB}</TableHead>
                <TableHead className="font-heading font-extrabold text-foreground py-6 text-left rtl:text-right">{phoneNameC}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {compareRows.map((row, idx) => (
                <TableRow
                  key={row.label}
                  className={`border-b border-slate-900 hover:bg-slate-900/10 transition-colors ${
                    idx % 2 === 1 ? "bg-slate-900/5" : ""
                  }`}
                >
                  <TableCell className="font-semibold text-slate-300 py-5 pl-6 pr-6 text-left rtl:text-right">{row.label}</TableCell>
                  <TableCell className="text-slate-400 py-5 pr-4 pl-4 text-left rtl:text-right">
                    {row.label === t.compRowAI ? (
                      <span className="flex items-start gap-1.5 text-xs">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{row.getValue(phoneA)}</span>
                      </span>
                    ) : (
                      row.getValue(phoneA)
                    )}
                  </TableCell>
                  <TableCell className="text-slate-400 py-5 pr-4 pl-4 text-left rtl:text-right">
                    {row.label === t.compRowAI ? (
                      <span className="flex items-start gap-1.5 text-xs">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{row.getValue(phoneB)}</span>
                      </span>
                    ) : (
                      row.getValue(phoneB)
                    )}
                  </TableCell>
                  <TableCell className="text-slate-400 py-5 pr-4 pl-4 text-left rtl:text-right">
                    {row.label === t.compRowAI ? (
                      <span className="flex items-start gap-1.5 text-xs">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{row.getValue(phoneC)}</span>
                      </span>
                    ) : (
                      row.getValue(phoneC)
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Quick action helper buttons below matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <a
            href="#products"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "rounded-xl py-6 hover:bg-slate-900/40 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer font-bold text-xs"
            )}
          >
            {t.compBookBtn} {phoneNameA}
          </a>
          <a
            href="#products"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "rounded-xl py-6 hover:bg-slate-900/40 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer font-bold text-xs"
            )}
          >
            {t.compBookBtn} {phoneNameB}
          </a>
          <a
            href="#products"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "rounded-xl py-6 hover:bg-slate-900/40 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer font-bold text-xs"
            )}
          >
            {t.compBookBtn} {phoneNameC}
          </a>
        </div>
      </div>
    </section>
  );
}
