"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  Layers,
  X,
  ChevronDown,
} from "lucide-react";

import projects from "@/data/projects.json";
import Fuse from "fuse.js";
import ProjectCard from "./ProjectCard";
import technologiesData from "@/features/technologies/data/technologies";
import { twMerge } from "tailwind-merge";
import SearchableSelect from "@/components/SearchableSelect";
import EmptyState from "@/components/EmptyState";
import sortByPublishedAt from "../utils/sortByPublishedAt";

export default function ProjectsPage({ searchParams }) {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  // const searchParams = useSearchParams();

  const [selectedTech, setSelectedTech] = useState(
    searchParams["technology"] || undefined,
  );
  const [sortOrder, setSortOrder] = useState(searchParams["sort"] || undefined);

  // Get all available technologies
  const technologies = [
    ...new Set(projects.flatMap((project) => project.technologies || [])),
  ].sort();

  // Update URL query parameters
  function updateQueryParams(key, value) {
    const url = new URL(window.location.href);

    if (!value || value === "all" || value === "default") {
      // params.delete(key);
      url.searchParams.delete(key);
    } else {
      // params.set(key, value);
      url.searchParams.set(key, value);
    }
    window.history.replaceState(null, "", url.toString());
    // const queryString = params.toString();

    // router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
    //   scroll: false,
    // });
  }
  const fuse = new Fuse(projects, {
    keys: Object.keys(projects[0]),
    threshold: 0.3,
    ignoreLocation: true,
  });
  const searchedProjects = fuse.search(search).map((res) => res.item);

  let filteredProjects = searchedProjects.filter((project) => {
    const matchesTechnology =
      !selectedTech || project.technologies?.includes(selectedTech);

    return matchesTechnology;
  });

  if (sortOrder === "name-asc") {
    filteredProjects = [...filteredProjects].sort((a, b) =>
      a.title.localeCompare(b.title),
    );
  } else if (sortOrder === "name-desc") {
    filteredProjects = [...filteredProjects].sort((a, b) =>
      b.title.localeCompare(a.title),
    );
  } else if (sortOrder === "oldest") {
    filteredProjects = sortByPublishedAt(filteredProjects, "oldest");
  } else if (sortOrder === "newest") {
    filteredProjects = sortByPublishedAt(filteredProjects, "newest");
  }

  const hasActiveFilters = selectedTech !== undefined;

  function clearFilters() {
    // setSearch("");
    // router.replace(pathname, { scroll: false });
    setSelectedTech(undefined)
    updateQueryParams("technology");
  }

  return (
    <section
      id="projects-section"
      className="min-h-screen w-full pt-16 sm:pt-20 scroll-m-22"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Page Header */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#00d2ff]">
            My Work
          </p>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            All Projects
          </h1>

          <p className="max-w-2xl text-base leading-7 text-[#c9cbd5] sm:text-lg">
            A collection of projects I have worked on, showcasing my skills,
            experience, and passion for building digital experiences.
          </p>
        </div>

        <div className="mb-10 space-y-5">
          <div className="relative w-full">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777b89]"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              className="h-14 w-full rounded-xl border border-white/10 bg-[#0D0E12] pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-[#777b89] focus:border-[#00d2ff]/60"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777b89] transition hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-sm text-[#c9cbd5]">
                <SlidersHorizontal size={17} />
                <span>Technology:</span>
              </div>
              <SearchableSelect
                selectAction={(slug) => {
                  if (!slug) {
                    setSelectedTech(undefined);
                    return updateQueryParams("technology");
                  }
                  setSelectedTech(slug);
                  updateQueryParams("technology", slug);
                }}
                defaultOption={undefined}
                options={[
                  {
                    name: "All technologies",
                    slug: undefined,
                    icon: <Layers className="h-4 w-4 text-[#c9cbd5]" />,
                  },
                  ...technologiesData,
                ]}
                selectedOption={selectedTech}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor="project-sort" className="text-sm text-[#c9cbd5]">
                Sort by:
              </label>
              <div className="relative">
                <SearchableSelect
                  search={false}
                  selectAction={(slug) => {
                    if (slug === "featured" || slug === "relevance") {
                      setSortOrder(undefined);
                      return updateQueryParams("sort");
                    }

                    setSortOrder(slug);
                    updateQueryParams("sort", slug);
                  }}
                  defaultOption={search === "" ? "featured" : "relevance"}
                  options={[
                    {
                      name: search.trim() === "" ? "Featured" : "Relevance",
                      slug: search.trim() === "" ? "featured" : "relevance",
                    },
                    {
                      name: "Name (A-Z)",
                      slug: "name-asc",
                    },
                    {
                      name: "Name (Z-A)",
                      slug: "name-desc",
                    },
                    {
                      name: "Newest",
                      slug: "newest",
                    },
                    {
                      name: "Oldest",
                      slug: "oldest",
                    },
                  ]}
                  selectedOption={sortOrder}
                  className="sm:w-44"
                />
                {/* <ChevronDown className="absolute top-1/2 -translate-y-1/2 right-2" /> */}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <p className="text-sm text-[#c9cbd5]">
              Showing{" "}
              <span className="font-semibold text-white">
                {filteredProjects.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-white">
                {projects.length}
              </span>{" "}
              projects
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-[#00d2ff] transition hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard project={project} />
            ))}
          </div>
        ) : (
          <EmptyState entityName="projects" />
        )}
      </div>
    </section>
  );
}
