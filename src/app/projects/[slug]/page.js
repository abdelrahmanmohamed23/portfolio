import { PrimaryButton } from "@/components/Button";
import { OutlineButton } from "@/components/Button";
import { ArrowUpRight, Check, CircleAlert, CircleCheck } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import projects from "@/data/projects.json";
import MetricsSection from "@/features/projects/components/MetricsSection";
import technologiesMap from "@/features/technologies/data/technologiesMap";
import Link from "next/link";
import EngineeringOverview from "@/features/projects/components/EngineeringOverview";
import ImplementationBreakdown from "@/features/projects/components/ImplementationBreakdown";
async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  const implementationTabs = [
    {
      id: "routing",
      label: "Routing & State",
      steps: [
        {
          badge: "01 · HISTORY API",
          title: "Zero-Reload Navigation",
          description:
            "Centralized route table maps clean URLs like /technology and /science to async view renderers.",
        },
        {
          badge: "02 · VIEW CACHING",
          title: "Instant Back/Forward",
          description:
            "Visited category feeds are cached in memory to eliminate redundant network requests on popstate.",
        },
        {
          badge: "03 · VITE BUNDLING",
          title: "Code Splitting",
          description:
            "Dynamic ES imports split article templates from the initial shell for a sub-second first paint.",
        },
      ],
    },
    {
      id: "dom",
      label: "DOM & Rendering",
      steps: [
        {
          badge: "01 · MODULAR ARCHITECTURE",
          title: "Component-Like Functions",
          description:
            "Encapsulated vanilla JS modules generate reusable DOM nodes with isolated event listeners.",
        },
        {
          badge: "02 · BATCHED UPDATES",
          title: "DocumentFragment Rendering",
          description:
            "Injects article cards via DocumentFragment to minimize browser reflows and maintain 60fps scrolling.",
        },
        {
          badge: "03 · EVENT DELEGATION",
          title: "Single Listener Pattern",
          description:
            "Attaches a single root event listener for card clicks and filters, reducing memory overhead.",
        },
      ],
    },
    {
      id: "a11y",
      label: "A11y & Performance",
      steps: [
        {
          badge: "01 · FOCUS MANAGEMENT",
          title: "Programmatic Focus Traps",
          description:
            "Automatically shifts keyboard focus to the main heading upon route changes for screen readers.",
        },
        {
          badge: "02 · DYNAMIC METADATA",
          title: "SEO-Ready Head Injection",
          description:
            "Updates document title, meta descriptions, and OpenGraph tags dynamically per article route.",
        },
        {
          badge: "03 · ASSET OPTIMIZATION",
          title: "Native Lazy Loading",
          description:
            "Combines aspect-ratio CSS boxes with native lazy-loading to prevent Cumulative Layout Shift (CLS).",
        },
      ],
    },
  ];
  return (
    //     <section  className="flex justify-between">
    //         <div className="flex flex-col mt-12  gap-2">
    //              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#00d2ff]">
    //              Project
    //             </p>
    //       <h1
    //         className="
    //             text-[clamp(38px,12vw,100px)]
    //             min-[980px]:text-[64px]!
    //             font-bold
    //             leading-[1.05]
    //             tracking-[-0.045em]
    //           "
    //       >
    //         {project.title}
    //       </h1>
    //       <h2
    //         className="
    //             text-[clamp(26px,8vw,64px)]
    //             min-[980px]:text-5xl!
    //             font-semibold
    //             text-primary
    //             leading-[1.1]
    //             tracking-[-0.035em]
    //           "
    //       >
    //         Full Stack Developer
    //       </h2>
    //       <p className="text-text-secondary">
    //      {project.description}
    //       </p>
    //       <div className="flex flex-col w-full sm:w-auto sm:flex-row mt-10 gap-5">
    //         <PrimaryButton
    //         href={project.liveUrl}
    //           Icon={ArrowUpRight}
    //           className="px-8.5 justify-center"
    //           //   onClick={() => {
    //           //     isProgrammaticScrollRef.current = true;
    //           //     setActiveSection("projects-section");
    //           //     document.getElementById("projects-section").scrollIntoView({
    //           //       behavior: "smooth",
    //           //       block: "start",
    //           //     });
    //           //   }}
    //         >
    //           Live Demo
    //         </PrimaryButton>
    //         <Link href={project.githubUrl} className="cursor-pointer border border-white/10 rounded-lg font-semibold items-center flex gap-3 px-4 py-3">
    //           <FaGithub className="h-6 w-6"/>
    //            <span>Source Code</span>
    //         </Link>
    //         {/* <OutlineButton Icon={FaGithub} className="px-8 justify-center">
    //           <span>Source Code</span>
    //         </OutlineButton> */}
    //       </div>
    //       <p className="before:bg-status-available relative text-xs mt-13  before:content-[''] before:absolute before:-left-5 ml-5  before:top-1/2 before:-translate-y-1/2  before:h-3 before:w-3 before:bg-active before:rounded-full">
    //         Completed
    //       </p>
    //    </div>
    //       <img className="w-1/2 mt-6 -mr-6 self-start" src={project.projectImgUrl}/>
    //     </section>
    // <section
    //   className="relative overflow-x-clip py-10 lg:py-16"
    //   id="projects-section"
    // >

    /* <div className="mx-auto flex max-w-7xl flex-col-reverse items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-12">
      
        <div className="flex w-full flex-col lg:w-1/2">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#00d2ff] sm:text-sm">
            Project
          </p>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <h2 className="mt-2 text-xl font-semibold leading-[1.2] tracking-[-0.025em] text-primary sm:text-2xl lg:text-3xl">
            Full Stack Developer
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {project.description}
          </p>

        
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <PrimaryButton
              href={project.liveUrl}
              Icon={ArrowUpRight}
              className="w-full justify-center px-6 py-3 sm:w-auto"
            >
              Live Demo
            </PrimaryButton>

            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-white/10 px-5 py-3 font-semibold transition hover:border-white/25 hover:bg-white/5 sm:w-auto"
            >
              <FaGithub className="h-5 w-5 shrink-0" />
              <span>Source Code</span>
            </Link>
          </div>

         
          <div className="mt-8 flex items-center gap-2.5 text-xs font-medium text-text-secondary">
            <span
              className="h-2.5 w-2.5 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            <span>Completed</span>
          </div>
        </div>

      
        <div className="w-full lg:w-1/2 lg:-mr-6">
          <img
            src={project.projectImgUrl}
            alt={project.title}
            className="aspect-video w-full rounded-2xl border border-white/10 object-cover shadow-2xl"
          />
        </div>
      </div> */

    <main  id="projects-section" className="min-h-screen bg-[#04070D] text-white font-sans  scroll-m-22">
      <div className="max-w-6xl mx-auto  pt-10">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">
            ←
          </span>
          Back to Projects
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">
              Project
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Aurex News
            </h1>
            <p className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed">
              A fast, SEO-friendly, and accessible News Single Page Application
              built with Vanilla JavaScript, featuring seamless browser history
              management and custom client-side routing.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/[0.04] text-primary border border-white/[0.05]"
              >
                {technologiesMap.get(tech)?.name || tech}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch  gap-3 w-full lg:w-auto">
            <PrimaryButton
              href={project.liveUrl}
              Icon={ArrowUpRight}
              className="w-full sm:w-auto justify-center px-6 py-3"
            >
              Live Demo
            </PrimaryButton>

            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-white/10 px-5 py-3 font-semibold transition hover:border-white/25 hover:bg-white/5"
            >
              <FaGithub className="h-5 w-5 shrink-0" />
              <span>Source Code</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-5 sm:p-6 rounded-xl bg-[#0B111A]/80 border border-slate-800/80 mb-10">
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              ROLE
            </p>
            <p className="text-sm font-medium text-slate-200">
              Full Stack Developer
            </p>
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              ARCHITECTURE
            </p>
            <p className="text-sm font-medium text-slate-200">
              Custom Vanilla SPA
            </p>
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              BUILD TOOLING
            </p>
            <p className="text-sm font-medium text-slate-200">Vite Bundler</p>
          </div>
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              STATUS
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              <p className="text-sm font-medium text-slate-200">
                Production Live
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Preview / Case Study Container (مطابق للجزء السفلي في الصورة الثانية) */}
        <div className="rounded-xl bg-[#0B111A] border border-slate-800/80 overflow-hidden p-6">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-4 mb-6">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              AUREX NEWS
            </span>
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              CASE STUDY / 01
            </span>
          </div>

          {/* مكان محتوى المعاينة أو التفاصيل الإضافية */}
          <div className="relative aspect-video w-full rounded-lg bg-[#04070D] border border-slate-800/50 flex items-center justify-center text-slate-600 text-sm">
            <div className="absolute inset-0 rounded-lg bg-[#00d2ff] opacity-[0.06] blur-3xl scale-90 pointer-events-none" />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00d2ff]/10 via-[#00d2ff]/[0.03] to-[#00d2ff]/10 blur-2xl pointer-events-none" />
            {/* Project Preview / Detailed Content Area */}
            <img className="z-1" src={project.projectImgUrl} />
          </div>
        </div>
      </div>
      <MetricsSection />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-6">
          <div className="flex items-center gap-2.5 mb-3">
            {/* <span className="flex items-center justify-center w-4 h-4 rounded-full border border-amber-500/60 text-amber-400 text-[10px] font-bold shrink-0">
        !
      </span> */}
            <CircleAlert className="text-[#e89746]" />
            <h3 className="text-base font-semibold text-slate-100">
              The Challenge
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Traditional multi-page news portals force jarring full-page reloads
            between categories, while framework-heavy SPAs ship large JavaScript
            bundles that delay first paint and often break native browser
            history, deep linking, and search engine crawlability.
          </p>
        </div>

        <div className="rounded-xl bg-[#0B111A]/80 border border-slate-800/80 p-6">
          <div className="flex items-center gap-2.5 mb-3">
            {/* <span className="flex items-center justify-center w-4 h-4 rounded-full  border-2  text-cyan-400 text-[10px] font-bold shrink-0"> */}
            <CircleCheck className="text-primary" />
            {/* </span> */}
            <h3 className="text-base font-semibold text-slate-100">
              The Solution
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Aurex News pairs a lightweight custom History API router with
            Vite-bundled Vanilla JavaScript. Readers switch between Technology,
            Science, Environment, and Sports instantaneously while preserving
            clean URLs, dynamic meta tags, and keyboard-accessible landmarks.
          </p>
        </div>
      </div>
      <EngineeringOverview />
      <ImplementationBreakdown implementationTabs={implementationTabs} />
    </main>

    // </section>
  );
}
export default ProjectPage;
