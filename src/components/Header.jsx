"use client";
import { useState, useRef, useLayoutEffect, useEffect } from "react";
// import { navigationItems } from "@/constants/navigationItems";
import Link from "next/link";
import { useActiveSection } from "@/hooks/useActiveSection";
import { twMerge } from "tailwind-merge";
import { useNavigation } from "@/contexts/NavigationContext";
import useInitialActiveSection from "@/hooks/useInitialActiveSection";
import { usePathname } from "next/navigation";
import useNavigationItems from "@/hooks/useNavigationItems";

function Header() {
  const navigationItems = useNavigationItems();
  const { activeSection, isProgrammaticScrollRef, setActiveSection } =
    useNavigation();

  const [initialActiveSection, setInitialActiveSection] = useState(
    useInitialActiveSection(),
  );
  const observerActiveSection = useActiveSection([
    "contact",
    "projects-section",
    "technologies-section",
    "hero",
  ]);
  const path = usePathname();
  const linksRef = useRef(new Map());
  const parentRef = useRef(null);
  const point = useRef(null);
  const firstElementRef = useRef(null);
  const initialPointRef = useRef(null);
  useLayoutEffect(() => {
    point.current.style.opacity = 100;
    if (initialPointRef.current) {
      initialPointRef.current.style.opacity = 0;
    }
    setInitialActiveSection(null);
    if (!isProgrammaticScrollRef.current) {
      setActiveSection(observerActiveSection);
    }

    point.current.style.transform = getNavIndicatorOffset({
      parentStart: parentRef.current.getBoundingClientRect().left,
      linkSize: linksRef.current.get(activeSection).getBoundingClientRect()
        .width,
      linkStart: linksRef.current.get(activeSection).getBoundingClientRect()
        .left,
    });
  }, [observerActiveSection, activeSection]);
  useEffect(() => {
    point.current.style.transitionDuration = "300ms";
    let isScrolling;

    window.addEventListener("scroll", function () {
      window.clearTimeout(isScrolling);

      isScrolling = setTimeout(function () {
        isProgrammaticScrollRef.current = false;
      }, 100);
    });
  }, []);

  return (
    <header className="h-22 flex items-center justify-between px-8 sm:px-12 z-50 sticky top-0 bg-background">
      <Link scroll={false} href="/">
        <img
          className="h-16 hover:scale-105   transition-all duration-300 "
          src={"/logo.png"}
          alt=""
        />
      </Link>
      <nav className="fixed md:static bottom-0 left-0 right-0 sm:px-12 md:px-0 bg-background border border-white/10 md:border-none">
        <ul
          ref={parentRef}
          className="grid grid-cols-[repeat(4,minmax(0,108px))] justify-between md:flex md:gap-12 relative"
        >
          {navigationItems.map(({ label, href, sectionId, Icon }, index) => {
            const isFirstLink = index === 0;
            return (
              <li key={href} className="relative">
                <Link
                  ref={(node) => {
                    if (initialActiveSection === sectionId) {
                      firstElementRef.current = node;
                    }
                    linksRef.current.set(sectionId, node);
                  }}
                  onClick={(event) => {
                    handleNavLinkClick({
                      event,
                      path,
                      sectionId,
                      setActiveSection,

                      isProgrammaticScrollRef,
                    });
                  }}
                  href={href}
                  className={twMerge(
                    `relative  md:font-semibold py-4 flex  flex-col text-xs sm:text-sm md:text-base gap-1 items-center border-t md:border-transparent md:text-text   border-transparent`,
                    activeSection === sectionId &&
                      "border-primary  text-primary",
                  )}
                >
                  <Icon className="md:hidden" />
                  <span>{label}</span>
                </Link>
                {initialActiveSection === sectionId && (
                  <div
                    ref={initialPointRef}
                    className=" absolute left-1/2 hidden md:block  top-[85%] -translate-x-1/2 h-1.5 w-1.5 bg-primary rounded-full"
                  ></div>
                )}
              </li>
            );
          })}

          <span
            ref={point}
            className="md:block hidden absolute transition-transform duration-0  opacity-0  top-[85%] h-1.5 w-1.5 bg-primary rounded-full"
          ></span>
        </ul>
      </nav>
    </header>
  );
}

function handleNavLinkClick({
  event,
  isProgrammaticScrollRef,
  sectionId,
  path,
  setActiveSection,
}) {
  const element = document.getElementById(sectionId);
  if (element !== null) {
    event.preventDefault();
    document.getElementById(sectionId).scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    isProgrammaticScrollRef.current = true;
  }

  // if (path === "/" || sectionId === "contact") {

  // }
  setActiveSection(sectionId);
}
function getNavIndicatorOffset({ parentStart, linkStart, linkSize }) {
  const distanceBetweenParentAndChild = linkStart - parentStart;
  const childMidpoint = linkSize / 2;
  return `translateX(calc(${distanceBetweenParentAndChild + childMidpoint}px - 50%))`;
}
export default Header;
