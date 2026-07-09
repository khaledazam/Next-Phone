"use client";

import React, { useState } from "react";
import { mockProducts, Branch } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { crmApi, InstallmentRequestInput } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import {
  CreditCard,
  Calculator,
  CheckCircle2,
  FileText,
  BadgePercent,
  Calendar,
  Sparkles,
} from "lucide-react";

// Banks data
const banks = [
  { name: "CIB", interestRate: 0, downPayment: 0 },
  { name: "ValU", interestRate: 1.2, downPayment: 0 }, // 1.2% per month
  { name: "NBE (National Bank of Egypt)", interestRate: 0.5, downPayment: 10 }, // 0.5% interest, 10% down
  { name: "Banque Misr", interestRate: 0, downPayment: 0 },
  { name: "Aman", interestRate: 1.5, downPayment: 0 },
];

const installmentSchema = zod.object({
  fullName: zod.string().min(3, "Full name must be at least 3 characters"),
  phone: zod.string().min(10, "Phone number must be at least 10 digits"),
  nationalId: zod.string().length(14, "National ID must be exactly 14 digits"),
  bankName: zod.string().min(1, "Please select partner"),
  months: zod.string().min(1, "Please select plan duration"),
});

type InstallmentFormValues = zod.infer<typeof installmentSchema>;

