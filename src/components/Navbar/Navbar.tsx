"use client";

import React, { useState } from "react";
import { useTheme, useTranslation } from "@/app/providers";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sun, Moon, Menu, X, Smartphone, MessageSquare } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { language, t, toggleLanguage } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Scroll detection to hide/show navbar and toggle glass style
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true); // Hide when scrolling down
    } else {
      setHidden(false); // Show when scrolling up
    }

    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { name: t.navProducts, href: "#products" },
    { name: t.navOffers, href: "#offers" },
    { name: t.navCompare, href: "#compare" },
    { name: t.navInstallments, href: "#installments" },
    { name: t.navAIAssistant, href: "#ai-assistant" },
    { name: t.navBranches, href: "#branches" },
    { name: t.navFAQ, href: "#faq" },
  ];

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 glassmorphism border-b border-border/40"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent group-hover:opacity-85 transition-opacity">
              CYAN<span className="text-secondary-color">MOBILE</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-foreground/80 hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              className="text-xs font-bold px-3.5 h-9 rounded-full hover:bg-muted font-heading"
            >
              {language === "en" ? "العربية" : "English"}
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full w-9 h-9 hover:bg-muted"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-amber-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </Button>

            {/* WhatsApp Contact */}
            <a
              href="https://wa.me/201000000001"
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "rounded-full border-border/80 hover:bg-secondary-color hover:text-white hover:border-secondary-color flex items-center gap-2 group transition-all duration-300 cursor-pointer text-xs font-semibold"
              )}
            >
              <MessageSquare className="w-4 h-4 text-emerald-500 group-hover:text-white" />
              <span>{t.navWhatsApp}</span>
            </a>

            {/* CTA */}
            <a
              href="#products"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 shadow-md shadow-blue-500/10 text-white font-semibold cursor-pointer text-xs"
              )}
            >
              {t.navBook}
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Mobile Language Switcher */}
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              className="text-xs font-bold px-2.5 h-8 rounded-full hover:bg-muted font-heading"
            >
              {language === "en" ? "العربية" : "English"}
            </Button>

            {/* Mobile Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full w-8 h-8"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </Button>

            {/* Toggle Hamburger */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md w-8 h-8"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Slide-over Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden pt-20 px-6 pb-8 bg-background/95 backdrop-blur-xl flex flex-col justify-between"
          >
            <div className="flex flex-col gap-5 mt-8 text-left">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-xl font-bold hover:text-primary transition-colors py-2 border-b border-border/20"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <a
                href="https://wa.me/201000000001"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full rounded-xl py-6 flex items-center justify-center gap-2 cursor-pointer font-bold"
                )}
              >
                <MessageSquare className="w-5 h-5 text-emerald-500" />
                <span>{t.navWhatsApp}</span>
              </a>
              <a
                href="#products"
                onClick={() => setIsOpen(false)}
                className={cn(
                  buttonVariants(),
                  "w-full rounded-xl py-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center cursor-pointer"
                )}
              >
                {t.navBook}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
