"use client";

import React, { useState, useEffect } from "react";
import QuoteBuilder from "@/components/QuoteBuilder";

interface FXData {
  rateCLPPerUSD: number;
  date: string;
  source: string;
  isFallback?: boolean;
}

const FALLBACK_RATE = 900;
const FX_CACHE_KEY = "fx-rate-cache";

export default function Home() {
  const [currency, setCurrency] = useState<"CLP" | "USD">("CLP");
  const [fx, setFx] = useState<FXData>({
    rateCLPPerUSD: FALLBACK_RATE,
    date: new Date().toISOString(),
    source: "default",
    isFallback: true,
  });

  useEffect(() => {
    // 1. Try to load from localStorage first (immediate)
    const cached = localStorage.getItem(FX_CACHE_KEY);
    if (cached) {
      try {
        setFx(JSON.parse(cached));
      } catch (e) {
        console.error("Error parsing cached FX", e);
      }
    }

    // 2. Fetch fresh data
    const fetchFX = async () => {
      try {
        const res = await fetch("/api/fx");
        if (!res.ok) throw new Error("API fail");
        const data = await res.json();

        const freshFx = {
          rateCLPPerUSD: data.rateCLPPerUSD,
          date: data.date,
          source: data.source,
          isFallback: false,
        };

        setFx(freshFx);
        localStorage.setItem(FX_CACHE_KEY, JSON.stringify(freshFx));
      } catch (error) {
        console.error("Failed to fetch fresh FX, using cache/fallback", error);
      }
    };

    fetchFX();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 flex flex-col">
      <header className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 py-6 px-4 mb-8">
        <div className="container mx-auto max-w-6xl flex justify-between items-center">
          <h1 className="text-2xl font-black bg-gradient-to-r from-slate-900 to-blue-900 dark:from-white dark:to-blue-400 bg-clip-text text-transparent">
            Cotizador de Servicios
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setCurrency("CLP")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${currency === "CLP"
                  ? "bg-white dark:bg-slate-900 text-blue-600 shadow-sm"
                  : "text-slate-400 hover:text-slate-600"
                  }`}
              >
                CLP
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${currency === "USD"
                  ? "bg-white dark:bg-slate-900 text-blue-600 shadow-sm"
                  : "text-slate-400 hover:text-slate-600"
                  }`}
              >
                USD
              </button>
            </div>

          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-6xl px-4 py-4 flex-grow">
        <QuoteBuilder currency={currency} fxData={fx} />
      </div>

      <footer className="py-12 border-t border-slate-100 dark:border-zinc-800 mt-12 bg-white/50 dark:bg-zinc-900/50">
        <div className="container mx-auto text-center space-y-2">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} noweblabs.
          </p>
          <p className="text-slate-400 text-[11px] uppercase tracking-[0.2em] font-bold">
            desarrollado por <span className="text-blue-500/80">noweb labs</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
