"use client";

import React from "react";
import { twMerge } from "tailwind-merge";
import useInViewOnce from "../hooks/useInViewOnce";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  {
    value: "99",
    target: 99,
    title: "Lighthouse Performance",
    description: "Zero-bloat Vanilla JS execution.",
  },
  {
    value: "100",
    target: 100,
    title: "SEO & A11y",
    description: "Semantic HTML5 & WCAG AA contrast.",
  },
  {
    value: "0.7s",
    target: 7,
    isDecimal: true,
    suffix: "s",
    title: "First Contentful Paint",
    description: "Optimized Vite asset pipeline.",
  },
  {
    value: "0 KB",
    noAnimate: true,
    title: "Framework Overhead",
    description: "Pure modular ES6+ architecture.",
  },
];

export default function MetricsSection() {
  const [ref, inView] = useInViewOnce();
  return (
    <section id="projects-section" ref={ref} className="w-full bg-[#04070D] pt-12 text-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <SectionHeading eyebrow={"MEASURED OUTCOMES"} title={"Engineered for Speed &amp; Clarity"} />
        {/* <div className="mb-6">
          <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#00d2ff] mb-1.5">
            MEASURED OUTCOMES
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
            Engineered for Speed &amp; Clarity
          </h2>
        </div> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative rounded-lg bg-[#0B1019] border border-slate-800/80 p-6 flex flex-col justify-start transition-all duration-300 hover:border-[#00d2ff]/40 hover:bg-[#0D131F]"
            >
              <div className="absolute inset-0 rounded-lg bg-[#00d2ff] opacity-0 group-hover:opacity-[0.04] blur-xl transition-opacity duration-300 pointer-events-none" />

              <div
                style={{ "--target": stat.target }}
                className={twMerge(
                  "  relative z-10 text-4xl md:text-[42px] font-bold leading-none text-[#00d2ff] mb-4 tracking-tight",
                  stat.isDecimal && "decimal",
                  !stat.noAnimate && "counter",
                  inView && "animate",
                )}
              >
                {stat.noAnimate ? stat.value : stat.suffix}
              </div>

              <h3 className="relative z-10 text-sm font-semibold text-slate-100 mb-1.5">
                {stat.title}
              </h3>

              <p className="relative z-10 text-xs text-slate-400 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
