"use client";
import useMergedParams from "@/hooks/useMergedParams";
import Link from "next/link";

export default function TechnologiesFilters({ categories, activeCategory }) {
  const getMergedParams = useMergedParams();
  return (
    <div className="flex gap-2 flex-wrap">
      {categories.map((category) => {
        const active = activeCategory === category;
        const newParams = getMergedParams();
        newParams.set("category", category);
        return (
          <Link
            scroll={false}
            key={category}
            href={`/technologies?${newParams}`}
            aria-pressed={active}
            className={`
              px-5 py-2.5 rounded-lg border text-sm font-medium
              transition-all duration-200
              ${
                active
                  ? "bg-primary/10 border-primary text-primary shadow-[0_0_12px_rgba(0,210,255,.12)]"
                  : "bg-[#0D0E12] border-white/10 text-text-secondary hover:border-primary/50 hover:text-white"
              }
            `}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Link>
        );
      })}
    </div>
  );
}
