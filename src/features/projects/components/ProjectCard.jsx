import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import technologiesMap from "@/features/technologies/data/technologiesMap";
function ProjectCard({ project }) {
  return (
    <div className="group relative flex flex-col rounded-2xl bg-[#0D0E12] border border-white/10 overflow-hidden">
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0"
        aria-label={`View details for ${project.title}`}
      />

      <div className="relative w-full h-52 bg-[#13151C] overflow-hidden border-b border-white/5">
        <Image
          src={project.imgUrl}
          alt={project.imgAlt}
          fill
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-bold text-white">{project.title}</h3>

          {/* {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Live Demo"
                    className="relative z-20 p-2 rounded-lg bg-white/[0.03] border border-white/10 text-zinc-400 shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )} */}
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/[0.04] text-primary border border-white/[0.05]"
            >
              {technologiesMap.get(tech)?.name || tech}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex z-1 items-center gap-2 text-sm font-medium text-[#00d2ff] transition hover:text-white"
            >
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex z-1 items-center gap-2 text-sm font-medium text-[#c9cbd5] transition hover:text-white"
            >
              <FaGithub size={16} />
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
