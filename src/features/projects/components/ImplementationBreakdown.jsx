"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";

export default function ImplementationBreakdown({ implementationTabs }) {
  const [activeTab, setActiveTab] = useState(implementationTabs[0].id);
  return (
    <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-5 sm:p-6 mb-10">
      <div className="flex flex-col flex-wrap sm:flex-row sm:items-center sm:justify-between gap-6 pb-4 mb-6 border-b border-slate-800/60">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-100">
          Implementation Breakdown
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          {implementationTabs.map(({ id, label }) => (
            <button
              onClick={() => {
                setActiveTab(id);
              }}
              key={id}
              type="button"
              className={twMerge(
                "px-3.5 py-2 cursor-pointer rounded-md bg-white/[0.04] text-slate-300 text-xs font-semibold transition",
                id === activeTab && "bg-(image:--gradient-button-primary) text-[#04070D]",
              )}
            >
              {label}
            </button>
          ))}
          {/* <button
            type="button"
            className="px-3.5 py-2 rounded-md bg-primary text-[#04070D] text-xs font-semibold transition"
          >
            Routing &amp; State
          </button>
          <button
            type="button"
            className="px-3.5 py-2 rounded-md bg-white/[0.04] border border-slate-800/80 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-medium transition"
          >
            UI Hierarchy
          </button>
          <button
            type="button"
            className="px-3.5 py-2 rounded-md bg-white/[0.04] border border-slate-800/80 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-medium transition"
          >
            Accessibility
          </button> */}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {implementationTabs
          .find(({ id }) => id === activeTab)
          .steps.map(({ badge, title, description }) => (
            <div key={badge}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mb-1.5">
                {badge}
              </p>
              <h3 className="text-sm font-semibold text-slate-100 mb-2">
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        {/* <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mb-1.5">
            01 · HISTORY API
          </p>
          <h3 className="text-sm font-semibold text-slate-100 mb-2">
            Zero-Reload Navigation
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Centralized route table maps clean URLs like /technology and
            /science to async view renderers.
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mb-1.5">
            02 · VIEW CACHING
          </p>
          <h3 className="text-sm font-semibold text-slate-100 mb-2">
            Instant Back/Forward
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Visited category feeds are cached in memory to eliminate redundant
            network requests on popstate.
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mb-1.5">
            03 · VITE BUNDLING
          </p>
          <h3 className="text-sm font-semibold text-slate-100 mb-2">
            Code Splitting
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Dynamic ES imports split article templates from the initial shell
            for a sub-second first paint.
          </p>
        </div> */}
      </div>
    </div>
  );
}
