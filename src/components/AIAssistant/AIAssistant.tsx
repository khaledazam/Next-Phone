"use client";

import React, { useState, useRef, useEffect } from "react";
import { crmApi, AIChatResponse } from "@/services/api";
import { Product } from "@/data/mockData";
import { useTranslation } from "@/app/providers";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Bot, User, Send, Sparkles, Loader2, RefreshCw, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedProducts?: Product[];
}

export function AIAssistant() {
  const { language, t, isRtl } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Sync welcome message on language change
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: t.aiWelcomeMsg,
      },
    ]);
  }, [language, t.aiWelcomeMsg]);

  const sampleQuestions = [
    t.aiSampleQ1,
    t.aiSampleQ2,
    t.aiSampleQ3,
    t.aiSampleQ4,
  ];

  // Auto scroll to bottom of thread
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      // Map history format
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await crmApi.sendAIChat({ message: text, history });

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: res.message,
        suggestedProducts: res.suggestedProducts,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: "assistant",
          content: t.aiErrorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: t.aiWelcomeMsg,
      },
    ]);
  };

  return (
    <section className="bg-slate-950 py-24 text-slate-100 border-b border-border/20 relative" id="ai-assistant">
      {/* Decorative Blur */}
      <div className="absolute top-[20%] left-[50%] translate-x-[-50%] w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.aiBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            {t.aiTitle}
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base max-w-xl mx-auto">
            {t.aiDesc}
          </p>
        </div>

        {/* Chat UI Frame */}
        <div className="rounded-3xl border border-slate-900 bg-slate-900/10 dark:bg-slate-950/40 backdrop-blur-md overflow-hidden shadow-2xl flex flex-col min-h-[550px] max-h-[650px]">
          
          {/* Chat Header */}
          <div className="p-4 bg-slate-900/50 border-b border-slate-900 flex justify-between items-center rtl:flex-row-reverse">
            <div className="flex items-center gap-2.5 rtl:flex-row-reverse">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div className="text-left rtl:text-right">
                <h4 className="font-heading font-bold text-sm text-white">{t.aiHeaderName}</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1 rtl:flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>{t.aiOnlineStatus}</span>
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleClearChat}
              className="rounded-full w-8 h-8 hover:bg-slate-800 text-slate-400 hover:text-white"
              title={t.aiResetChat}
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-6 overflow-y-auto no-scrollbar space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isBot = msg.role === "assistant";
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id}
                    className={`flex items-start gap-3 ${!isBot ? "flex-row-reverse" : "rtl:flex-row-reverse"}`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                        isBot
                          ? "bg-slate-900 border-slate-800 text-blue-400"
                          : "bg-primary border-primary text-white"
                      }`}
                    >
                      {isBot ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                    </div>

                    {/* Text Bubble & Recommendations */}
                    <div className="flex flex-col gap-3 max-w-[80%]">
                      {/* Text */}
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm text-left rtl:text-right leading-relaxed ${
                          isBot
                            ? "bg-slate-900/60 border border-slate-850 text-slate-300"
                            : "bg-primary text-white"
                        }`}
                      >
                        {msg.content}
                      </div>

                      {/* Embed Products if available */}
                      {isBot && msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                          {msg.suggestedProducts.map((p) => {
                            const finalPrice = p.price * (1 - p.discount / 100);
                            const name = isRtl && p.nameAr ? p.nameAr : p.name;
                            const processor = isRtl && p.processorAr ? p.processorAr : p.processor;
                            return (
                              <div
                                key={p.id}
                                className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3 text-left rtl:text-right hover:border-blue-500/20 transition-colors"
                              >
                                <img
                                  src={p.images[0]}
                                  alt={name}
                                  className="w-12 h-12 object-contain bg-slate-950/60 rounded-lg p-1 shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <h5 className="text-xs font-bold text-white truncate">{name}</h5>
                                  <p className="text-[10px] text-slate-500 truncate">{processor}</p>
                                  <p className="text-xs font-bold text-secondary-color mt-0.5">
                                    ${finalPrice.toFixed(0)}
                                  </p>
                                </div>
                                <a
                                  href="#products"
                                  className={cn(
                                    buttonVariants({ size: "icon" }),
                                    "w-7 h-7 rounded-lg shrink-0 flex items-center justify-center bg-primary hover:bg-primary/80"
                                  )}
                                >
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Bot typing bubble */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start gap-3 rtl:flex-row-reverse"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Bot className="w-4.5 h-4.5" />
                  </div>
                  <div className="rounded-2xl px-4 py-3 bg-slate-900/60 border border-slate-850 text-slate-400 text-sm flex items-center gap-2">
                    <Loader2 className="w-4.5 h-4.5 animate-spin" />
                    <span>{t.aiLoaderText}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={threadEndRef} />
          </div>

          {/* Quick Questions Pills */}
          <div className="px-6 py-3 border-t border-slate-900 flex gap-2 overflow-x-auto no-scrollbar bg-slate-900/10">
            {sampleQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                className="px-3.5 py-1.5 rounded-full border border-slate-800 bg-slate-950 text-xs text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 shrink-0 transition-all font-medium"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <div className="p-4 bg-slate-900/30 border-t border-slate-900 flex gap-2">
            <Input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputVal)}
              placeholder={t.aiInputPl}
              className="rounded-xl bg-slate-950 border-slate-850 text-white placeholder-slate-600 focus:border-blue-500/50 py-5"
            />
            <Button
              onClick={() => handleSendMessage(inputVal)}
              disabled={loading || !inputVal.trim()}
              className="rounded-xl px-5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:opacity-90 transition-opacity"
            >
              <Send className="w-4.5 h-4.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
