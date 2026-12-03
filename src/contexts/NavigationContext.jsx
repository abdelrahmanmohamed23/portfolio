"use client";
import useInitialActiveSection from "@/hooks/useInitialActiveSection";
import { createContext, useContext, useRef, useState } from "react";

const NavigationContext = createContext();

export default function NavigationProvider({ children }) {
  const initialActiveSection = useInitialActiveSection();
  const [activeSection, setActiveSection] = useState(initialActiveSection);
  const isProgrammaticScrollRef = useRef(false);

  return (
    <NavigationContext.Provider
      value={{ activeSection, isProgrammaticScrollRef, setActiveSection }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
