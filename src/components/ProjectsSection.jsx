import { ArrowUpRight, ExternalLink } from "lucide-react";
import { OutlineButton } from "./Button";
import projects from "@/data/projects.json";
import ProjectCard from "@/features/projects/components/ProjectCard";
import SectionHeading from "./SectionHeading";

export default function ProjectsSection() {
  console.log(projects);
  return (
    <section
      id="projects-section"
      className="grid md:grid-cols-2 grid-cols-1 gap-4 border border-white/10 py-3 px-4 mt-8 rounded-2xl scroll-mt-22"
    >
      {/* <div className="grid grid-cols-[1fr_auto] grid-rows-2"> */}
      <SectionHeading
        eyebrow={"FEATURED PROJECTS"}
        title={
          <>
            Some things <span className="text-primary">I’ve built</span>
          </>
        }
      />
      {/* <div>
        <p className="text-primary font-semibold">FEATURED PROJECTS</p>

        <h3 className="text-2xl font-semibold">
          Some things <span className="text-primary">I’ve built</span>
        </h3>
      </div> */}
      {/* </div> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:col-span-2 md:order-1">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
      <OutlineButton
        className=" justify-self-center md:justify-self-end self-center"
        Icon={ArrowUpRight}
        href={"/projects"}
        // clickHandler={() => {
        //   if (
        //     visibleTechnologiesCount > INITIAL_VISIBLE_TECHNOLOGIES_COUNT
        //   ) {
        //     setVisibleTechnologiesCount(INITIAL_VISIBLE_TECHNOLOGIES_COUNT);
        //     return setNewTechnologiesCardsState({
        //       translateValue: -16,
        //       opacityValue: 0,
        //     });
        //   }
        //   setVisibleTechnologiesCount(technologiesLength);
        // }}
      >
        View all projects
      </OutlineButton>
    </section>
  );
}
