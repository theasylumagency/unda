"use client";

import { useState } from "react";
import { interfacePreview } from "@/content/home";

export default function InterfacePreviewSection() {
  const [activeId, setActiveId] = useState(interfacePreview.tabs[0].id);
  const active =
    interfacePreview.tabs.find((tab) => tab.id === activeId) ?? interfacePreview.tabs[0];

  return (
    <section className="relative overflow-hidden border-b border-surface-border py-20 md:py-32">
      {/* Background ambient glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-accent-glow/5 blur-[120px] pointer-events-none" />

      <div className="reveal mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {interfacePreview.eyebrow}
        </span>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          {interfacePreview.headline}
        </h2>

        <div className="mt-12 flex flex-wrap gap-3">
          {interfacePreview.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              aria-pressed={tab.id === activeId}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                tab.id === activeId
                  ? "border-accent bg-accent text-white shadow-md shadow-accent/20"
                  : "border-surface-border bg-surface text-muted hover:border-accent/30 hover:text-ink hover:bg-black/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-3xl p-2 glass-panel shadow-xl shadow-black/5 relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-surface-border to-transparent" />
          
          <div className="rounded-2xl border border-surface-border bg-paper/80 backdrop-blur-md p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-sm">
                <h3 className="font-display text-2xl font-semibold text-ink">{active.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{active.description}</p>
              </div>
              <div className="flex-1 md:max-w-md">
                <div className="flex flex-col gap-3">
                  {active.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 rounded-xl border border-surface-border bg-surface/50 px-5 py-4 transition-colors hover:bg-black/5"
                    >
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                        {row.label}
                      </span>
                      <span className="text-right text-sm font-medium text-ink/90">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
