import ProjectsPage from "@/features/projects/components/ProjectsPage";

export const metadata = {
  title: "Projects | Abdelrahman",
  description: "Explore my projects and the technologies I use.",
};

export default async function ProjectsRoute({ searchParams }) {
  const params = await searchParams;

  return <ProjectsPage searchParams={params}/>;
}
