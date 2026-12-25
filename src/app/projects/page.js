
import ProjectsPage from "@/features/projects/components/ProjectsPage";
import { Suspense } from "react";

export const metadata = {
  title: "Projects | Abdelrahman",
  description: "Explore my projects and the technologies I use.",
};

export default async function ProjectsRoute() {
  

  return <Suspense><ProjectsPage/></Suspense>;
}
