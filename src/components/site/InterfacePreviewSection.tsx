"use client";

import { useState } from "react";
import { interfacePreview } from "@/content/home";

export default function InterfacePreviewSection() {
  const [activeId, setActiveId] = useState(interfacePreview.tabs[0].id);
  const active =
    interfacePreview.tabs.find((tab) => tab.id === activeId) ?? interfacePreview.tabs[0];

  return (
    <section className="system-section py-20 md:py-32">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker">{interfacePreview.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-3xl">
          {interfacePreview.headline}
        </h2>

        <div className="mt-12 grid gap-2 rounded-[8px] border border-[#151514]/12 bg-[#151514]/10 p-px sm:grid-cols-3 lg:grid-cols-6">
          {interfacePreview.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              aria-pressed={tab.id === activeId}
              className={`min-h-11 rounded-[7px] px-4 py-2.5 text-sm font-semibold transition-colors ${tab.id === activeId
                  ? "bg-[#151514] text-[#f6f1e5]"
                  : "bg-[#f8f5ed] text-[#68655d] hover:bg-[#fffef8] hover:text-[#151514]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="system-panel mt-8 overflow-hidden">
          <div
            key={active.id}
            className="panel-swap grid border-b border-[#151514]/10 bg-[#fffef8]/48 md:grid-cols-[0.72fr_1.28fr]"
          >
            <div className="border-b border-[#151514]/10 p-6 md:border-b-0 md:border-r md:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b6f2f]">
                active module
              </p>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#151514]">
                {active.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#68655d]">{active.description}</p>
            </div>

            <div className="grid content-start">
              {active.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-3 border-b border-[#151514]/10 px-6 py-5 last:border-b-0 sm:grid-cols-[10rem_1fr] md:px-8"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#8b6f2f]">
                    {row.label}
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-[#151514]/86">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-px bg-[#151514]/10 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#151514]/48 sm:grid-cols-6">
            {interfacePreview.tabs.map((tab) => (
              <span
                key={tab.id}
                className={`bg-[#f8f5ed]/90 px-3 py-3 ${tab.id === activeId ? "text-[#151514]" : ""
                  }`}
              >
                {tab.id === activeId ? "online" : "ready"}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
