import { usePathname } from "next/navigation";
export default function useInitialActiveSection() {
  const path = usePathname();
  if (path === "/") {
    return "hero";
  } else if (path.includes("technologies")) {
    return "technologies-section";
  } else if (path.includes("projects")) {
    return "projects-section";
  }
}
