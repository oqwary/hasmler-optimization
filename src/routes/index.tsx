"use client";

import React, { useState } from "react";
import { Cpu, Download, Menu, X, Zap } from "lucide-react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090b0c] font-[Manrope,sans-serif] text-[#e9ecea] selection:bg-[#b7ff3c] selection:text-[#090b0c]">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@500;600&display=swap&subset=cyrillic"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex h-[68px] max-w-[1520px] items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0d1011]/90 px-4 backdrop-blur-xl sm:px-5">
          <a href="#top" className="flex items-center gap-3" aria-label="На главную">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#b7ff3c] text-[#090b0c]">
              <Cpu size={20} strokeWidth={2.2} />
            </span>
            <span className="font-[Space_Grotesk] text-[15px] font-semibold tracking-[-0.02em]">
              HASMLER<span className="text-[#b7ff3c]">/OPT</span>
            </span>
          </a>

          <a
            href="/Hasmler_Optimization.exe"
            download
            className="hidden h-11 items-center gap-2 rounded-xl bg-[#f4f6f4] px-4 text-sm font-bold text-[#0a0c0d] transition hover:bg-[#b7ff3c] disabled:opacity-60 sm:flex"
          >
            <Download size={17} />
            Скачать
          </a>

          <button
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 sm:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Меню"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </header>

      <section id="top" className="relative mx-auto min-h-[760px] max-w-[1520px] px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-10">
        <div className="hero-grid absolute inset-x-5 bottom-0 top-24 -z-0 sm:inset-x-8 lg:inset-x-10" />

        <div className="relative z-10 grid items-end gap-12 lg:min-h-[610px] lg:grid-cols-[1.12fr_.88fr]">
          <div className="pb-2">
            <div className="mb-8 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7ff3c] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b7ff3c]" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#a9b0ac]">
                Оптимизация без компромиссов
              </span>
            </div>

            <h1 className="max-w-[820px] font-[Space_Grotesk] text-[clamp(3.7rem,8vw,7.8rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-[#f2f4f2]">
              Твой ПК.
              <br />
              <span className="text-[#b7ff3c]">Максимум.</span>
            </h1>

            <div className="mt-9 flex max-w-[660px] flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-[460px] text-base leading-7 text-[#9fa7a2] sm:text-lg">
                Настройка системы, разгон и охлаждение для максимальной скорости,
                стабильности и нижних температур.
              </p>
            </div>
          </div>

          <div className="relative lg:pb-8">
            <div className="absolute -inset-10 rounded-full bg-[#b7ff3c]/[0.035] blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#101412]/95 p-5 sm:p-7">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#7f8883]">System status</p>
                  <p className="mt-2 text-lg font-semibold">Performance mode</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#b7ff3c] text-[#090b0c]">
                  <Zap size={20} fill="currentColor" />
                </span>
              </div>

              <div className="space-y-6">
                {[
                  ["CPU load", "92%", 92],
                  ["GPU load", "88%", 88],
                  ["Temperature", "61°C", 61],
                ].map(([label, value, width]) => (
                  <div key={String(label)}>
                    <div className="mb-2.5 flex items-center justify-between text-sm">
                      <span className="text-[#8f9993]">{label}</span>
                      <span className="font-[Space_Grotesk] font-semibold">{value}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full bg-[#b7ff3c]"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-5">
                {[
                  ["+38%", "FPS"],
                  ["−22°", "Temp"],
                  ["1200+", "PC"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="font-[Space_Grotesk] text-xl font-semibold text-[#f4f6f4] sm:text-2xl">
                      {value}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#7f8883]">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #090b0c; }
        .nav-link {
          position: relative;
          color: #9fa7a2;
          font-size: 14px;
          transition: color 180ms ease;
        }
        .nav-link:hover { color: #b7ff3c; }
        .hero-grid {
          opacity: .38;
          background-image:
            linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 70%, transparent 100%);
        }
        @media (max-width: 640px) {
          .hero-grid { background-size: 44px 44px; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </main>
  );
}
