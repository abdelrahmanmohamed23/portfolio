"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

export function useActiveSection(sectionIds) {
  const path = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const percentages = useRef({});

  useEffect(() => {
    const thresholds = Array.from({ length: 101 }, (_, i) => i / 100);
    const options = {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: thresholds,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        percentages.current[entry.target.id] = Math.round(
          entry.intersectionRatio * 100,
        );
      });
      setActiveSection(
        Object.keys(percentages.current).reduce((a, b) =>
          percentages.current[a] > percentages.current[b] ? a : b,
        ),
      );
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
      percentages.current = {};
    };
  }, [path]);

  return activeSection || "hero";
}