export function Installments() {
  const { t, isRtl } = useTranslation();
  const [calcProductId, setCalcProductId] = useState<string>("iphone-15-pro-max");
  const [calcBank, setCalcBank] = useState<string>("CIB");
  const [calcMonths, setCalcMonths] = useState<number>(12);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [requestLoading, setRequestLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<InstallmentFormValues>({
    resolver: zodResolver(installmentSchema),
  });

  const selectedProduct = mockProducts.find((p) => p.id === calcProductId) || mockProducts[0];
  const selectedBank = banks.find((b) => b.name === calcBank) || banks[0];

  // Calculate monthly installments
  const originalPrice = selectedProduct.price * (1 - selectedProduct.discount / 100);
  const principal = originalPrice * (1 - selectedBank.downPayment / 100);
  const totalInterest = principal * (selectedBank.interestRate / 100) * calcMonths;
  const totalCost = principal + totalInterest;
  const monthlyInstallment = Math.round(totalCost / calcMonths);

  const onSubmit = async (values: InstallmentFormValues) => {
    setRequestLoading(true);
    try {
      const input: InstallmentRequestInput = {
        productId: calcProductId,
        fullName: values.fullName,
        phone: values.phone,
        nationalId: values.nationalId,
        bankName: values.bankName,
        months: Number(values.months),
        color: selectedProduct.colors[0].name,
        storage: selectedProduct.storage[0],
        monthlyInstallment: monthlyInstallment,
      };

      const res = await crmApi.submitInstallmentRequest(input);
      if (res.success) {
        setRequestSuccess(res.requestId);
        reset();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRequestLoading(false);
    }
  };

  const prodName = isRtl && selectedProduct.nameAr ? selectedProduct.nameAr : selectedProduct.name;

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="installments">
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <CreditCard className="w-3.5 h-3.5" />
            <span>{t.instBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.instTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            {t.instDesc}
          </p>
        </div>

        {/* Dynamic Calculator vs Documentation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left panel: Calculator */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-8 text-left rtl:text-right rtl:flex-row-reverse">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-foreground">
                {t.instCalculatorTitle}
              </h3>
            </div>

            {/* Inputs grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {/* Product */}
              <div className="flex flex-col text-left rtl:text-right">
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.instSelectPhone}</label>
                <Select value={calcProductId} onValueChange={(val) => val && setCalcProductId(val)}>
                  <SelectTrigger className="rounded-xl bg-slate-950 border-slate-800 text-white">
                    <SelectValue placeholder="Select Phone" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                    {mockProducts.map((p) => {
                      const label = isRtl && p.nameAr ? p.nameAr : p.name;
                      return (
                        <SelectItem key={p.id} value={p.id}>
                          {label}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              {/* Bank Provider */}
              <div className="flex flex-col text-left rtl:text-right">
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.instSelectPartner}</label>
                <Select value={calcBank} onValueChange={(val) => val && setCalcBank(val)}>
                  <SelectTrigger className="rounded-xl bg-slate-950 border-slate-800 text-white">
                    <SelectValue placeholder="Select Bank" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                    {banks.map((b) => (
                      <SelectItem key={b.name} value={b.name}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Term */}
              <div className="flex flex-col text-left rtl:text-right sm:col-span-2">
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">{t.instSelectDuration}</label>
                <div className="grid grid-cols-5 gap-2">
                  {[6, 12, 18, 24, 36].map((months) => (
                    <button
                      key={months}
                      onClick={() => setCalcMonths(months)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        calcMonths === months
                          ? "bg-primary border-primary text-white"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {months}M
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculated Fee Banner */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 flex justify-between items-center mb-8 text-left rtl:text-right rtl:flex-row-reverse">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-0.5">{t.instMonthlyFee}</p>
                <p className="text-3xl font-extrabold text-white font-mono">${monthlyInstallment}</p>
              </div>
              <div className="text-slate-400 text-xs max-w-[200px] text-right rtl:text-left">
                {t.instCalculatorDesc
                  .replace("{product}", prodName)
                  .replace("{months}", String(calcMonths))
                  .replace("{bank}", calcBank)}
              </div>
            </div>

            {/* Apply dialog button */}
            <Dialog
              onOpenChange={(open) => {
                if (open) {
                  setRequestSuccess(null);
                  setValue("bankName", calcBank);
                  setValue("months", String(calcMonths));
                }
              }}
            >
              <DialogTrigger
                render={
                  <Button className="w-full rounded-2xl py-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:opacity-95 font-bold text-xs uppercase tracking-wide">
                    {t.instSubmitBtn}
                  </Button>
                }
              />

              {/* Installment Form Modal */}
              <DialogContent className="sm:max-w-[480px] bg-slate-950 border border-slate-900 rounded-3xl p-6 text-white max-h-[90vh] overflow-y-auto">
                {requestSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{t.instFormSubmitSuccessTitle}</h3>
                    <p className="text-slate-400 text-sm max-w-sm mb-6">
                      {t.instFormSubmitSuccessDesc.replace("{code}", requestSuccess)}
                    </p>
                    <Button onClick={() => setRequestSuccess(null)} className="rounded-xl px-8">
                      {t.prodFormClose}
                    </Button>
                  </div>
                ) : (
                  <>
                    <DialogHeader>
                      <DialogTitle className="font-heading font-bold text-2xl text-left rtl:text-right">
                        {t.instFormTitle}
                      </DialogTitle>
                      <DialogDescription className="text-left rtl:text-right text-slate-400">
                        {t.instFormDesc}
                      </DialogDescription>
                    </DialogHeader>

                    {/* Proposal Recap */}
                    <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 my-4 text-left rtl:text-right">
                      <p className="text-[10px] text-slate-450 font-bold tracking-wider mb-1">SELECTED DEVICE</p>
                      <h4 className="font-bold text-white text-base mb-2">{prodName}</h4>
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 font-medium block">Duration</span>
                          <span className="text-white font-bold">{calcMonths} Months</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-medium block">Monthly Cost</span>
                          <span className="text-secondary-color font-bold font-mono">${monthlyInstallment}/mo</span>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left rtl:text-right">
                      {/* Name */}
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">{t.prodFormName}</label>
                        <Input
                          placeholder={t.prodFormNamePl}
                          {...register("fullName")}
                          className="rounded-xl bg-slate-900 border-slate-800 text-white focus:border-blue-500/50"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">{t.prodFormPhone}</label>
                        <Input
                          placeholder={t.prodFormPhonePl}
                          {...register("phone")}
                          className="rounded-xl bg-slate-900 border-slate-800 text-white focus:border-blue-500/50"
                        />
                        {errors.phone && (
                          <p className="text-xs text-rose-500 mt-1">{errors.phone.message}</p>
                        )}
                      </div>

                      {/* National ID */}
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">{t.instFormNationalId}</label>
                        <Input
                          placeholder={t.instFormNationalIdPl}
                          {...register("nationalId")}
                          className="rounded-xl bg-slate-900 border-slate-800 text-white focus:border-blue-500/50 font-mono"
                        />
                        {errors.nationalId && (
                          <p className="text-xs text-rose-500 mt-1">{errors.nationalId.message}</p>
                        )}
                      </div>

                      {/* Submit */}
                      <Button
                        type="submit"
                        disabled={requestLoading}
                        className="w-full rounded-xl py-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center gap-2 mt-6"
                      >
                        {requestLoading ? "Logging request..." : t.prodFormSubmit}
                      </Button>
                    </form>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>

          {/* Right panel: Docs & Guide */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left rtl:text-right">
            <h3 className="font-heading font-extrabold text-2xl text-white flex items-center gap-2 rtl:flex-row-reverse">
              <FileText className="w-5 h-5 text-blue-400" />
              <span>{t.instDocTitle}</span>
            </h3>

            {/* Step list */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm">
                <h4 className="font-bold text-sm text-white mb-1">1. {t.instDoc1Title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{t.instDoc1Desc}</p>
              </div>

              <div className="p-5 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm">
                <h4 className="font-bold text-sm text-white mb-1">2. {t.instDoc2Title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{t.instDoc2Desc}</p>
              </div>

              <div className="p-5 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-sm">
                <h4 className="font-bold text-sm text-white mb-1">3. {t.instDoc3Title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{t.instDoc3Desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Partners Banner */}
        <div className="pt-10 border-t border-slate-900 text-center">
          <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase mb-6">
            {t.instPartnersTitle}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-45">
            {banks.map((b) => (
              <span key={b.name} className="font-heading font-bold text-lg text-slate-400 tracking-wide">
                {b.name.split(" ")[0]}
              </span>
            ))}
            <span className="font-heading font-bold text-lg text-slate-400 tracking-wide">Aman</span>
            <span className="font-heading font-bold text-lg text-slate-400 tracking-wide">Souhoola</span>
            <span className="font-heading font-bold text-lg text-slate-400 tracking-wide">Contact</span>
          </div>
        </div>
      </div>
    </section>
  );
}
