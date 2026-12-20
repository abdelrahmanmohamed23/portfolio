"use client";

import { Search, X } from "lucide-react";

export default function TechnologiesSearch({ setSearch, search }) {
  return (
    <div className="relative flex-1 max-w-xl">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
      />
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        placeholder="Search technologies..."
        className="w-full h-13 pl-12 pr-12 rounded-xl bg-[#0D0E12] border border-white/10 outline-none focus:border-primary transition-colors"
      />

      {search && (
        <button
          onClick={() => {
            setSearch("");
          }}
          aria-label="Clear search"
          className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
