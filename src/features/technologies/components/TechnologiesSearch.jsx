"use client";
import useMergedParams from "@/hooks/useMergedParams";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
export default function TechnologiesSearch() {
  const params = useSearchParams();
  const search = params.get("q") || "";
  const router = useRouter();
  const getMergedParams = useMergedParams();

  return (
    <div className="relative flex-1 max-w-xl">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
      />
      <input
        value={search}
        onChange={(e) => {
          const value = e.target.value;

          const newParams = getMergedParams();
          if (value === "") {
            newParams.delete("q");
          } else {
            newParams.set("q", value);
          }

          router.replace(`/technologies/?${newParams}`, { scroll: false });
        }}
        placeholder="Search technologies..."
        className="w-full h-13 pl-12 pr-12 rounded-xl bg-[#0D0E12] border border-white/10 outline-none focus:border-primary transition-colors"
      />

      {search && (
        <button
          onClick={() => {
            const newParams = getMergedParams();
            newParams.delete("q");
            router.replace(`/technologies/?${newParams}`, { scroll: false });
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
