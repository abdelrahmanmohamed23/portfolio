"use client";
import { usePathname } from "next/navigation";
import { Home, Layers, CodeXml, Mail } from "lucide-react";

export default function useNavigationItems() {
  const pathname = usePathname();
  const isHome = pathname === "";
  return [
    {
      label: "Home",
      href: "/",
      sectionId: "hero",
      Icon: Home,
    },
    {
      label: "Technologies",
      href: isHome ? "#technologies" : "/technologies",
      sectionId: "technologies-section",
      Icon: Layers,
    },
    {
      label: "Projects",
      href: isHome ? "#projects" : "/projects",
      sectionId: "projects-section",
      Icon: CodeXml,
    },
    {
      label: "Contact",
      href: "#contact",
      sectionId: "contact",
      Icon: Mail,
    },
  ];
}
