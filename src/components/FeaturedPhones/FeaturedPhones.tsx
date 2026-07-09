"use client";

import React, { useState } from "react";
import { mockProducts, Product, mockBranches } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { crmApi, BookDeviceInput } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import {
  ShoppingBag,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
  TrendingDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const bookingSchema = zod.object({
  fullName: zod.string().min(3, "Full name must be at least 3 characters"),
  phone: zod.string().min(10, "Phone number must be at least 10 digits"),
  email: zod.string().email("Please enter a valid email").optional().or(zod.literal("")),
  branchId: zod.string().min(1, "Please select a pick-up branch"),
  notes: zod.string().optional(),
});

type BookingFormValues = zod.infer<typeof bookingSchema>;

export function FeaturedPhones() {
  const { t, isRtl } = useTranslation();
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedColorIndex, setSelectedColorIndex] = useState<{ [key: string]: number }>({});
  const [selectedStorage, setSelectedStorage] = useState<{ [key: string]: string }>({});
  const [activeBookingProduct, setActiveBookingProduct] = useState<Product | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Fetch products from CRM simulator
  const { data: products = mockProducts, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: crmApi.getProducts,
  });

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  const brands = ["All", ...Array.from(new Set(products.map((p) => p.brand)))];

  const handleColorChange = (productId: string, index: number) => {
    setSelectedColorIndex((prev) => ({ ...prev, [productId]: index }));
  };

  const handleStorageChange = (productId: string, size: string) => {
    setSelectedStorage((prev) => ({ ...prev, [productId]: size }));
  };

  const onBookingSubmit = async (values: BookingFormValues) => {
    if (!activeBookingProduct) return;
    setBookingLoading(true);
    try {
      const prodId = activeBookingProduct.id;
      const colorName = activeBookingProduct.colors[selectedColorIndex[prodId] || 0].name;
      const storageSize = selectedStorage[prodId] || activeBookingProduct.storage[0];

      const input: BookDeviceInput = {
        productId: prodId,
        color: colorName,
        storage: storageSize,
        fullName: values.fullName,
        phone: values.phone,
        email: values.email || undefined,
        branchId: values.branchId,
        notes: values.notes,
      };

      const res = await crmApi.bookDevice(input);
      if (res.success) {
        setBookingSuccess(res.bookingId);
        reset();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBookingLoading(false);
    }
  };

  const filteredProducts =
    selectedBrand === "All"
      ? products
      : products.filter((p) => p.brand === selectedBrand);

  return (
    <section className="bg-slate-905/10 py-24 text-slate-100 border-b border-border/20 relative" id="products">
      <div className="absolute top-[30%] right-[5%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left rtl:text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.prodBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
              {t.prodTitle}
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
              {t.prodDesc}
            </p>
          </div>

          {/* Brands Tab Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
            {brands.map((brand) => {
              const label = brand === "All" ? (isRtl ? "الكل" : "All") : brand;
              return (
                <Button
                  key={brand}
                  variant={selectedBrand === brand ? "default" : "outline"}
                  onClick={() => setSelectedBrand(brand)}
                  className={`rounded-full px-5 py-1.5 text-xs font-semibold shrink-0 transition-all ${
                    selectedBrand === brand
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border-border/60 hover:bg-muted text-foreground"
                  }`}
                >
                  {label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-slate-400 text-sm">Querying CRM database...</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const activeColorIdx = selectedColorIndex[product.id] || 0;
                const activeColor = product.colors[activeColorIdx] || product.colors[0];
                const activeStorage = selectedStorage[product.id] || product.storage[0];
                const finalPrice = product.price * (1 - product.discount / 100);

                const prodName = isRtl && product.nameAr ? product.nameAr : product.name;
                const activeColorName = isRtl && activeColor.nameAr ? activeColor.nameAr : activeColor.name;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={product.id}
                    className="group rounded-3xl border border-border/40 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md overflow-hidden hover:border-blue-500/20 premium-glow-card transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Header: Discount & Stock */}
                    <div className="p-5 flex justify-between items-center z-10">
                      {product.discount > 0 ? (
                        <div className="px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold flex items-center gap-1">
                          <TrendingDown className="w-3.5 h-3.5" />
                          <span>{product.discount}% {t.prodDiscountBadge}</span>
                        </div>
                      ) : (
                        <div />
                      )}

                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                          product.stock <= 5
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                            : "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                        }`}
                      >
                        {product.stock <= 5
                          ? t.prodStockLow.replace("{stock}", String(product.stock))
                          : t.prodStockIn}
                      </span>
                    </div>

                    {/* Image Area */}
                    <div className="px-5 pb-5 relative aspect-[4/3] flex items-center justify-center overflow-hidden">
                      <img
                        src={product.images[activeColorIdx % product.images.length] || product.images[0]}
                        alt={prodName}
                        className="object-contain h-[85%] w-auto group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 border-t border-border/20 flex-1 flex flex-col justify-between text-left rtl:text-right">
                      <div>
                        {/* Brand Name */}
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                          {product.brand}
                        </p>

                        {/* Product Title */}
                        <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors mb-2">
                          {prodName}
                        </h3>

                        {/* Pricing */}
                        <div className="flex items-baseline gap-2 mb-5">
                          <span className="text-2xl font-extrabold text-foreground">
                            ${finalPrice.toFixed(0)}
                          </span>
                          {product.discount > 0 && (
                            <span className="text-sm text-slate-500 line-through">
                              ${product.price}
                            </span>
                          )}
                        </div>

                        {/* Selectors: Color dots */}
                        <div className="mb-4">
                          <span className="text-xs text-slate-500 font-semibold block mb-2">
                            {t.prodColorLabel}: <span className="text-foreground">{activeColorName}</span>
                          </span>
                          <div className="flex gap-2.5">
                            {product.colors.map((color, idx) => (
                              <button
                                key={color.name}
                                onClick={() => handleColorChange(product.id, idx)}
                                className={`w-6 h-6 rounded-full border transition-all ${
                                  activeColorIdx === idx
                                    ? "border-primary scale-110 shadow-sm"
                                    : "border-border/60 scale-100 hover:scale-105"
                                }`}
                                style={{ backgroundColor: color.hex }}
                                title={isRtl ? color.nameAr : color.name}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Selectors: Storage pills */}
                        <div className="mb-4">
                          <span className="text-xs text-slate-500 font-semibold block mb-2">
                            {t.prodStorageLabel}:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {product.storage.map((size) => (
                              <button
                                key={size}
                                onClick={() => handleStorageChange(product.id, size)}
                                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-all ${
                                  activeStorage === size
                                    ? "bg-slate-800 text-white border-slate-700"
                                    : "border-border/60 text-slate-400 hover:text-foreground"
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* CTA Booking Dialog */}
                      <div className="mt-4 pt-4 border-t border-border/10 flex items-center justify-between gap-4">
                        <Dialog
                          onOpenChange={(open) => {
                            if (open) {
                              setActiveBookingProduct(product);
                              setBookingSuccess(null);
                            }
                          }}
                        >
                          <DialogTrigger
                            render={
                              <Button className="w-full rounded-xl py-5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/5 hover:opacity-90 font-semibold flex items-center justify-center gap-2 group/btn">
                                <ShoppingBag className="w-4 h-4" />
                                <span>{t.prodBookBtn}</span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5 transition-transform" />
                              </Button>
                            }
                          />

                          {/* Booking Form Sheet */}
                          <DialogContent className="sm:max-w-[480px] bg-slate-950 border border-slate-900 rounded-3xl p-6 text-white max-h-[90vh] overflow-y-auto">
                            {bookingSuccess ? (
                              <div className="flex flex-col items-center justify-center py-8 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5">
                                  <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{t.prodFormSuccessTitle}</h3>
                                <p className="text-slate-400 text-sm max-w-sm mb-6">
                                  {t.prodFormSuccessDesc.replace("{code}", bookingSuccess)}
                                </p>
                                <Button
                                  onClick={() => {
                                    setBookingSuccess(null);
                                    setActiveBookingProduct(null);
                                  }}
                                  className="rounded-xl px-8"
                                >
                                  {t.prodFormClose}
                                </Button>
                              </div>
                            ) : (
                              <>
                                <DialogHeader>
                                  <DialogTitle className="font-heading font-bold text-2xl text-left rtl:text-right">
                                    {t.prodBookTitle}
                                  </DialogTitle>
                                  <DialogDescription className="text-left rtl:text-right text-slate-400">
                                    {t.prodBookDesc}
                                  </DialogDescription>
                                </DialogHeader>

                                {/* Product Summary Card */}
                                <div className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 my-4 text-left rtl:text-right">
                                  <img
                                    src={product.images[activeColorIdx % product.images.length] || product.images[0]}
                                    alt={prodName}
                                    className="w-16 h-16 object-contain shrink-0"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <h4 className="font-semibold text-white truncate">{prodName}</h4>
                                    <p className="text-xs text-slate-400 truncate">
                                      {activeStorage} | {activeColorName}
                                    </p>
                                    <p className="text-sm font-bold text-secondary-color mt-1">
                                      ${finalPrice.toFixed(0)}
                                    </p>
                                  </div>
                                </div>

                                <form onSubmit={handleSubmit(onBookingSubmit)} className="space-y-4 text-left rtl:text-right">
                                  {/* Full Name */}
                                  <div>
                                    <label className="text-xs font-semibold text-slate-400 block mb-1">
                                      {t.prodFormName}
                                    </label>
                                    <Input
                                      placeholder={t.prodFormNamePl}
                                      {...register("fullName")}
                                      className="rounded-xl bg-slate-900 border-slate-800 text-white placeholder-slate-650 focus:border-blue-500/50"
                                    />
                                    {errors.fullName && (
                                      <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>
                                    )}
                                  </div>

                                  {/* Phone Number */}
                                  <div>
                                    <label className="text-xs font-semibold text-slate-400 block mb-1">
                                      {t.prodFormPhone}
                                    </label>
                                    <Input
                                      type="tel"
                                      placeholder={t.prodFormPhonePl}
                                      {...register("phone")}
                                      className="rounded-xl bg-slate-900 border-slate-800 text-white placeholder-slate-650 focus:border-blue-500/50"
                                    />
                                    {errors.phone && (
                                      <p className="text-xs text-rose-500 mt-1">{errors.phone.message}</p>
                                    )}
                                  </div>

                                  {/* Pick Up Branch */}
                                  <div>
                                    <label className="text-xs font-semibold text-slate-400 block mb-1">
                                      {t.prodFormBranch}
                                    </label>
                                    <Select
                                      onValueChange={(val) => typeof val === "string" && setValue("branchId", val, { shouldValidate: true })}
                                    >
                                      <SelectTrigger className="rounded-xl bg-slate-900 border-slate-800 text-white focus:border-blue-500/50">
                                        <SelectValue placeholder={t.prodFormBranchPl} />
                                      </SelectTrigger>
                                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                                        {mockBranches.map((b) => (
                                          <SelectItem key={b.id} value={b.id}>
                                            {isRtl && b.nameAr ? b.nameAr : b.name} ({isRtl && b.cityAr ? b.cityAr : b.city})
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                    {errors.branchId && (
                                      <p className="text-xs text-rose-500 mt-1">{errors.branchId.message}</p>
                                    )}
                                  </div>

                                  {/* Notes */}
                                  <div>
                                    <label className="text-xs font-semibold text-slate-400 block mb-1">
                                      {t.prodFormNotes}
                                    </label>
                                    <Textarea
                                      placeholder={t.prodFormNotesPl}
                                      {...register("notes")}
                                      className="rounded-xl bg-slate-900 border-slate-800 text-white placeholder-slate-650 focus:border-blue-500/50 min-h-[80px]"
                                    />
                                  </div>

                                  {/* Submit button */}
                                  <Button
                                    type="submit"
                                    disabled={bookingLoading}
                                    className="w-full rounded-xl py-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 hover:opacity-90 font-bold flex items-center justify-center gap-2 mt-6"
                                  >
                                    {bookingLoading ? (
                                      <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Saving in CRM...</span>
                                      </>
                                    ) : (
                                      <span>{t.prodFormSubmit}</span>
                                    )}
                                  </Button>
                                </form>
                              </>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
