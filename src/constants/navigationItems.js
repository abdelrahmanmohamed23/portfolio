import {
  Home,
  Layers,
  CodeXml,
  Mail,
} from "lucide-react";

export const navigationItems = [
  {
    label: "Home",
    href: "/",
    sectionId: "hero",
    Icon: Home,
  },
  {
    label: "Technologies",
    href: "#technologies",
    sectionId: "technologies-section",
    Icon: Layers,
  },
  {
    label: "Projects",
    href: "#projects",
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