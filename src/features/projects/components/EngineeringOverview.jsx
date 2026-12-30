import SectionHeading from "@/components/SectionHeading";

export default function EngineeringOverview() {
  return (
    <div className="mb-10 flex flex-col gap-6">
      {/* <p className="text-xs font-bold tracking-wider text-cyan-400 uppercase mb-2">
        CORE ENGINEERING
      </p>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100 mb-6">
        System Architecture
      </h2> */}
<SectionHeading eyebrow={"CORE ENGINEERING"} title={"System Architecture"}/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-5 sm:p-6 flex flex-col justify-start">
          <div className="flex items-start gap-3.5 mb-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-[#00d2ff] shrink-0">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 leading-snug">
                Seamless Browser History
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mt-0.5">
                CUSTOM ROUTER · HISTORY API
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Intercepts internal links and syncs URL state with pushState and
            popstate listeners, delivering zero-reload transitions with full
            back/forward navigation.
          </p>
        </div>

        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-5 sm:p-6 flex flex-col justify-start">
          <div className="flex items-start gap-3.5 mb-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-[#00d2ff] shrink-0">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 leading-snug">
                SEO-First SPA Structure
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mt-0.5">
                SEMANTIC DOM · DYNAMIC META
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Updates document titles, canonical links, and Open Graph metadata on
            every route change while structuring stories with semantic article
            and time elements.
          </p>
        </div>

        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-5 sm:p-6 flex flex-col justify-start">
          <div className="flex items-start gap-3.5 mb-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-[#00d2ff] shrink-0">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 leading-snug">
                WCAG AA Accessibility
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mt-0.5">
                KEYBOARD NAV · ARIA LIVE
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Manages focus restoration after route transitions, announces
            breaking news updates via ARIA live regions, and enforces
            high-contrast editorial legibility.
          </p>
        </div>

        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-5 sm:p-6 flex flex-col justify-start">
          <div className="flex items-start gap-3.5 mb-4">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#00d2ff]/10 border border-[#00d2ff]/20 text-[#00d2ff] shrink-0">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 10h16M4 14h10M4 18h7"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 leading-snug">
                Editorial Visual Hierarchy
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#00d2ff] mt-0.5">
                HICK&apos;S LAW · SCANNABLE GRID
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Separates the lead story, Trending Now rail, and Latest News feed
            into distinct visual zones so readers scan headlines in seconds
            without cognitive overload.
          </p>
        </div>
      </div>
    </div>
  );
}
